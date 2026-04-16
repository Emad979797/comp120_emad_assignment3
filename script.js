// ── TaskFlow – script.js ──────────────────────────────────────────────────────
// Persists tasks in localStorage. No backend or build step required.

const STORAGE_KEY = 'taskflow_tasks';

let tasks = loadTasks();
let editingId = null;
let deletingId = null;

// ── DOM references ────────────────────────────────────────────────────────────
const taskForm     = document.getElementById('task-form');
const taskList     = document.getElementById('task-list');
const taskCount    = document.getElementById('task-count');
const overlay      = document.getElementById('modal-overlay');

const editModal    = document.getElementById('edit-modal');
const editTitle    = document.getElementById('edit-title');
const editNotes    = document.getElementById('edit-notes');
const editPriority = document.getElementById('edit-priority');
const editDue      = document.getElementById('edit-due');

const deleteModal  = document.getElementById('delete-modal');

// ── Storage helpers ───────────────────────────────────────────────────────────
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ── Render ────────────────────────────────────────────────────────────────────
function render() {
  taskList.innerHTML = '';
  taskCount.textContent = tasks.length;

  if (tasks.length === 0) {
    taskList.innerHTML = '<p class="empty-state">No tasks yet — add one above! 🎉</p>';
    return;
  }

  tasks.forEach(task => {
    const card = document.createElement('div');
    card.className = `task-card priority-${task.priority}${task.completed ? ' completed' : ''}`;
    card.dataset.id = task.id;

    card.innerHTML = `
      <input class="task-checkbox" type="checkbox" ${task.completed ? 'checked' : ''} 
             aria-label="Mark complete" />
      <div class="task-body">
        <div class="task-title">${escapeHtml(task.title)}</div>
        ${task.notes ? `<div class="task-notes">${escapeHtml(task.notes)}</div>` : ''}
        <div class="task-meta">
          <span class="badge badge-${task.priority}">${task.priority}</span>
          ${task.due ? `<span class="due-date">📅 ${task.due}</span>` : ''}
        </div>
      </div>
      <div class="task-actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Checkbox toggle
    card.querySelector('.task-checkbox').addEventListener('change', () => {
      task.completed = !task.completed;
      saveTasks();
      render();
    });

    // Edit button
    card.querySelector('.edit-btn').addEventListener('click', () => openEdit(task.id));

    // Delete button
    card.querySelector('.delete-btn').addEventListener('click', () => openDelete(task.id));

    taskList.appendChild(card);
  });
}

// ── Add task ──────────────────────────────────────────────────────────────────
taskForm.addEventListener('submit', e => {
  e.preventDefault();

  const title = document.getElementById('task-title').value.trim();
  if (!title) return;

  const task = {
    id:        Date.now(),
    title,
    notes:     document.getElementById('task-notes').value.trim(),
    priority:  document.getElementById('task-priority').value,
    due:       document.getElementById('task-due').value,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.unshift(task);
  saveTasks();
  render();
  taskForm.reset();
});

// ── Edit modal ────────────────────────────────────────────────────────────────
function openEdit(id) {
  editingId = id;
  const task = tasks.find(t => t.id === id);
  editTitle.value    = task.title;
  editNotes.value    = task.notes;
  editPriority.value = task.priority;
  editDue.value      = task.due;
  openModal(editModal);
}

document.getElementById('save-edit').addEventListener('click', () => {
  const task = tasks.find(t => t.id === editingId);
  if (!task) return;

  const newTitle = editTitle.value.trim();
  if (!newTitle) return;

  task.title    = newTitle;
  task.notes    = editNotes.value.trim();
  task.priority = editPriority.value;
  task.due      = editDue.value;

  saveTasks();
  render();
  closeModals();
});

document.getElementById('cancel-edit').addEventListener('click', closeModals);

// ── Delete modal ──────────────────────────────────────────────────────────────
function openDelete(id) {
  deletingId = id;
  openModal(deleteModal);
}

document.getElementById('confirm-delete').addEventListener('click', () => {
  tasks = tasks.filter(t => t.id !== deletingId);
  saveTasks();
  render();
  closeModals();
});

document.getElementById('cancel-delete').addEventListener('click', closeModals);

// ── Modal helpers ─────────────────────────────────────────────────────────────
function openModal(modal) {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

function closeModals() {
  editModal.classList.add('hidden');
  deleteModal.classList.add('hidden');
  overlay.classList.add('hidden');
  editingId  = null;
  deletingId = null;
}

overlay.addEventListener('click', closeModals);

// ── Utility ───────────────────────────────────────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── Init ──────────────────────────────────────────────────────────────────────
render();
