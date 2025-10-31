import express from "express";
import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/project.js";
import globalErrorHandler from "./middlewares/errorHandler.js";
import swaggerDocs from "./swagger.js";
const app = express();

app.use(express.json());
swaggerDocs(app);
app.get("/", (req, res) => {
  res.json({ message: "YES!" });
});

app.use("/api/auth", authRoutes);
app.use("/api/project", projectRoutes);

app.use(globalErrorHandler);

export default app;
