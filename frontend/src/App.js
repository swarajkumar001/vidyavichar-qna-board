import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StickyNote from './components/StickyNote';
import QuestionForm from './components/QuestionForm';
import './App.css';

function App() {
    const [questions, setQuestions] = useState([]);
    const [filter, setFilter] = useState('');

    const fetchQuestions = () => {
        const url = filter ? `http://localhost:5000/questions?status=${filter}` : 'http://localhost:5000/questions';
        axios.get(url)
            .then(response => setQuestions(response.data))
            .catch(error => console.error(error));
    };

    useEffect(() => {
        fetchQuestions();
    }, [filter]);

    return (
        <div className="App">
            <header className="app-header">
                <h1>VidyaVichar Q&A Board</h1>
                <QuestionForm fetchQuestions={fetchQuestions} />
            </header>
            
            <div className="filter-controls">
                <span>Filter by:</span>
                <button onClick={() => setFilter('')}>All</button>
                <button onClick={() => setFilter('unanswered')}>Unanswered</button>
                <button onClick={() => setFilter('important')}>Important</button>
            </div>

            <main className="question-board">
                {questions.map(q => (
                    <StickyNote key={q._id} question={q} fetchQuestions={fetchQuestions} />
                ))}
            </main>
        </div>
    );
}

export default App;