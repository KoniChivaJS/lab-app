import { Book, User } from "./models";
import { LibraryService } from "./services";
import { Validation } from "./validation";
import { Modal } from "./modal";

class App {
  private libraryService: LibraryService;
  private bookList: HTMLDivElement;
  private userList: HTMLDivElement;
  private addBookBtn: HTMLButtonElement;
  private addUserBtn: HTMLButtonElement;
  private bookTitleInput: HTMLInputElement;
  private bookAuthorInput: HTMLInputElement;
  private bookYearInput: HTMLInputElement;
  private userNameInput: HTMLInputElement;
  private userEmailInput: HTMLInputElement;

  constructor() {
    console.log("Ініціалізація додатку...");

    this.libraryService = new LibraryService();

    this.bookList = document.getElementById("bookList") as HTMLDivElement;
    this.userList = document.getElementById("userList") as HTMLDivElement;
    this.addBookBtn = document.getElementById(
      "addBookBtn"
    ) as HTMLButtonElement;
    this.addUserBtn = document.getElementById(
      "addUserBtn"
    ) as HTMLButtonElement;
    this.bookTitleInput = document.getElementById(
      "bookTitle"
    ) as HTMLInputElement;
    this.bookAuthorInput = document.getElementById(
      "bookAuthor"
    ) as HTMLInputElement;
    this.bookYearInput = document.getElementById(
      "bookYear"
    ) as HTMLInputElement;
    this.userNameInput = document.getElementById(
      "userName"
    ) as HTMLInputElement;
    this.userEmailInput = document.getElementById(
      "userEmail"
    ) as HTMLInputElement;

    console.log("Елементи DOM знайдені:", {
      bookList: !!this.bookList,
      userList: !!this.userList,
      addBookBtn: !!this.addBookBtn,
      addUserBtn: !!this.addUserBtn,
    });

    this.initializeEventListeners();
    this.renderBooks();
    this.renderUsers();
  }

  private initializeEventListeners(): void {
    console.log("Ініціалізація обробників подій...");

    this.addBookBtn.addEventListener("click", () => {
      console.log("Клік по кнопці додавання книги");
      this.handleAddBook();
    });

    this.addUserBtn.addEventListener("click", () => {
      console.log("Клік по кнопці додавання користувача");
      this.handleAddUser();
    });

    this.bookTitleInput.addEventListener("input", () => {
      this.bookTitleInput.classList.remove("is-invalid");
    });

    this.bookAuthorInput.addEventListener("input", () => {
      this.bookAuthorInput.classList.remove("is-invalid");
    });

    this.bookYearInput.addEventListener("input", () => {
      this.bookYearInput.classList.remove("is-invalid");
    });

    this.userNameInput.addEventListener("input", () => {
      this.userNameInput.classList.remove("is-invalid");
    });

    this.userEmailInput.addEventListener("input", () => {
      this.userEmailInput.classList.remove("is-invalid");
    });
  }

  private handleAddBook(): void {
    console.log("Додавання книги:", {
      title: this.bookTitleInput.value,
      author: this.bookAuthorInput.value,
      year: this.bookYearInput.value,
    });

    const validation = Validation.validateBook(
      this.bookTitleInput.value,
      this.bookAuthorInput.value,
      this.bookYearInput.value
    );

    if (!validation.isValid) {
      console.log("Помилки валідації книги:", validation.errors);

      if (validation.errors.some((e) => e.includes("Назва"))) {
        this.bookTitleInput.classList.add("is-invalid");
      }
      if (validation.errors.some((e) => e.includes("Автор"))) {
        this.bookAuthorInput.classList.add("is-invalid");
      }
      if (validation.errors.some((e) => e.includes("Рік"))) {
        this.bookYearInput.classList.add("is-invalid");
      }

      Modal.showError(validation.errors.join("<br>"));
      return;
    }

    const newBook = new Book(
      Date.now().toString(),
      this.bookTitleInput.value,
      this.bookAuthorInput.value,
      parseInt(this.bookYearInput.value)
    );

    this.libraryService.addBook(newBook);
    this.renderBooks();

    this.bookTitleInput.value = "";
    this.bookAuthorInput.value = "";
    this.bookYearInput.value = "";

    Modal.showSuccessMessage(`Книгу "${newBook.title}" успішно додано!`);
  }

  private handleAddUser(): void {
    console.log("Додавання користувача:", {
      name: this.userNameInput.value,
      email: this.userEmailInput.value,
    });

    const validation = Validation.validateUser(
      this.userNameInput.value,
      this.userEmailInput.value
    );

    if (!validation.isValid) {
      console.log("Помилки валідації користувача:", validation.errors);

      if (validation.errors.some((e) => e.includes("Ім'я"))) {
        this.userNameInput.classList.add("is-invalid");
      }
      if (validation.errors.some((e) => e.includes("Email"))) {
        this.userEmailInput.classList.add("is-invalid");
      }

      Modal.showError(validation.errors.join("<br>"));
      return;
    }

    const newUser = new User(
      Date.now().toString(),
      this.userNameInput.value,
      this.userEmailInput.value
    );

    this.libraryService.addUser(newUser);
    this.renderUsers();

    this.userNameInput.value = "";
    this.userEmailInput.value = "";

    Modal.showSuccessMessage(`Користувача "${newUser.name}" успішно додано!`);
  }

  private renderBooks(): void {
    console.log("Рендеринг книг...");
    const books = this.libraryService.getAllBooks();
    console.log("Знайдено книг:", books.length);

    if (books.length === 0) {
      this.bookList.innerHTML =
        '<div class="text-center text-muted">Немає книг у бібліотеці</div>';
      return;
    }

    this.bookList.innerHTML = "";
    books.forEach((book) => {
      const bookElement = document.createElement("div");
      bookElement.className = "card mb-3";
      bookElement.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text">by ${book.author} (${book.year})</p>
                    <p class="card-text">
                        <small class="text-${
                          book.isBorrowed ? "danger" : "success"
                        }">
                            ${book.isBorrowed ? "Позичена" : "Доступна"}
                        </small>
                    </p>
                    <button class="btn ${
                      book.isBorrowed ? "btn-success" : "btn-primary"
                    }">
                        ${book.isBorrowed ? "Повернути" : "Позичити"}
                    </button>
                </div>
            `;

      const button = bookElement.querySelector("button") as HTMLButtonElement;
      button.addEventListener("click", () => this.handleBorrowReturn(book.id));

      this.bookList.appendChild(bookElement);
    });
  }

  private renderUsers(): void {
    console.log("Рендеринг користувачів...");
    const users = this.libraryService.getAllUsers();
    console.log("Знайдено користувачів:", users.length);

    if (users.length === 0) {
      this.userList.innerHTML =
        '<div class="text-center text-muted">Немає зареєстрованих користувачів</div>';
      return;
    }

    this.userList.innerHTML = "";
    users.forEach((user) => {
      const userElement = document.createElement("div");
      userElement.className = "card mb-3";
      userElement.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title">${user.name}</h5>
                    <p class="card-text">${user.email}</p>
                    <p class="card-text">ID: ${user.id}</p>
                    <p class="card-text">
                        <span class="badge bg-${
                          user.borrowedBooks.length >= 3 ? "danger" : "success"
                        }">
                            Позичено книг: ${user.borrowedBooks.length}/3
                        </span>
                    </p>
                </div>
            `;

      this.userList.appendChild(userElement);
    });
  }

  private async handleBorrowReturn(bookId: string): Promise<void> {
    const book = this.libraryService.getBook(bookId);
    if (!book) return;

    if (book.isBorrowed) {
      const success = this.libraryService.returnBook(bookId);
      if (success) {
        this.renderBooks();
        await Modal.showSuccessMessage(`${book.getInfo()} has been returned.`);
      }
    } else {
      const userId = await Modal.showBorrowModal(book.getInfo());
      if (!userId) return;

      const userValidation = Validation.validateUserId(userId);
      if (!userValidation.isValid) {
        Modal.showError(userValidation.errors.join("<br>"));
        return;
      }

      const user = this.libraryService.getUser(userId);
      if (!user) {
        Modal.showError("Користувача з таким ID не знайдено");
        return;
      }

      if (!user.canBorrow()) {
        Modal.showError("Користувач не може позичити більше 3 книг");
        return;
      }

      const success = this.libraryService.borrowBook(bookId, userId);
      if (success) {
        this.renderBooks();
        await Modal.showSuccessMessage(
          `${book.getInfo()} has been borrowed by ${user.name}.`
        );
      } else {
        Modal.showError("Не вдалося позичити книгу");
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new App();
});
