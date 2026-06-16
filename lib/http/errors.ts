export class AppError extends Error {
  constructor(message: string, public errorCode = "APP_ERROR") {
    super(message);
  }
}
