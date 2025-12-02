import path from "path"; // Ajout pour resolve paths
import fs from "fs"; // Ajout si needed, mais sendFile gère
import { ReportVersion } from "../models/reportVersion.model.js"; // Corrigé import
import { ReportHTML } from "../models/reportHTML.model.js"; // Corrigé
import * as reportService from "../utils/report.js"; // Renommé en report.js
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";

// ---------------------------
// 1) UPLOAD RAPPORT PDF/WORD
// ---------------------------
export const uploadReport = catchAsync(async (req, res, next) => {
  const { projectId, version, notes } = req.body;

  if (!req.file) {
    return next(new AppError("Aucun fichier n'a été uploadé.", 400));
  }

  const filePath = req.file.path; // Relatif, mais on l'utilise tel quel

  const report = await reportService.saveUploadedReport({
    projectId,
    version,
    notes,
    filePath,
    userId: req.user._id,
  });

  res.status(201).json({
    status: "success",
    message: "Rapport uploadé avec succès",
    data: report,
  });
});

// ---------------------------
// 2) GET une version PDF/Word (envoie le fichier au lieu de JSON)
// ---------------------------
export const getReportVersion = catchAsync(async (req, res, next) => {
  const report = await ReportVersion.findById(req.params.id);

  if (!report) {
    return next(new AppError("Rapport introuvable", 404));
  }

  const absolutePath = path.resolve(report.fichier);
  if (!fs.existsSync(absolutePath)) {
    return next(new AppError("Fichier introuvable sur le serveur", 404));
  }

  res.sendFile(absolutePath);
});

// ---------------------------
// 3) GENERER RAPPORT HTML SPRINT
// ---------------------------
export const generateSprintHTML = catchAsync(async (req, res, next) => {
  const { sprintId } = req.params;
  const { projectId } = req.body;

  const htmlReport = await reportService.generateSprintReport(
    projectId,
    sprintId
  );

  res.status(201).json({
    status: "success",
    message: "Rapport HTML du sprint généré avec succès",
    data: htmlReport,
  });
});

// ---------------------------
// 4) GENERER RAPPORT HTML GLOBAL
// ---------------------------
export const generateGlobalHTML = catchAsync(async (req, res, next) => {
  const { projectId } = req.params;

  const htmlReport = await reportService.generateGlobalReport(projectId);

  res.status(201).json({
    status: "success",
    message: "Rapport global généré avec succès",
    data: htmlReport,
  });
});

// ---------------------------
// 5) GET un rapport HTML généré (envoie le fichier HTML au lieu de JSON)
// ---------------------------
export const getHTMLReport = catchAsync(async (req, res, next) => {
  const report = await ReportHTML.findById(req.params.id);

  if (!report) {
    return next(new AppError("Rapport HTML introuvable", 404));
  }

  const absolutePath = path.resolve(report.chemin);
  if (!fs.existsSync(absolutePath)) {
    return next(new AppError("Fichier HTML introuvable sur le serveur", 404));
  }

  res.sendFile(absolutePath);
});
