"use strict";
// ============================================================
// TYPES
// ============================================================
// ============================================================
// DOM REFERENCES (typed)
// ============================================================
// `getElementById` returns `HTMLElement | null` in TypeScript's
// lib types, since the element might not exist. The `as HTMLInputElement`
// casts tell the compiler "trust me, I know this one is an input" so we
// can access input-specific properties like `.value` without errors.
// The `!` (non-null assertion) tells TS "this will not be null" —
// safe here because these elements are hard-coded in index.html.
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoListEl = document.getElementById('todoList');
const todoCount = document.getElementById('todoCount');
const clearDoneBtn = document.getElementById('clearDoneBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
// ============================================================
// STATE
// ============================================================
const STORAGE_KEY = 'js-playground-todos';
// Explicitly typed as an array of Todo objects. Pushing anything
// that doesn't match the Todo shape into this array is now a
// compile-time error, not something you'd only discover at runtime.
let todos = [];
let currentFilter = 'all';
// ============================================================
// PERSISTENCE
// ============================================================
function loadTodos() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        // JSON.parse returns `any` by default — casting to Todo[] tells
        // TypeScript what shape to expect for everything downstream.
        todos = raw ? JSON.parse(raw) : [];
    }
    catch (_a) {
        todos = []; // corrupted/invalid stored data — fail safe
    }
}
function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
// ============================================================
// MUTATIONS
// ============================================================
function addTodo(text) {
    const newTodo = { id: Date.now().toString(), text, done: false };
    todos.push(newTodo);
    saveTodos();
    render();
}
function toggleTodo(id) {
    todos = todos.map((t) => (t.id === id ? Object.assign(Object.assign({}, t), { done: !t.done }) : t));
    saveTodos();
    render();
}
function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    render();
}
function clearCompleted() {
    todos = todos.filter((t) => !t.done);
    saveTodos();
    render();
}
// ============================================================
// DERIVED STATE / RENDERING
// ============================================================
function getVisibleTodos() {
    if (currentFilter === 'active')
        return todos.filter((t) => !t.done);
    if (currentFilter === 'done')
        return todos.filter((t) => t.done);
    return todos;
}
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
function render() {
    const visible = getVisibleTodos();
    if (visible.length === 0) {
        todoListEl.innerHTML = `<div class="empty-state">Nothing here yet.</div>`;
    }
    else {
        todoListEl.innerHTML = visible
            .map((t) => `
      <li class="todo-item" data-id="${t.id}">
        <div class="todo-check ${t.done ? 'checked' : ''}" data-action="toggle">${t.done ? '✓' : ''}</div>
        <span class="todo-text ${t.done ? 'done' : ''}">${escapeHtml(t.text)}</span>
        <button class="todo-del" data-action="delete" aria-label="Delete">✕</button>
      </li>
    `)
            .join('');
    }
    const remaining = todos.filter((t) => !t.done).length;
    todoCount.textContent = `${remaining} item${remaining === 1 ? '' : 's'} left`;
}
// ============================================================
// EVENT WIRING
// ============================================================
addTodoBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (!text)
        return;
    addTodo(text);
    todoInput.value = '';
    todoInput.focus();
});
todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter')
        addTodoBtn.click();
});
// Event delegation: one listener on the <ul> handles clicks for
// every current AND future <li>. `e.target` is typed as EventTarget
// by default, so we narrow it to Element before calling DOM methods
// on it — this is what "type narrowing" means in practice.
todoListEl.addEventListener('click', (e) => {
    const target = e.target;
    const item = target.closest('.todo-item');
    if (!item)
        return;
    const id = item.dataset.id;
    const action = target.dataset.action;
    if (!id)
        return;
    if (action === 'toggle')
        toggleTodo(id);
    if (action === 'delete')
        deleteTodo(id);
});
clearDoneBtn.addEventListener('click', clearCompleted);
filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        // btn.dataset.filter is typed as `string | undefined`, but we know
        // it will always be 'all' | 'active' | 'done' because that's all
        // that's in index.html — the cast tells TypeScript to trust that.
        currentFilter = btn.dataset.filter;
        render();
    });
});
// ============================================================
// BOOT
// ============================================================
loadTodos();
render();
//# sourceMappingURL=todo.js.map