import { useState } from "react";
import { Task, Priority } from "../types";

export const TaskForm = ({ onAdd }: { onAdd: (t: Omit<Task, 'id'>) => void }) => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('Unassigned');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    onAdd({ title, description: 'No description', assignee, priority: 'Medium', status: 'To Do' });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input 
        value={title} onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
      />
      <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Add</button>
    </form>
  );
};