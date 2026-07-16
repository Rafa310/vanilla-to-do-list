import { tasks } from './taskService.js';
import { toggleTaskState, deleteTaskFromList } from './taskService.js';

export function renderTasks(currentFilter) {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 

    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    filteredTasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        taskDiv.innerHTML = `
            <span>${task.text}</span>
            <div class="task-buttons">
              <button class="complete-btn" data-id="${task.id}">
                ${task.completed ? "Reactivar" : "Completar"}
              </button>
              <button class="delete-btn" data-id="${task.id}">Eliminar</button>
            </div>
        `;

        taskDiv.querySelector('.complete-btn').onclick = function() {
            toggleTaskState(parseInt(this.getAttribute('data-id')));
            renderTasks(currentFilter);
            updateStats();
        };
        
        taskDiv.querySelector('.delete-btn').onclick = function() {
            deleteTaskFromList(parseInt(this.getAttribute('data-id')));
            renderTasks(currentFilter);
            updateStats();
        };
        
        taskList.appendChild(taskDiv);
    });
    
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay tareas para mostrar</p>';
    }
}

export function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    
    const statsDiv = document.getElementById('stats');
    statsDiv.innerHTML = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
}