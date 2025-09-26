import React from 'react';
import axios from 'axios';

export default function StickyNote({ question, fetchQuestions }) {
    const handleStatusChange = (newStatus) => {
        axios.patch(`http://localhost:5000/questions/update/${question._id}`, { status: newStatus })
            .then(() => fetchQuestions())
            .catch(err => console.error(err));
    };

    const noteClass = `sticky-note ${question.status}`;

    return (
        <div className={noteClass}>
            <p className="note-text">{question.text}</p>
            <div className="note-footer">
                <span className="note-status">{question.status}</span>
                <div className="instructor-controls">
                    <button onClick={() => handleStatusChange('answered')} title="Mark as Answered">✔️</button>
                    <button onClick={() => handleStatusChange('important')} title="Mark as Important">⭐</button>
                </div>
            </div>
        </div>
    );
}