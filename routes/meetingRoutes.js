const express = require('express');
const router = express.Router();
const meetingController = require('../controllers/meetingController');
const { protect, authorize } = require('../middlewares/authMiddleware'); 

router.use(protect);

router.post('/', authorize('Student'), meetingController.createMeeting);
router.put('/:id', authorize('Student'), meetingController.updateMeeting);
router.delete('/:id', authorize('Student'), meetingController.deleteMeeting);

router.get('/', meetingController.getMeetings);
router.get('/:id', meetingController.getMeetingById);

module.exports = router;
