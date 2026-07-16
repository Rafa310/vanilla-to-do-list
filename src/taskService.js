import { saveTasks } from './storage.js';

export let tasks = [];
export let taskId = 1;

export function initTasks(loadedTasks) {
    tasks = loadedTasks;
    taskId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
}

export function createTask(text) {
    const newTask = {
        id: taskId++,
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
}

export function toggleTaskState(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
    }
}

export function deleteTaskFromList(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
}