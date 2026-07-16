import './style.css'; 
import { loadTasks } from './storage.js';
import { initTasks, createTask } from './taskService.js';
import { renderTasks, updateStats } from './uiManager.js';

let currentFilter = 'all';

window.onload = function() {
    initTasks(loadTasks());
    
    document.getElementById('addBtn').onclick = handleAddTask;
    document.getElementById('taskInput').onkeypress = (e) => {
        if (e.key === 'Enter') handleAddTask();
    };

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.onclick = function() {
            currentFilter = this.getAttribute('data-filter');
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            renderTasks(currentFilter);
        };
    });
    
    renderTasks(currentFilter);
    updateStats();
};

function handleAddTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    createTask(text);
    input.value = '';
    
    renderTasks(currentFilter);
    updateStats();
}