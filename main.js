import { fetchTasks } from './api.js';
import { Task, TaskManager } from './taskManager.js';

const taskManager = new TaskManager();

const loadTasksBtn = document.getElementById('loadTasksBtn');
const taskListEl = document.getElementById('taskList');
const statusMessageEl = document.getElementById('statusMessage');

loadTasksBtn.addEventListener('click', handleLoadTasks);

async function handleLoadTasks() {
    statusMessageEl.textContent = "Loading tasks...";
    statusMessageEl.style.color = "blue";
    taskListEl.innerHTML = ''; 

    try {
        const rawData = await fetchTasks();

        const jsonString = JSON.stringify(rawData);
        const parsedData = JSON.parse(jsonString);

        const taskInstances = parsedData.map(t => new Task(t.id, t.title, t.completed));

        taskManager.setTasks(taskInstances);

        statusMessageEl.textContent = "";
        renderTasks();

    } catch (error) {
        console.error(error);
        statusMessageEl.textContent = "Error: Could not load tasks.";
        statusMessageEl.style.color = "red";
    }
}

function renderTasks() {
    taskListEl.innerHTML = '';

    taskManager.tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('task');
        
        if (task.completed) {
            taskDiv.classList.add('completed');
        }

        const titleSpan = document.createElement('span');
        titleSpan.textContent = task.title;

        const btnContainer = document.createElement('div');

        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = task.completed ? "Undo" : "Done";
        toggleBtn.addEventListener('click', () => {
            taskManager.toggleTask(task.id);
            renderTasks();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => {
            taskManager.removeTask(task.id);
            renderTasks();
        });

        btnContainer.appendChild(toggleBtn);
        btnContainer.appendChild(deleteBtn);
        taskDiv.appendChild(titleSpan);
        taskDiv.appendChild(btnContainer);
        
        taskListEl.appendChild(taskDiv);
    });
}