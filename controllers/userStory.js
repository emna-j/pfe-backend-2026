import { UserStory } from "../models/userStory.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";

// CREATE UN USERSTORY
export const createUserStory = catchAsync(async (req, res, next) => {
  const sprintId = req.params.id_sprint;

  const newStory = await UserStory.create({
    ...req.body,
    sprint: sprintId,
  });

  res.status(201).json({
    message: "User story créée avec succès",
    model: newStory,
  });
});

// CHERCHER UN USERSTORY PAR ID
export const getUserStory = catchAsync(async (req, res, next) => {
  const story = await UserStory.findById(req.params.id_userstory);

  if (!story) return next(new AppError("UserStory non trouvée", 404));

  res.json({
    message: "Success",
    model: story,
  });
});

// 3. UPDATE
export const updateUserStory = catchAsync(async (req, res, next) => {
  const story = await UserStory.findByIdAndUpdate(
    req.params.id_userstory,
    req.body,
    { new: true, runValidators: true }
  );

  if (!story) return next(new AppError("UserStory introuvable", 404));

  res.json({
    message: "Mise à jour réussie",
    model: story,
  });
});

// 4. DELETE
export const deleteUserStory = catchAsync(async (req, res, next) => {
  const deleted = await UserStory.findByIdAndDelete(req.params.id_userstory);

  if (!deleted) return next(new AppError("UserStory introuvable", 404));

  res.json({
    message: "UserStory supprimée",
  });
});
