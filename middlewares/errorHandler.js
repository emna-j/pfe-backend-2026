import AppError from "../utils/appError.js";
import { ZodError } from "zod";

const globalErrorHandler = (err, req, res, next) => {
  console.log("🔍 Error caught:", err);

  let error = { ...err };
  error.message = err.message;

  // 1. Handle Zod validation errors
  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => {
      return `${issue.path[0]}: ${issue.message}`;
    });
    const message = `Validation failed: ${errors.join(". ")}`;
    error = new AppError(message, 400);
  }

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((el) => el.message);
    const message = `Validation failed: ${errors.join(". ")}`;
    error = new AppError(message, 400);
  }

  // 2. Handle duplicate emails
  if (err.code === 11000) {
    const message = `Email already exists. Please use another email.`;
    error = new AppError(message, 409);
  }

  // Set defaults
  error.statusCode = error.statusCode || 500;
  error.message = error.message || "Something went wrong!";

  // Send final response
  res.status(error.statusCode).json({
    status: "error",
    message: error.message,
  });
};

export default globalErrorHandler;
