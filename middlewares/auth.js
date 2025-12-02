import jwt from "jsonwebtoken";
import catchAsync from "../utils/catchAsync.js"; // Assure-toi que le path est correct
import AppError from "../utils/appError.js"; // Assure-toi que le path est correct
import User from "../models/User.js"; // Assure-toi que le path est correct

// Middleware pour protéger les routes (vérifie token JWT)
export const protect = catchAsync(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(
      new AppError("Vous n'êtes pas authentifié. Veuillez vous connecter.", 401)
    );
  }

  // Vérifie le token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // Récupère l'user
  const user = await User.findById(decoded.userId);
  if (!user) {
    return next(new AppError("Utilisateur non trouvé avec ce token.", 401));
  }

  // Ajoute l'user à req
  req.user = user;
  next();
});

// Middleware pour restreindre aux rôles spécifiques
export const restrictTo =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("Vous n'avez pas la permission pour cette action.", 403)
      );
    }
    next();
  };
