const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    agenda: {
        type: String,
        required: true
    },
    datePlanned: {
        type: Date,
        required: true
    },
    dateCompleted: {
        type: Date
    },
    userStory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserStory'
    },
    task: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task'
    },
    reportVersion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ReportVersion'
    },
    isValidated: {
        type: Boolean,
        default: false
    },
    validatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('Meeting', meetingSchema);
