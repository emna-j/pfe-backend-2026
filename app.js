import express from "express";
import authRoutes from "./routes/auth.js";
import globalErrorHandler from "./middlewares/errorHandler.js";
import reportsRoutes from "./routes/reports.routes.js";
import "./models/userStory.js"; // Charge le schéma UserStory
import "./models/Task.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "YES!" });
});

app.use("/api/auth", authRoutes);
app.use("/reports", reportsRoutes);

app.use(globalErrorHandler);

export default app;
