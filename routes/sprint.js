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
  sprintParamsSchema,
} from "../validations/sprintValidation.js";

const router = express.Router({ mergeParams: true }); //to access parent route params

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
 *         title:
 *           type: string
 *           example: "Sprint 1"
 *         description:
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
 *           enum: [planned, in progress, completed, cancelled]
 *           example: "in progress"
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
 * /api/project/{id}/sprint:
 *   get:
 *     summary: Get all sprints for a project
 *     tags: [Sprint]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     responses:
 *       200:
 *         description: Sprints retrieved successfully
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Not authorized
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
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - startDate
 *               - endDate
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Sprint 1"
 *               description:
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
 *       403:
 *         description: Not authorized
 *       404:
 *         description: Project not found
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
 *         description: Project ID
 *       - in: path
 *         name: id_sprint
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     responses:
 *       200:
 *         description: Sprint retrieved successfully
 *       403:
 *         description: Not authorized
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
 *         description: Project ID
 *       - in: path
 *         name: id_sprint
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               status:
 *                 type: string
 *                 enum: [planned, in progress, completed, cancelled]
 *     responses:
 *       200:
 *         description: Sprint updated successfully
 *       400:
 *         description: Validation error
 *       403:
 *         description: Not authorized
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
 *         description: Project ID
 *       - in: path
 *         name: id_sprint
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *     responses:
 *       204:
 *         description: Sprint deleted successfully
 *       403:
 *         description: Not authorized
 *       404:
 *         description: Sprint not found
 */

router.use(loggedMiddleware);

// Routes: /api/project/:id/sprint
router
  .route("/")
  .get(validate(paramIdSchema, "params"), getProjectSprints)
  .post(
    isStudent,
    validate(paramIdSchema, "params"),
    validate(createSprintSchema, "body"),
    createSprint
  );

// Routes: /api/project/:id/sprint/:id_sprint
router
  .route("/:id_sprint")
  .get(validate(sprintParamsSchema, "params"), getSprintById)
  .patch(
    isStudent,
    validate(sprintParamsSchema, "params"),
    validate(updateSprintSchema, "body"),
    updateSprint
  )
  .delete(
    isStudent,
    validate(sprintParamsSchema, "params"),
    deleteSprint
  );

export default router;