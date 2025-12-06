import express from "express";
import authRoutes from "./routes/auth.js";
import meetingsRoutes from "./routes/meetingRoutes.js"; 
import globalErrorHandler from "./middlewares/errorHandler.js";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./swagger.js";

const app = express();

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req, res) => {
  res.json({ message: "YES!" });
});

app.use("/api/auth", authRoutes);
app.use("/api/meetings", meetingsRoutes);

app.use(globalErrorHandler);

export default app;
