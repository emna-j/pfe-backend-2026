import express from "express";
import {
  createSprint,
  getProjectSprints,
  getSprintById,
  updateSprint,
  deleteSprint,
  updateSprintStatus,
} from "../controllers/sprint.js";

import {
  loggedMiddleware,
  isStudent,
  isSupervisor,
} from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  createSprintSchema,
  updateSprintSchema,
  updateSprintStatusSchema,
  paramIdSchema,
} from "../validations/sprintValidation.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Sprint:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65d4f8a9c7b3e21f4a8c9b2e"
 *         name:
 *           type: string
 *           example: "Sprint 1"
 *         goal:
 *           type: string
 *           example: "Complete user authentication module"
 *         startDate:
 *           type: string
 *           format: date
 *           example: "2024-11-01"
 *         endDate:
 *           type: string
 *           format: date
 *           example: "2024-11-15"
 *         status:
 *           type: string
 *           enum: [planned, active, completed, cancelled]
 *           example: "active"
 *         project:
 *           type: string
 *           example: "65d4f8a9c7b3e21f4a8c9b2e"
 *         userStories:
 *           type: array
 *           items:
 *             type: string
 */

/**
 * @swagger
 * /api/sprint/project/{projectId}:
 *   get:
 *     summary: Get all sprints for a project
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sprints retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     sprints:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Sprint'
 *       401:
 *         description: Not authenticated
 *       404:
 *         description: Project not found
 */

/**
 * @swagger
 * /api/project/{id}/sprint:
 *   post:
 *     summary: Create a new sprint (Students only)
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - goal
 *               - startDate
 *               - endDate
 *               - project
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Sprint 1"
 *               goal:
 *                 type: string
 *                 example: "Complete user authentication module"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2024-11-01"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2024-11-15"
 *               project:
 *                 type: string
 *                 example: "65d4f8a9c7b3e21f4a8c9b2e"
 *     responses:
 *       201:
 *         description: Sprint created successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Sprint name already exists for this project
 */

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}:
 *   get:
 *     summary: Get sprint by ID
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sprint retrieved successfully
 *       404:
 *         description: Sprint not found
 */

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}:
 *   patch:
 *     summary: Update sprint (Students only)
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               goal:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Sprint updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Sprint not found
 */

/**
 * @swagger
 * /api/sprint/{id}/status:
 *   patch:
 *     summary: Update sprint status
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [planned, active, completed, cancelled]
 *                 example: "active"
 *     responses:
 *       200:
 *         description: Sprint status updated successfully
 *       400:
 *         description: Invalid status
 *       404:
 *         description: Sprint not found
 */

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}:
 *   delete:
 *     summary: Delete sprint (Students only)
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Sprint deleted successfully
 *       404:
 *         description: Sprint not found
 */

router.use(loggedMiddleware);

router.post("/", isStudent, validate(createSprintSchema), createSprint);

router.patch(
  "/:id",
  isStudent,
  validate(paramIdSchema, "params"),
  validate(updateSprintSchema, "body"),
  updateSprint
);

router.patch(
  "/:id/status",
  isStudent,
  validate(paramIdSchema, "params"),
  validate(updateSprintStatusSchema, "body"),
  updateSprintStatus
);

router.delete(
  "/:id",
  isStudent,
  validate(paramIdSchema, "params"),
  deleteSprint
);

router.get(
  "/project/:projectId",
  validate(paramIdSchema, "params"),
  getProjectSprints
);

router.get(
  "/:id",
  validate(paramIdSchema, "params"),
  getSprintById
);

export default router;