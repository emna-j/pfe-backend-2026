import Sprint from "../models/Sprint.js";
import Project from "../models/Project.js";
import AppError from "../utils/appError.js";
import catchAsync from "../utils/catchAsync.js";

export const createSprint = catchAsync(async (req, res, next) => {
  const { title, description, startDate, endDate, status, project, userStories } = req.body;

  const projectExists = await Project.findById(project);
  if (!projectExists) {
    return next(new AppError("Project not found.", 404));
  }

  if (projectExists.student.toString() !== req.user._id.toString()) {
    return next(new AppError("You are not authorized to create sprints for this project.", 403));
  }

  const projectStartDate = new Date(projectExists.startDate);
  const projectEndDate = new Date(projectExists.endDate);
  const sprintStartDate = new Date(startDate);
  const sprintEndDate = new Date(endDate);

  if (sprintStartDate < projectStartDate || sprintEndDate > projectEndDate) {
    return next(
      new AppError(
        "Sprint dates must be within the project timeline.",
        400
      )
    );
  }

  const sprint = await Sprint.create({
    title,
    description,
    startDate,
    endDate,
    status,
    project,
    userStories: userStories || [],
  });

  res.status(201).json({
    status: "success",
    data: {
      sprint,
    },
  });
});


export const getProjectSprints = catchAsync(async (req, res, next) => {
  const { projectId } = req.params;

  const project = await Project.findById(projectId);
  if (!project) {
    return next(new AppError("Project not found.", 404));
  }

  const isStudent = project.student.toString() === req.user._id.toString();
  const isSupervisor =
    project.universitySupervisor.toString() === req.user._id.toString() ||
    project.companySupervisor.toString() === req.user._id.toString();

  if (!isStudent && !isSupervisor) {
    return next(
      new AppError("You are not authorized to view sprints for this project.", 403)
    );
  }

  const sprints = await Sprint.find({ project: projectId })
    .populate("userStories")
    .sort({ startDate: 1 });

  res.status(200).json({
    status: "success",
    results: sprints.length,
    data: {
      sprints,
    },
  });
});

export const getSprintById = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const sprint = await Sprint.findById(id)
    .populate("project")
    .populate("userStories");

  if (!sprint) {
    return next(new AppError("Sprint not found.", 404));
  }

  const project = sprint.project;
  const isStudent = project.student.toString() === req.user._id.toString();
  const isSupervisor =
    project.universitySupervisor.toString() === req.user._id.toString() ||
    project.companySupervisor.toString() === req.user._id.toString();

  if (!isStudent && !isSupervisor) {
    return next(
      new AppError("You are not authorized to view this sprint.", 403)
    );
  }

  res.status(200).json({
    status: "success",
    data: {
      sprint,
    },
  });
});

export const updateSprint = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { title, description, startDate, endDate, status, userStories } = req.body;

  const sprint = await Sprint.findById(id).populate("project");

  if (!sprint) {
    return next(new AppError("Sprint not found.", 404));
  }

  if (sprint.project.student.toString() !== req.user._id.toString()) {
    return next(
      new AppError("You are not authorized to update this sprint.", 403)
    );
  }

  const newStartDate = startDate ? new Date(startDate) : sprint.startDate;
  const newEndDate = endDate ? new Date(endDate) : sprint.endDate;
  const projectStartDate = new Date(sprint.project.startDate);
  const projectEndDate = new Date(sprint.project.endDate);

  if (newStartDate < projectStartDate || newEndDate > projectEndDate) {
    return next(
      new AppError(
        "Sprint dates must be within the project timeline.",
        400
      )
    );
  }

  if (title !== undefined) sprint.title = title;
  if (description !== undefined) sprint.description = description;
  if (startDate !== undefined) sprint.startDate = startDate;
  if (endDate !== undefined) sprint.endDate = endDate;
  if (status !== undefined) sprint.status = status;
  if (userStories !== undefined) sprint.userStories = userStories;

  await sprint.save();

  res.status(200).json({
    status: "success",
    data: {
      sprint,
    },
  });
});

//for updating only the statusS
export const updateSprintStatus = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  const sprint = await Sprint.findById(id).populate("project");

  if (!sprint) {
    return next(new AppError("Sprint not found.", 404));
  }

  if (sprint.project.student.toString() !== req.user._id.toString()) {
    return next(
      new AppError("You are not authorized to update this sprint.", 403)
    );
  }

  sprint.status = status;
  await sprint.save();

  res.status(200).json({
    status: "success",
    data: {
      sprint,
    },
  });
});


export const deleteSprint = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const sprint = await Sprint.findById(id).populate("project");

  if (!sprint) {
    return next(new AppError("Sprint not found.", 404));
  }

  if (sprint.project.student.toString() !== req.user._id.toString()) {
    return next(
      new AppError("You are not authorized to delete this sprint.", 403)
    );
  }

  await Sprint.findByIdAndDelete(id);

  res.status(204).json({
    status: "success",
    data: null,
  });
});