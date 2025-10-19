import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const loggedMiddleware = async (req, res, next) => {
  try {
    // get the token from the request header
    const token = req.headers.authorization.split(" ")[1];

    // verify the token using the same secret key
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // extract the id from the decoded token
    const userId = decodedToken.userId;

    // check if the user still exists in the database
    const user = await User.findOne({ _id: userId });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    req.auth = {
      userId: userId,
      role: user.role,
    };
    next();
  } catch (error) {
    res.status(401).json({ error: "Authentication failed!" });
  }
};

export const isStudent = (req, res, next) => {
  if (req.auth.role === "student") {
    next();
  } else {
    res.status(403).json({ error: "Access forbidden: Students only!" });
  }
};
