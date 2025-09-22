export class Modal {
  static showBorrowModal(bookTitle: string): Promise<string> {
    return new Promise((resolve) => {
      const modal = document.createElement("div");
      modal.className = "modal fade show";
      modal.style.display = "block";
      modal.innerHTML = `
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Позичити книгу</h5>
                            <button type="button" class="btn-close" id="closeXBtn">×</button>
                        </div>
                        <div class="modal-body">
                            <p>Введіть ID користувача для позичення книги "<strong>${bookTitle}</strong>":</p>
                            <input type="text" class="form-control" id="userIdInput" placeholder="ID користувача">
                            <div class="invalid-feedback" id="errorMessage"></div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" id="cancelBtn">Скасувати</button>
                            <button type="button" class="btn btn-primary" id="confirmBtn">Позичити</button>
                        </div>
                    </div>
                </div>
            `;

      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop fade show";

      document.body.appendChild(backdrop);
      document.body.appendChild(modal);
      document.body.classList.add("modal-open");

      const cancelBtn = modal.querySelector("#cancelBtn") as HTMLButtonElement;
      const confirmBtn = modal.querySelector(
        "#confirmBtn"
      ) as HTMLButtonElement;
      const closeXBtn = modal.querySelector("#closeXBtn") as HTMLButtonElement;
      const userIdInput = modal.querySelector(
        "#userIdInput"
      ) as HTMLInputElement;
      const errorMessage = modal.querySelector(
        "#errorMessage"
      ) as HTMLDivElement;

      const cleanup = () => {
        document.body.removeChild(modal);
        document.body.removeChild(backdrop);
        document.body.classList.remove("modal-open");
      };

      const handleCancel = () => {
        cleanup();
        resolve("");
      };

      const handleConfirm = () => {
        const userId = userIdInput.value.trim();
        if (userId) {
          cleanup();
          resolve(userId);
        } else {
          errorMessage.textContent = "Будь ласка, введіть ID користувача";
          userIdInput.classList.add("is-invalid");
        }
      };

      cancelBtn.addEventListener("click", handleCancel);
      confirmBtn.addEventListener("click", handleConfirm);
      closeXBtn.addEventListener("click", handleCancel);

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          handleCancel();
          document.removeEventListener("keydown", handleEscape);
        }
      };

      document.addEventListener("keydown", handleEscape);

      setTimeout(() => {
        userIdInput.focus();
      }, 100);
    });
  }

  static showSuccessMessage(message: string): Promise<void> {
    return new Promise((resolve) => {
      const modal = document.createElement("div");
      modal.className = "modal fade show";
      modal.style.display = "block";
      modal.innerHTML = `
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Успіх!</h5>
                            <button type="button" class="btn-close" id="closeXBtnSuccess">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="alert alert-success mb-0">
                                ${message}
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-primary" id="closeBtn">Закрити</button>
                        </div>
                    </div>
                </div>
            `;

      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop fade show";

      document.body.appendChild(backdrop);
      document.body.appendChild(modal);
      document.body.classList.add("modal-open");

      const closeBtn = modal.querySelector("#closeBtn") as HTMLButtonElement;
      const closeXBtn = modal.querySelector(
        "#closeXBtnSuccess"
      ) as HTMLButtonElement;

      const cleanup = () => {
        document.body.removeChild(modal);
        document.body.removeChild(backdrop);
        document.body.classList.remove("modal-open");
        resolve();
      };

      closeBtn.addEventListener("click", cleanup);
      closeXBtn.addEventListener("click", cleanup);

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          cleanup();
          document.removeEventListener("keydown", handleEscape);
        }
      };

      document.addEventListener("keydown", handleEscape);
    });
  }

  static showError(message: string): void {
    const alertContainer = document.createElement("div");
    alertContainer.style.position = "fixed";
    alertContainer.style.top = "20px";
    alertContainer.style.right = "20px";
    alertContainer.style.zIndex = "9999";
    alertContainer.style.minWidth = "300px";

    alertContainer.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert" style="display: block;">
                <strong>Помилка!</strong> ${message}
                <button type="button" class="btn-close" id="closeErrorBtn" style="cursor: pointer;">×</button>
            </div>
        `;

    document.body.appendChild(alertContainer);

    const closeBtn = alertContainer.querySelector(
      "#closeErrorBtn"
    ) as HTMLButtonElement;
    closeBtn.addEventListener("click", () => {
      if (alertContainer.parentNode) {
        alertContainer.parentNode.removeChild(alertContainer);
      }
    });

    setTimeout(() => {
      if (alertContainer.parentNode) {
        alertContainer.parentNode.removeChild(alertContainer);
      }
    }, 5000);
  }
}
