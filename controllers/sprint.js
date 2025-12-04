import Sprint from "../models/Sprint.js";
import Project from "../models/Project.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";

// CREATE SPRINT
export const createSprint = catchAsync(async (req, res, next) => {
  const { id: projectId } = req.params; // project id
  const studentId = req.auth.userId;

  // Check project exists
  const project = await Project.findById(projectId);
  if (!project) return next(new AppError("Project not found", 404));

  // Check project belongs to student
  if (project.student.toString() !== studentId)
    return next(
      new AppError(
        "You are not allowed to create sprints for this project.",
        403
      )
    );

  const sprint = await Sprint.create({
    ...req.body,
    project: projectId,
  });

  res.status(201).json({
    status: "success",
    sprint,
  });
});

// GET ALL SPRINTS FOR A PROJECT
export const getProjectSprints = catchAsync(async (req, res, next) => {
  const { id: projectId } = req.params;

  const sprints = await Sprint.find({ project: projectId });

  res.status(200).json({
    status: "success",
    count: sprints.length,
    sprints,
  });
});

// GET SPRINT BY ID
export const getSprintById = catchAsync(async (req, res, next) => {
  const { id_sprint } = req.params;

  const sprint = await Sprint.findById(id_sprint);
  if (!sprint) return next(new AppError("Sprint not found", 404));

  res.status(200).json({
    status: "success",
    sprint,
  });
});

// UPDATE SPRINT
export const updateSprint = catchAsync(async (req, res, next) => {
  const { id_sprint } = req.params;
  const studentId = req.auth.userId;

  const sprint = await Sprint.findById(id_sprint);
  if (!sprint) return next(new AppError("Sprint not found", 404));

  // Security: check sprint belongs to the student's project
  const project = await Project.findById(sprint.project);
  if (!project) return next(new AppError("Project not found", 404));

  if (project.student.toString() !== studentId)
    return next(
      new AppError("You are not allowed to update this sprint.", 403)
    );

  // Update
  const updatedSprint = await Sprint.findByIdAndUpdate(id_sprint, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    status: "success",
    sprint: updatedSprint,
  });
});

// DELETE SPRINT
export const deleteSprint = catchAsync(async (req, res, next) => {
  const { id_sprint } = req.params;
  const studentId = req.auth.userId;

  const sprint = await Sprint.findById(id_sprint);
  if (!sprint) return next(new AppError("Sprint not found", 404));

  // Security: verify ownership
  const project = await Project.findById(sprint.project);
  if (!project) return next(new AppError("Project not found", 404));

  if (project.student.toString() !== studentId)
    return next(
      new AppError("You are not allowed to delete this sprint.", 403)
    );

  await Sprint.findByIdAndDelete(id_sprint);

  res.status(204).json({
    status: "success",
    message: "Sprint deleted",
  });
});

// UPDATE STATUS ONLY
export const updateSprintStatus = catchAsync(async (req, res, next) => {
  const { id_sprint } = req.params;
  const { status } = req.body;
  const studentId = req.auth.userId;

  const sprint = await Sprint.findById(id_sprint);
  if (!sprint) return next(new AppError("Sprint not found", 404));

  const project = await Project.findById(sprint.project);
  if (!project) return next(new AppError("Project not found", 404));

  if (project.student.toString() !== studentId)
    return next(
      new AppError("You are not allowed to update this sprint.", 403)
    );

  sprint.status = status;
  await sprint.save();

  res.status(200).json({
    status: "success",
    sprint,
  });
});
