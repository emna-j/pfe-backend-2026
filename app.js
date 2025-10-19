import express from "express";
import authRoutes from "./routes/auth.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "YES!" });
});

app.use("/api/auth", authRoutes);

export default app;
