import { useState, useEffect, useMemo } from "react";
import { Task } from "./types";
import { loadTasks, saveTasks } from "./lib/storage";
import { TaskCard } from "./components/TaskCard";
import { TaskForm } from "./components/TaskForm";
import { Search } from "lucide-react";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => setTasks(loadTasks()), []);
  useEffect(() => saveTasks(tasks), [tasks]);

  const filteredTasks = useMemo(() => 
    tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase())),
    [tasks, search]
  );

  const addTask = (t: Omit<Task, 'id'>) => 
    setTasks([...tasks, { ...t, id: Date.now().toString() }]);

  const deleteTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));

  const moveTask = (id: string, status: Task['status']) => 
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));

  const columns: Task['status'][] = ['To Do', 'In Progress', 'Done'];

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">NEXUS Kanban</h1>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 outline-none"
            />
          </div>
        </header>

        <TaskForm onAdd={addTask} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map(col => (
            <div key={col} className="space-y-4">
              <h2 className="font-bold text-slate-700 uppercase text-sm tracking-wider flex justify-between">
                {col} 
                <span className="bg-slate-200 px-2 rounded-full">{filteredTasks.filter(t => t.status === col).length}</span>
              </h2>
              {filteredTasks.filter(t => t.status === col).map(task => (
                <TaskCard key={task.id} task={task} onDelete={deleteTask} onMove={moveTask} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}