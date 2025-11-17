import express from "express";
import {
  createUserStory,
  getUserStory,
  updateUserStory,
  deleteUserStory,
} from "../controllers/userStory.js";

import { loggedMiddleware } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";

import {
  createUserStorySchema,
  updateUserStorySchema,
  userStoryParamsSchema,
} from "../validations/userStoryValidation.js";

const router = express.Router({ mergeParams: true });

router.use(loggedMiddleware);

/**
 * @swagger
 * components:
 *   schemas:
 *     UserStory:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65d4f8a9c7b3e21f4a8c9c7d"
 *         nom:
 *           type: string
 *           example: "Créer la page de login"
 *         description:
 *           type: string
 *           example: "En tant qu'utilisateur, je peux me connecter"
 *         priorite:
 *           type: integer
 *           minimum: 1
 *           maximum: 5
 *           example: 3
 *         status:
 *           type: string
 *           enum: [todo, in_progress, done]
 *           example: "todo"
 *         sprint:
 *           type: string
 *           example: "65d4f8a9c7b3e21f4a8c9b2e"
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       required:
 *         - nom
 *         - description
 *         - priorite
 *         - sprint
 */

/**
 * @swagger
 * tags:
 *   name: UserStory
 *   description: API gestion des User Stories
 */

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}/userstory:
 *   post:
 *     summary: Créer une User Story
 *     tags: [UserStory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du projet
 *       - in: path
 *         name: id_sprint
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du sprint
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserStory'
 *     responses:
 *       201:
 *         description: User Story créée avec succès
 *       400:
 *         description: Erreur de validation
 *       404:
 *         description: Sprint ou projet non trouvé
 */
router.post(
  "/",
  validate(createUserStorySchema, "body"),
  createUserStory
);

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}/userstory/{id_userstory}:
 *   get:
 *     summary: Récupérer une User Story par ID
 *     tags: [UserStory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - in: path
 *         name: id_sprint
 *         required: true
 *       - in: path
 *         name: id_userstory
 *         required: true
 *     responses:
 *       200:
 *         description: User Story récupérée avec succès
 *       404:
 *         description: User Story non trouvée
 */
router.get(
  "/:id_userstory",
  validate(userStoryParamsSchema, "params"),
  getUserStory
);

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}/userstory/{id_userstory}:
 *   put:
 *     summary: Modifier une User Story
 *     tags: [UserStory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - in: path
 *         name: id_sprint
 *         required: true
 *       - in: path
 *         name: id_userstory
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserStory'
 *     responses:
 *       200:
 *         description: User Story mise à jour
 *       400:
 *         description: Erreur de validation
 *       404:
 *         description: User Story non trouvée
 */
router.put(
  "/:id_userstory",
  validate(userStoryParamsSchema, "params"),
  validate(updateUserStorySchema, "body"),
  updateUserStory
);

/**
 * @swagger
 * /api/project/{id}/sprint/{id_sprint}/userstory/{id_userstory}:
 *   delete:
 *     summary: Supprimer une User Story
 *     tags: [UserStory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - in: path
 *         name: id_sprint
 *         required: true
 *       - in: path
 *         name: id_userstory
 *         required: true
 *     responses:
 *       204:
 *         description: User Story supprimée avec succès
 *       404:
 *         description: User Story non trouvée
 */
router.delete(
  "/:id_userstory",
  validate(userStoryParamsSchema, "params"),
  deleteUserStory
);

export default router;
