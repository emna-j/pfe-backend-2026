export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Meetings API",
    version: "1.0.0",
    description: "API pour gérer les réunions",
  },
  servers: [
    {
      url: "http://localhost:5000/api",
      description: "Serveur local",
    },
  ],
  components: {
    schemas: {
      Meeting: {
        type: "object",
        properties: {
          _id: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7a8" },
          title: { type: "string", example: "Sprint Planning" },
          agenda: { type: "string", example: "Planification des tâches du sprint" },
          datePlanned: { type: "string", format: "date-time", example: "2025-12-10T10:00:00.000Z" },
          dateCompleted: { type: "string", format: "date-time", example: "2025-12-10T12:00:00.000Z" },
          createdBy: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7b9" },
          userStory: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7c0" },
          task: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7d1" },
          reportVersion: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7e2" },
          isValidated: { type: "boolean", example: false },
          validatedBy: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7f3" },
          createdAt: { type: "string", format: "date-time", example: "2025-12-06T15:00:00.000Z" },
          updatedAt: { type: "string", format: "date-time", example: "2025-12-06T15:30:00.000Z" }
        },
      },
      MeetingInput: {
        type: "object",
        required: ["title", "agenda", "datePlanned"],
        properties: {
          title: { type: "string", example: "Sprint Planning" },
          agenda: { type: "string", example: "Planification des tâches du sprint" },
          datePlanned: { type: "string", format: "date-time", example: "2025-12-10T10:00:00.000Z" },
          userStory: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7c0" },
          task: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7d1" },
          reportVersion: { type: "string", example: "64f1a3c4f1a2b3c4d5e6f7e2" }
        }
      }
    },
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  },
  security: [{ bearerAuth: [] }],
  paths: {
    "/meetings": {
      get: {
        tags: ["Meetings"],
        summary: "Récupérer toutes les réunions",
        responses: {
          200: {
            description: "Liste des réunions",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Meeting" }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ["Meetings"],
        summary: "Créer une nouvelle réunion",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/MeetingInput" }
            }
          }
        },
        responses: {
          201: {
            description: "Réunion créée avec succès",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Meeting" }
              }
            }
          },
          401: { description: "Non authentifié" }
        }
      }
    },
    "/meetings/{id}": {
      get: {
        tags: ["Meetings"],
        summary: "Récupérer une réunion par ID",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          200: { description: "Réunion trouvée", content: { "application/json": { schema: { $ref: "#/components/schemas/Meeting" } } } },
          404: { description: "Réunion non trouvée" }
        }
      },
      put: {
        tags: ["Meetings"],
        summary: "Mettre à jour une réunion",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/MeetingInput" } } }
        },
        responses: {
          200: { description: "Réunion mise à jour", content: { "application/json": { schema: { $ref: "#/components/schemas/Meeting" } } } },
          404: { description: "Réunion non trouvée" },
          401: { description: "Non authentifié" }
        }
      },
      delete: {
        tags: ["Meetings"],
        summary: "Supprimer une réunion",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          200: { description: "Réunion supprimée" },
          404: { description: "Réunion non trouvée" },
          401: { description: "Non authentifié" }
        }
      }
    }
  }
};
