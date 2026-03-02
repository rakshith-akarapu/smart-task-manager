import React from 'react';

function TaskItem({ task, onToggle, onDelete }) {
    return (
        <li className={`flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 animate-in fade-in zoom-in duration-300 ${task.completed
                ? 'bg-neutral-900 border-neutral-800 opacity-60'
                : 'bg-neutral-800/80 border-neutral-700 shadow-sm'
            }`}>
            <div className="flex flex-col flex-1 mr-4">
                <span className={`text-lg font-medium transition-colors ${task.completed ? 'text-neutral-500 line-through' : 'text-neutral-100'
                    }`}>
                    {task.text}
                </span>
                {task.dueDate && (
                    <span className={`text-sm mt-1.5 flex items-center gap-1.5 ${task.completed ? 'text-neutral-600' : 'text-neutral-400'
                        }`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        {task.dueDate}
                    </span>
                )}
            </div>

            <div className="flex gap-2">
                <button
                    onClick={() => onToggle(task.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 ${task.completed
                            ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                            : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20'
                        }`}
                >
                    {task.completed ? 'Undo' : 'Done'}
                </button>
                <button
                    onClick={() => onDelete(task.id)}
                    className="px-4 py-2 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all duration-200 hover:scale-105"
                >
                    Delete
                </button>
            </div>
        </li>
    );
}

export default TaskItem;
