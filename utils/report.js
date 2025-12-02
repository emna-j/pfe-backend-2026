import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { ReportHTML } from "../models/reportHTML.model.js";
import { ReportVersion } from "../models/reportVersion.model.js"; // Corrigé import
import Project from "../models/project.js"; // Sans accolades {}, car export default
import Sprint from "../models/sprint.js"; // Pareil si Sprint est default

// -------------------------------------------------------------------------------------
// CONFIG
// -------------------------------------------------------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REPORTS_DIR = path.join(__dirname, "../..", "storage", "reports");

// Créer dossier si inexistant
if (!fs.existsSync(REPORTS_DIR)) {
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

// -------------------------------------------------------------------------------------
// 1) SAUVEGARDER UPLOAD RAPPORT (NOUVELLE FONCTION)
// -------------------------------------------------------------------------------------
export const saveUploadedReport = async ({
  projectId,
  version,
  notes,
  filePath,
  userId,
}) => {
  const report = await ReportVersion.create({
    project: projectId,
    fichier: filePath,
    version,
    notes,
    uploadedBy: userId,
  });

  // Ajouter à project.reportVersions (assume le modèle Project l'a)
  const project = await Project.findById(projectId);
  if (!project) throw new Error("Projet introuvable");
  project.reportVersions.push(report._id);
  await project.save();

  return report;
};

// -------------------------------------------------------------------------------------
// 2) RÉCUPÉRER LES DONNÉES D’UN SPRINT
// -------------------------------------------------------------------------------------
export const fetchSprintData = async (projectId, sprintId) => {
  const sprint = await Sprint.findOne({ _id: sprintId, project: projectId })
    .populate({
      path: "userStories",
      populate: [
        {
          path: "tasks",
          populate: ["history", "validations"],
        },
      ],
    })
    .populate("meetings")
    .lean();

  if (!sprint) {
    throw new Error("Sprint introuvable ou non associé à ce projet");
  }

  return sprint;
};

// -------------------------------------------------------------------------------------
// 3) RÉCUPÉRER TOUTES LES DONNÉES DU PROJET (GLOBAL)
// -------------------------------------------------------------------------------------
export const fetchProjectData = async (projectId) => {
  const project = await Project.findById(projectId)
    .populate({
      path: "sprints",
      populate: [
        {
          path: "userStories",
          populate: [{ path: "tasks", populate: ["history", "validations"] }],
        },
      ],
    })
    .populate("meetings")
    .populate("reportVersions")
    .populate("reportHtmls")
    .lean();

  if (!project) {
    throw new Error("Projet introuvable");
  }

  return project;
};

// -------------------------------------------------------------------------------------
// 4) GÉNÉRER LE HTML
// (Tu pourras améliorer plus tard avec un template personnalisé)
// -------------------------------------------------------------------------------------
export const generateHtmlContent = (title, data) => {
  return `
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <style>
          body { font-family: Arial; background: #fafafa; padding: 20px; }
          h1 { color: #2c3e50; }
          h2 { color: #34495e; }
          .card {
            background: white;
            padding: 15px;
            margin: 10px 0;
            border-radius: 8px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      </body>
    </html>
  `;
};

// -------------------------------------------------------------------------------------
// 5) SAUVEGARDER LE FICHIER HTML
// -------------------------------------------------------------------------------------
export const saveHtmlFile = (fileName, htmlContent) => {
  const filePath = path.join(REPORTS_DIR, fileName);

  fs.writeFileSync(filePath, htmlContent);

  return filePath;
};

// -------------------------------------------------------------------------------------
// 6) GENERATE SPRINT REPORT
// -------------------------------------------------------------------------------------
export const generateSprintReport = async (projectId, sprintId) => {
  // 1. Récupérer les données
  const sprintData = await fetchSprintData(projectId, sprintId);

  // 2. Générer le HTML
  const htmlContent = generateHtmlContent(
    `Rapport Sprint ${sprintData.titre}`,
    sprintData
  );

  // 3. Sauvegarder dans un fichier
  const fileName = `sprint_${sprintId}_${Date.now()}.html`;
  const filePath = saveHtmlFile(fileName, htmlContent);

  // 4. Enregistrer dans la BD
  const report = await ReportHTML.create({
    project: projectId,
    sprint: sprintId,
    typeHTML: "Sprint",
    chemin: filePath,
    generatedDataSnapshot: sprintData,
  });

  // Ajouter à project.reportHtmls (assume le modèle l'a)
  const project = await Project.findById(projectId);
  project.reportHtmls.push(report._id);
  await project.save();

  return report;
};

// -------------------------------------------------------------------------------------
// 7) GENERATE GLOBAL REPORT
// -------------------------------------------------------------------------------------
export const generateGlobalReport = async (projectId) => {
  // 1. Récupérer toutes les données du projet
  const projectData = await fetchProjectData(projectId);

  // 2. Générer HTML
  const htmlContent = generateHtmlContent(
    `Rapport Global du Projet : ${projectData.titre}`,
    projectData
  );

  // 3. Sauvegarder
  const fileName = `project_${projectId}_${Date.now()}.html`;
  const filePath = saveHtmlFile(fileName, htmlContent);

  // 4. En BD
  const report = await ReportHTML.create({
    project: projectId,
    sprint: null,
    typeHTML: "Global",
    chemin: filePath,
    generatedDataSnapshot: projectData,
  });

  // Ajouter à project.reportHtmls
  const project = await Project.findById(projectId);
  project.reportHtmls.push(report._id);
  await project.save();

  return report;
};
