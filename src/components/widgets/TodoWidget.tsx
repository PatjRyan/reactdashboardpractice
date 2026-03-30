import React, { useState } from 'react';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

const TodoWidget: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo: TodoItem = {
      id: Math.random().toString(36).substring(2, 9),
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearAll = () => {
    if (window.confirm('Clear all tasks?')) {
      setTodos([]);
    }
  };

  return (
    <div className="h-full w-full flex flex-col p-4 bg-bg-surface overflow-hidden">
      <div className="flex items-center justify-between mb-4 border-b border-border-main pb-2">
        <h2 className="text-lg font-bold text-text-main">Tasks</h2>
        {todos.length > 0 && (
          <button 
            onClick={clearAll}
            className="text-xs text-red-500 hover:text-red-600 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      <form onSubmit={addTodo} className="mb-4 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 px-3 py-1 text-sm bg-bg-main border border-border-main rounded-md text-text-main focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </form>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {todos.length === 0 ? (
          <div className="h-full flex items-center justify-center text-sm text-text-main opacity-40 italic">
            No tasks yet
          </div>
        ) : (
          todos.map((todo) => (
            <div 
              key={todo.id} 
              className="flex items-center justify-between p-2 rounded-md bg-bg-main border border-border-main group transition-all"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-4 h-4 rounded border-border-main text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span className={`text-sm text-text-main truncate ${todo.completed ? 'line-through opacity-50' : ''}`}>
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="ml-2 p-1 text-text-main opacity-0 group-hover:opacity-40 hover:!opacity-100 hover:text-red-500 transition-all"
                title="Delete task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoWidget;
