import { Task } from "../types";

const STORAGE_KEY = "nexus-kanban-data";

const SEED_DATA: Task[] = [
  { id: '1', title: 'Setup Authentication', description: 'Implement JWT flow', assignee: 'Alex', priority: 'High', status: 'Done' },
  { id: '2', title: 'Dashboard UI', description: 'Build responsive grid', assignee: 'Sam', priority: 'Medium', status: 'In Progress' },
  { id: '3', title: 'API Integration', description: 'Connect endpoints', assignee: 'Alex', priority: 'High', status: 'To Do' },
  { id: '4', title: 'Write Documentation', description: 'Update README', assignee: 'Jordan', priority: 'Low', status: 'To Do' },
  { id: '5', title: 'Fix Auth Bugs', description: 'Resolve token refresh issue', assignee: 'Sam', priority: 'High', status: 'To Do' },
];

export const loadTasks = (): Task[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : SEED_DATA;
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};