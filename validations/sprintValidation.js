import { z } from "zod";

// Custom validator for MongoDB ObjectId
const objectIdSchema = z.string().refine(
  (val) => /^[0-9a-fA-F]{24}$/.test(val),
  {
    message: "Invalid ObjectId format",
  }
);

// Create Sprint Schema
export const createSprintSchema = z
  .object({
    title: z
      .string({
        required_error: "Sprint title is required.",
      })
      .min(3, "Sprint title must be at least 3 characters long.")
      .trim(),

    description: z
      .string()
      .optional()
      .default(""),

    startDate: z
      .string({
        required_error: "Start date is required.",
      })
      .datetime({ message: "Invalid date format. Use ISO 8601 format." })
      .or(z.date()),

    endDate: z
      .string({
        required_error: "End date is required.",
      })
      .datetime({ message: "Invalid date format. Use ISO 8601 format." })
      .or(z.date()),

    status: z
      .enum(["planned", "in progress", "completed", "cancelled"])
      .optional()
      .default("planned"),

    project: objectIdSchema.refine(
      (val) => val !== undefined,
      {
        message: "Project ID is required.",
      }
    ),

    userStories: z
      .array(objectIdSchema)
      .optional()
      .default([]),
  })
  .refine(
    (data) => {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);
      return end > start;
    },
    {
      message: "End date must be after start date.",
      path: ["endDate"],
    }
  );

// Update Sprint Schema (all fields optional)
export const updateSprintSchema = z
  .object({
    title: z
      .string()
      .min(3, "Sprint title must be at least 3 characters long.")
      .trim()
      .optional(),

    description: z
      .string()
      .optional(),

    startDate: z
      .string()
      .datetime({ message: "Invalid date format. Use ISO 8601 format." })
      .or(z.date())
      .optional(),

    endDate: z
      .string()
      .datetime({ message: "Invalid date format. Use ISO 8601 format." })
      .or(z.date())
      .optional(),

    status: z
      .enum(["planned", "in progress", "completed", "cancelled"])
      .optional(),

    userStories: z
      .array(objectIdSchema)
      .optional(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        return end > start;
      }
      return true;
    },
    {
      message: "End date must be after start date!!",
      path: ["endDate"],
    }
  );

// Update Sprint Status Schema (separate for status-only updates)
export const updateSprintStatusSchema = z.object({
  status: z.enum(["planned", "in progress", "completed", "cancelled"], {
    required_error: "Status is required.",
    invalid_type_error: "Invalid status value.",
  }),
});

// Param ID Schema (for route parameters)
export const paramIdSchema = z.object({
  id: objectIdSchema,
});

// Project ID Schema (for getting sprints by project)
export const projectIdParamSchema = z.object({
  projectId: objectIdSchema,
});
// Params schema for sprint routes
export const sprintParamsSchema = z.object({
  id: objectIdSchema,         // project ID
  id_sprint: objectIdSchema,  // sprint ID
});
