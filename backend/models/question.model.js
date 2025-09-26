// models/question.model.js
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        default: 'Anonymous'
    },
    status: {
        type: String,
        enum: ['unanswered', 'answered', 'important'],
        default: 'unanswered'
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt timestamps
});

const Question = mongoose.model('Question', questionSchema);
module.exports = Question;