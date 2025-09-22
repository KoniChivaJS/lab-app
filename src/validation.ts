export class Validation {
  static validateBook(
    title: string,
    author: string,
    year: string
  ): ValidationResult {
    const errors: string[] = [];

    if (!title.trim()) errors.push("Назва книги обов'язкова");
    if (!author.trim()) errors.push("Автор обов'язковий");
    if (!year.trim()) errors.push("Рік видання обов'язковий");

    if (year.trim() && !/^\d{4}$/.test(year)) {
      errors.push("Рік видання має бути чотиризначним числом");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateUser(name: string, email: string): ValidationResult {
    const errors: string[] = [];

    if (!name.trim()) errors.push("Ім'я обов'язкове");
    if (!email.trim()) errors.push("Email обов'язковий");

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("Невірний формат email");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static validateUserId(userId: string): ValidationResult {
    const errors: string[] = [];

    if (!userId.trim()) errors.push("ID користувача обов'язковий");
    if (userId.trim() && !/^\d+$/.test(userId)) {
      errors.push("ID користувача має містити тільки цифри");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}
