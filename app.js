import express from "express";
import authRoutes from "./routes/auth.js";
import globalErrorHandler from "./middlewares/errorHandler.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "YES!" });
});

app.use("/api/auth", authRoutes);

app.use(globalErrorHandler);

export default app;
