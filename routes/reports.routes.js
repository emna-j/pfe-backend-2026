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

import { protect, restrictTo } from "../middlewares/auth.js"; // Ajout restrictTo
import upload from "../middlewares/multer.js";

const router = express.Router();

/**
 * @route POST /reports/upload
 * @desc Upload rapport PDF/Word (seul Etudiant)
 */
router.post(
  "/upload",
  protect,
  restrictTo("Etudiant"),
  upload.single("file"),
  validateReport(uploadReportSchema),
  uploadReport
);

/**
 * @route GET /reports/version/:id
 * @desc Récupérer une version PDF/Word (tous rôles, mais avec auth)
 */
router.get("/version/:id", protect, getReportVersion);

/**
 * @route POST /reports/html/sprint/:sprintId
 * @desc Générer rapport HTML d’un sprint (Etudiant ou Encadrants)
 */
router.post(
  "/html/sprint/:sprintId",
  protect,
  restrictTo("Etudiant", "Encadrant entreprise", "Encadrant universitaire"),
  validateReport(generateSprintReportSchema),
  generateSprintHTML
);

/**
 * @route POST /reports/html/global/:projectId
 * @desc Générer rapport HTML global (Etudiant ou Encadrants)
 */
router.post(
  "/html/global/:projectId",
  protect,
  restrictTo("Etudiant", "Encadrant entreprise", "Encadrant universitaire"),
  validateReport(generateGlobalReportSchema),
  generateGlobalHTML
);

/**
 * @route GET /reports/html/:id
 * @desc Récupérer un rapport HTML généré (tous rôles, avec auth)
 */
router.get("/html/:id", protect, getHTMLReport);

export default router;
