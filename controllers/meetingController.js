const Meeting = require('../models/Meeting');
const asyncHandler = require('express-async-errors'); 

// Créer une réunion
const createMeeting = async (req, res) => {
    const { title, agenda, datePlanned, userStory, task, reportVersion } = req.body;

    const meeting = new Meeting({
        title,
        agenda,
        datePlanned,
        userStory,
        task,
        reportVersion
    });

    await meeting.save();
    res.status(201).json(meeting);
};

// Récupérer toutes les réunions
const getMeetings = async (req, res) => {
    const meetings = await Meeting.find();
    res.json(meetings);
};

// Récupérer une réunion par ID
const getMeetingById = async (req, res) => {
    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) {
        return res.status(404).json({ message: 'Meeting not found' });
    }
    res.json(meeting);
};

// Mettre à jour une réunion
const updateMeeting = async (req, res) => {
    const meeting = await Meeting.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!meeting) {
        return res.status(404).json({ message: 'Meeting not found' });
    }
    res.json(meeting);
};

// Supprimer une réunion
const deleteMeeting = async (req, res) => {
    const meeting = await Meeting.findByIdAndDelete(req.params.id);
    if (!meeting) {
        return res.status(404).json({ message: 'Meeting not found' });
    }
    res.json({ message: 'Meeting deleted successfully' });
};

module.exports = {
    createMeeting,
    getMeetings,
    getMeetingById,
    updateMeeting,
    deleteMeeting
};
