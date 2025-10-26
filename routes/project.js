import express from "express";
import {
  createProject,
  getStudentProject,
  getProjectById,
  getSupervisorProjects,
  updateProject,
  deleteProject,
} from "../controllers/project.js";

import {
  loggedMiddleware,
  isStudent,
  isSupervisor,
} from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  createProjectSchema,
  updateProjectSchema,
  paramIdSchema,
} from "../validations/projectValidation.js";

const router = express.Router();

router.use(loggedMiddleware);

router.post("/", isStudent, validate(createProjectSchema), createProject);
router.get("/", isStudent, getStudentProject);

router.patch(
  "/:id",
  isStudent,
  validate(paramIdSchema, "params"),
  validate(updateProjectSchema, "body"),
  updateProject
);

router.delete(
  "/:id",
  isStudent,
  validate(paramIdSchema, "params"),
  deleteProject
);

router.get("/supervisor/all", isSupervisor, getSupervisorProjects);

router.get(
  "/:id",
  isSupervisor,
  validate(paramIdSchema, "params"),
  getProjectById
);

export default router;
