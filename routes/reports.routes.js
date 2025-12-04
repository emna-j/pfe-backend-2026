import express from "express";
import {
  uploadReport,
  getReportVersion,
  generateSprintHTML,
  generateGlobalHTML,
  getHTMLReport,
} from "../controllers/reports.controller.js";
import { validateReport } from "../middlewares/validateReport.js";
import {
  uploadReportSchema,
  generateSprintReportSchema,
  generateGlobalReportSchema,
} from "../validations/reports.validation.js";

import { protect, restrictTo } from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

/**
 * @swagger
 * /api/reports/upload:
 *   post:
 *     summary: Upload a report file (PDF/Word)
 *     description: Upload a report version file. Only students can upload reports.
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *               - projectId
 *               - version
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Report file (PDF or Word document)
 *               projectId:
 *                 type: string
 *                 description: Project ID
 *                 example: "507f1f77bcf86cd799439011"
 *               version:
 *                 type: string
 *                 description: Version number (e.g., v1.0, v2.0)
 *                 example: "v1.0"
 *               notes:
 *                 type: string
 *                 description: Optional notes about this version
 *                 example: "First draft of the report"
 *     responses:
 *       201:
 *         description: Report uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 message:
 *                   type: string
 *                   example: "Rapport uploadé avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/ReportVersion'
 *       400:
 *         description: Bad request - Invalid data or missing file
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - No token provided
 *       403:
 *         description: Forbidden - Only students can upload reports
 *       500:
 *         description: Server error
 */
router.post(
  "/upload",
  protect,
  restrictTo("student"),
  upload.single("file"),
  validateReport(uploadReportSchema),
  uploadReport
);

/**
 * @swagger
 * /api/reports/version/{id}:
 *   get:
 *     summary: Get a specific report version
 *     description: Retrieve a specific uploaded report version (PDF/Word). Accessible to all authenticated users.
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Report version ID
 *         example: "507f1f77bcf86cd799439014"
 *     responses:
 *       200:
 *         description: Report version retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   $ref: '#/components/schemas/ReportVersion'
 *       401:
 *         description: Unauthorized - No token provided
 *       404:
 *         description: Report version not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
router.get("/version/:id", protect, getReportVersion);

/**
 * @swagger
 * /api/reports/html/sprint/{sprintId}:
 *   post:
 *     summary: Generate HTML report for a sprint
 *     description: Generate a comprehensive HTML report with statistics for a specific sprint. Includes user story progress, task completion rates, and visual progress bars. Accessible to students and supervisors.
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sprintId
 *         required: true
 *         schema:
 *           type: string
 *         description: Sprint ID
 *         example: "507f1f77bcf86cd799439012"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - projectId
 *             properties:
 *               projectId:
 *                 type: string
 *                 description: Project ID
 *                 example: "507f1f77bcf86cd799439011"
 *     responses:
 *       200:
 *         description: Sprint HTML report generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 message:
 *                   type: string
 *                   example: "Rapport Sprint HTML généré avec succès"
 *                 data:
 *                   type: object
 *                   properties:
 *                     report:
 *                       $ref: '#/components/schemas/ReportHTML'
 *                     stats:
 *                       type: object
 *                       properties:
 *                         totalUserStories:
 *                           type: number
 *                           example: 8
 *                         completedUserStories:
 *                           type: number
 *                           example: 5
 *                         userStoryCompletionPercentage:
 *                           type: number
 *                           example: 62
 *                         totalTasks:
 *                           type: number
 *                           example: 24
 *                         doneTasks:
 *                           type: number
 *                           example: 18
 *                         inProgressTasks:
 *                           type: number
 *                           example: 4
 *                         todoTasks:
 *                           type: number
 *                           example: 2
 *                         standbyTasks:
 *                           type: number
 *                           example: 0
 *                         sprintProgressPercentage:
 *                           type: number
 *                           example: 75
 *       400:
 *         description: Bad request - Invalid data
 *       401:
 *         description: Unauthorized - No token provided
 *       403:
 *         description: Forbidden - Insufficient permissions
 *       404:
 *         description: Sprint not found
 *       500:
 *         description: Server error
 */
router.post(
  "/html/sprint/:sprintId",
  protect,
  restrictTo("student", "company-supervisor", "university-supervisor"),
  validateReport(generateSprintReportSchema),
  generateSprintHTML
);

/**
 * @swagger
 * /api/reports/html/global/{projectId}:
 *   post:
 *     summary: Generate global HTML report for entire project
 *     description: Generate a comprehensive HTML report with global statistics for the entire project. Includes all sprints, user stories, task completion rates, project progress, and visual dashboards. Accessible to students and supervisors.
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *         example: "507f1f77bcf86cd799439011"
 *     responses:
 *       200:
 *         description: Global HTML report generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 message:
 *                   type: string
 *                   example: "Rapport Global HTML généré avec succès"
 *                 data:
 *                   type: object
 *                   properties:
 *                     report:
 *                       $ref: '#/components/schemas/ReportHTML'
 *                     stats:
 *                       type: object
 *                       properties:
 *                         totalSprints:
 *                           type: number
 *                           example: 4
 *                         completedSprints:
 *                           type: number
 *                           example: 2
 *                         sprintCompletionPercentage:
 *                           type: number
 *                           example: 50
 *                         totalUserStories:
 *                           type: number
 *                           example: 32
 *                         completedUserStories:
 *                           type: number
 *                           example: 20
 *                         userStoryCompletionPercentage:
 *                           type: number
 *                           example: 62
 *                         totalTasks:
 *                           type: number
 *                           example: 96
 *                         doneTasks:
 *                           type: number
 *                           example: 68
 *                         inProgressTasks:
 *                           type: number
 *                           example: 18
 *                         todoTasks:
 *                           type: number
 *                           example: 10
 *                         standbyTasks:
 *                           type: number
 *                           example: 0
 *                         projectProgressPercentage:
 *                           type: number
 *                           example: 70
 *       401:
 *         description: Unauthorized - No token provided
 *       403:
 *         description: Forbidden - Insufficient permissions
 *       404:
 *         description: Project not found
 *       500:
 *         description: Server error
 */
router.post(
  "/html/global/:projectId",
  protect,
  restrictTo("student", "company-supervisor", "university-supervisor"),
  validateReport(generateGlobalReportSchema),
  generateGlobalHTML
);

/**
 * @swagger
 * /api/reports/html/{id}:
 *   get:
 *     summary: Get a generated HTML report
 *     description: Retrieve a previously generated HTML report (sprint or global). Returns the report metadata and file path. Accessible to all authenticated users.
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: HTML report ID
 *         example: "507f1f77bcf86cd799439015"
 *     responses:
 *       200:
 *         description: HTML report retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   $ref: '#/components/schemas/ReportHTML'
 *       401:
 *         description: Unauthorized - No token provided
 *       404:
 *         description: HTML report not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
router.get("/html/:id", protect, getHTMLReport);

export default router;
