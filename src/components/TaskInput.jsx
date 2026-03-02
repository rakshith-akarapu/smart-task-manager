import React, { useState } from 'react';

function TaskInput({ onAddTask }) {
    const [inputValue, setInputValue] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleDateChange = (e) => {
        setDueDate(e.target.value);
    };

    const handleSubmit = () => {
        if (inputValue.trim()) {
            onAddTask(inputValue, dueDate);
            setInputValue(''); // Clear input after adding
            setDueDate('');    // Clear date after adding
        }
    };

    return (
        <div className="flex flex-col md:flex-row gap-3 w-full">
            <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Enter a task..."
                className="flex-1 px-5 py-3 bg-neutral-800/50 border border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent transition-all text-white placeholder-neutral-500"
            />
            <input
                type="date"
                value={dueDate}
                onChange={handleDateChange}
                className="px-5 py-3 bg-neutral-800/50 border border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent text-neutral-300 transition-all font-medium color-scheme-dark"
            />
            <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-white hover:bg-neutral-200 text-neutral-950 font-semibold rounded-xl transition-all duration-200 hover:scale-105 shadow-md whitespace-nowrap"
            >
                Add Task
            </button>
        </div>
    );
}

export default TaskInput;
