// script.js - maneja tareas

const TASKS_KEY = 'tasks_v1';

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

const totalEl = document.getElementById('totalTasks');
const completedEl = document.getElementById('completedTasks');
const pendingEl = document.getElementById('pendingTasks');
const completedPercentEl = document.getElementById('progress');

const sortA = document.getElementById('sortAZ');
const sortZ = document.getElementById('sortZA');
const completeAllBtn = document.getElementById('completeAll');
const deleteAllBtn = document.getElementById('deleteAllBtn');

let tasks = loadTasks();

function loadTasks() {
	try {
		const raw = localStorage.getItem(TASKS_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch (e) {
		console.error('Error cargando tareas', e);
		return [];
	}
}

function saveTasks() {
	localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function renderTasks() {
	if (!taskList) return;

	taskList.innerHTML = '';

	if (tasks.length === 0) {
		taskList.innerHTML = '<p>No hay tareas</p>';
		updateStats();
		return;
	}

	tasks.forEach(task => {
		const item = document.createElement('div');
		item.className = 'task-item';

		const cb = document.createElement('input');
		cb.type = 'checkbox';
		cb.checked = task.completed;

		cb.addEventListener('change', () => {
			task.completed = cb.checked;
			saveTasks();
			renderTasks();
		});

		const text = document.createElement('span');
		text.textContent = task.text;

		const del = document.createElement('button');
		del.textContent = 'Eliminar';

		del.addEventListener('click', () => {
			tasks = tasks.filter(t => t.id !== task.id);
			saveTasks();
			renderTasks();
		});

		item.appendChild(cb);
		item.appendChild(text);
		item.appendChild(del);

		taskList.appendChild(item);
	});

	updateStats();
}

function updateStats() {
	const total = tasks.length;
	const completed = tasks.filter(t => t.completed).length;
	const pending = total - completed;

	if (totalEl) totalEl.textContent = total;
	if (completedEl) completedEl.textContent = completed;
	if (pendingEl) pendingEl.textContent = pending;

	const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
	if (completedPercentEl) completedPercentEl.textContent = pct + '%';
}

function addTask() {
	const text = taskInput.value.trim();
	if (!text) return;

	if (text.length < 5) {
		alert('La tarea debe tener al menos 5 caracteres.');
		return;
	}

	const existe = tasks.some(t => t.text.toLowerCase() === text.toLowerCase());
	if (existe) {
		alert('Esa tarea ya existe');
		return;
	}

	const task = {
		id: Date.now().toString(),
		text,
		completed: false
	};

	tasks.push(task);
	saveTasks();
	renderTasks();

	taskInput.value = '';
}

if (addTaskBtn) {
	addTaskBtn.addEventListener('click', addTask);
}

if (taskInput) {
	taskInput.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			addTask();
		}
	});
}

if (sortA) {
	sortA.addEventListener('click', () => {
		tasks.sort((a, b) => a.text.localeCompare(b.text));
		saveTasks();
		renderTasks();
	});
}

if (sortZ) {
	sortZ.addEventListener('click', () => {
		tasks.sort((a, b) => b.text.localeCompare(a.text));
		saveTasks();
		renderTasks();
	});
}

if (completeAllBtn) {
	completeAllBtn.addEventListener('click', () => {
		tasks.forEach(t => t.completed = true);
		saveTasks();
		renderTasks();
	});
}

if (deleteAllBtn) {
	deleteAllBtn.addEventListener('click', () => {
		if (!confirm('¿Borrar todas las tareas?')) return;
		tasks = [];
		saveTasks();
		renderTasks();
	});
}

renderTasks();