import React, { useState, useEffect } from 'react';
import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';
import Hyperspeed from '../components/Hyperspeed';

function Home() {
    // Initialize state from localStorage if available
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    // Add filter state
    const [filter, setFilter] = useState('All');

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (text, dueDate) => {
        if (!text.trim()) return;
        const newTask = {
            id: Date.now(),
            text: text,
            dueDate: dueDate,
            completed: false
        };
        setTasks((prevTasks) => [...prevTasks, newTask]);
    };

    const toggleTask = (id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    };

    // Calculate filtered tasks without modifying original state
    const filteredTasks = tasks.filter(task => {
        if (filter === 'All') return true;
        if (filter === 'Completed') return task.completed;
        if (filter === 'Pending') return !task.completed;
        return true;
    });

    // Calculate task statistics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-black">
            <Hyperspeed
                effectOptions={{
                    "distortion": "turbulentDistortion",
                    "length": 400,
                    "roadWidth": 10,
                    "islandWidth": 2,
                    "lanesPerRoad": 3,
                    "fov": 90,
                    "fovSpeedUp": 150,
                    "speedUp": 2,
                    "carLightsFade": 0.4,
                    "totalSideLightSticks": 20,
                    "lightPairsPerRoadWay": 40,
                    "shoulderLinesWidthPercentage": 0.05,
                    "brokenLinesWidthPercentage": 0.1,
                    "brokenLinesLengthPercentage": 0.5,
                    "lightStickWidth": [0.12, 0.5],
                    "lightStickHeight": [1.3, 1.7],
                    "movingAwaySpeed": [60, 80],
                    "movingCloserSpeed": [-120, -160],
                    "carLightsLength": [12, 80],
                    "carLightsRadius": [0.05, 0.14],
                    "carWidthPercentage": [0.3, 0.5],
                    "carShiftX": [-0.8, 0.8],
                    "carFloorSeparation": [0, 5],
                    "colors": {
                        "roadColor": 526344,
                        "islandColor": 657930,
                        "background": 0,
                        "shoulderLines": 1250072,
                        "brokenLines": 1250072,
                        "leftCars": [14177983, 6770850, 12732332],
                        "rightCars": [242627, 941733, 3294549],
                        "sticks": 242627
                    }
                }}
            />

            <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-2xl shadow-xl w-full max-w-2xl p-6 md:p-8 relative z-10">
                <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-white tracking-tight">
                    Smart Student Task Manager
                </h1>

                <TaskInput onAddTask={addTask} />

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-3 justify-center my-8">
                    <button
                        onClick={() => setFilter('All')}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${filter === 'All'
                            ? 'bg-white text-neutral-950 shadow-md'
                            : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('Completed')}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${filter === 'Completed'
                            ? 'bg-white text-neutral-950 shadow-md'
                            : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                            }`}
                    >
                        Completed
                    </button>
                    <button
                        onClick={() => setFilter('Pending')}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${filter === 'Pending'
                            ? 'bg-white text-neutral-950 shadow-md'
                            : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                            }`}
                    >
                        Pending
                    </button>
                </div>

                <div className="flex justify-between text-sm text-neutral-500 mb-5 px-2 border-b border-neutral-800 pb-3">
                    <p>Total: <span className="font-semibold text-neutral-300">{totalTasks}</span></p>
                    <p>Completed: <span className="font-semibold text-neutral-300">{completedTasks}</span></p>
                </div>

                <ul className="space-y-4">
                    {filteredTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                        />
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Home;
