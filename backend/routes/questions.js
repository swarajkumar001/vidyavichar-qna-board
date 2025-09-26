// backend/routes/questions.js

const router = require('express').Router();
const Question = require('../models/question.model');

// GET: Fetch all questions (with optional filtering by status)
router.route('/').get(async (req, res) => {
    try {
        const filter = req.query.status ? { status: req.query.status } : {};
        const questions = await Question.find(filter).sort({ createdAt: -1 });
        res.json(questions);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// POST: Add a new question
router.route('/add').post(async (req, res) => {
    const { text, author } = req.body;

    // Validation to prevent empty questions [cite: 15]
    if (!text || text.trim() === '') {
        return res.status(400).json('Error: Question text cannot be empty.');
    }

    const newQuestion = new Question({ text, author });

    try {
        await newQuestion.save();
        res.json('Question added!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// PATCH: Update a question's status (e.g., mark as "answered")
router.route('/update/:id').patch(async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) return res.status(404).json('Error: Question not found.');

        question.status = req.body.status; // Get new status from request
        await question.save();
        res.json('Question status updated!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

// DELETE: Clear all questions from the board
router.route('/clear').delete(async (req, res) => {
    try {
        await Question.deleteMany({});
        res.json('All questions cleared!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

module.exports = router;