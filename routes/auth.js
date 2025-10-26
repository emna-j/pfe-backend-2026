import express from "express";
import { signup, signin } from "../controllers/auth.js";
import { validate } from "../middlewares/validate.js";
import { signupSchema, signinSchema } from "../validations/userValidation.js";

const router = express.Router();

router.post("/signup", validate(signupSchema), signup);

router.post("/signin", validate(signinSchema), signin);

export default router;
