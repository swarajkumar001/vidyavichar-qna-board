import React, { useState } from 'react';
import axios from 'axios';

export default function QuestionForm({ fetchQuestions }) {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() === '') return;

        axios.post('http://localhost:5000/questions/add', { text })
            .then(() => {
                setText('');
                fetchQuestions();
            })
            .catch(err => console.error(err));
    };

    return (
        <form onSubmit={handleSubmit} className="question-form">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Post a question in real-time..."
            />
            <button type="submit">Ask</button>
        </form>
    );
}