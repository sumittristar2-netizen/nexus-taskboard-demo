import { Task } from "../types";
import { Trash2, User, AlertCircle } from "lucide-react";

interface Props {
  task: Task;
  onDelete: (id: string) => void;
  onMove: (id: string, newStatus: Task['status']) => void;
}

export const TaskCard = ({ task, onDelete, onMove }: Props) => {
  const getPriorityColor = (p: string) => 
    p === 'High' ? 'text-red-600' : p === 'Medium' ? 'text-amber-600' : 'text-blue-600';

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-slate-800">{task.title}</h3>
        <button onClick={() => onDelete(task.id)} className="text-slate-400 hover:text-red-500">
          <Trash2 size={16} />
        </button>
      </div>
      <p className="text-sm text-slate-600 mb-4">{task.description}</p>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1"><User size={14} /> {task.assignee}</div>
        <div className={`flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
          <AlertCircle size={14} /> {task.priority}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {task.status !== 'To Do' && <button onClick={() => onMove(task.id, 'To Do')} className="text-[10px] bg-slate-100 px-2 py-1 rounded">To Do</button>}
        {task.status !== 'In Progress' && <button onClick={() => onMove(task.id, 'In Progress')} className="text-[10px] bg-slate-100 px-2 py-1 rounded">In Progress</button>}
        {task.status !== 'Done' && <button onClick={() => onMove(task.id, 'Done')} className="text-[10px] bg-slate-100 px-2 py-1 rounded">Done</button>}
      </div>
    </div>
  );
};