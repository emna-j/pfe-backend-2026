import express from "express";
import meetingController from "../controllers/meetingController.js";
import { loggedMiddleware, isStudent } from "../middlewares/auth.js";

const router = express.Router();

router.use(loggedMiddleware);

router.post("/", isStudent, meetingController.createMeeting);
router.put("/:id", isStudent, meetingController.updateMeeting);
router.delete("/:id", isStudent, meetingController.deleteMeeting);

router.get("/", meetingController.getMeetings);
router.get("/:id", meetingController.getMeetingById);

export default router;
