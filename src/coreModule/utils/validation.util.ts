export class ValidationUtil {
  static email(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static password(password: string): boolean {
    return password.length >= 8;
  }

  static required(value: any): boolean {
    return value !== null && value !== undefined && value !== '';
  }

  static minLength(value: string, min: number): boolean {
    return value.length >= min;
  }

  static maxLength(value: string, max: number): boolean {
    return value.length <= max;
  }
}