export interface IBook {
  id: string;
  title: string;
  author: string;
  year: number;
  isBorrowed: boolean;
  borrowedBy?: string;
}

export class Book implements IBook {
  constructor(
    public id: string,
    public title: string,
    public author: string,
    public year: number,
    public isBorrowed: boolean = false,
    public borrowedBy?: string
  ) {}

  getInfo(): string {
    return `${this.title} by ${this.author} (${this.year})`;
  }

  borrow(userId: string): void {
    this.isBorrowed = true;
    this.borrowedBy = userId;
  }

  return(): void {
    this.isBorrowed = false;
    this.borrowedBy = undefined;
  }
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  borrowedBooks: string[];
}

export class User implements IUser {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public borrowedBooks: string[] = []
  ) {}

  canBorrow(): boolean {
    return this.borrowedBooks.length < 3;
  }

  borrowBook(bookId: string): boolean {
    if (this.canBorrow() && !this.borrowedBooks.includes(bookId)) {
      this.borrowedBooks.push(bookId);
      return true;
    }
    return false;
  }

  returnBook(bookId: string): boolean {
    const index = this.borrowedBooks.indexOf(bookId);
    if (index > -1) {
      this.borrowedBooks.splice(index, 1);
      return true;
    }
    return false;
  }

  getInfo(): string {
    return `${this.id} ${this.name} (${this.email})`;
  }
}
