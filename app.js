import express from "express";
import authRoutes from "./routes/auth.js";
import {
  testSaveValidation,
  testManualValidate,
  testValidateSync,
} from "./tests/user-validation-test.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "YES!" });
});

app.use("/api/auth", authRoutes);

testSaveValidation();

//testManualValidate();

//testValidateSync();

export default app;
