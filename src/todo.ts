// ============================================================
// TYPES
// ============================================================

// Describes the exact shape every todo object must have.
// TypeScript will now error anywhere we try to create/use a
// todo that's missing a field or has the wrong type on one.
interface Todo {
  id: string;
  text: string;
  done: boolean;
}

// A union type: `filter` can ONLY ever be one of these three
// exact strings — assigning anything else is a compile error.
type Filter = 'all' | 'active' | 'done';

// ============================================================
// DOM REFERENCES (typed)
// ============================================================

// `getElementById` returns `HTMLElement | null` in TypeScript's
// lib types, since the element might not exist. The `as HTMLInputElement`
// casts tell the compiler "trust me, I know this one is an input" so we
// can access input-specific properties like `.value` without errors.
// The `!` (non-null assertion) tells TS "this will not be null" —
// safe here because these elements are hard-coded in index.html.
const todoInput    = document.getElementById('todoInput') as HTMLInputElement;
const addTodoBtn   = document.getElementById('addTodoBtn') as HTMLButtonElement;
const todoListEl   = document.getElementById('todoList') as HTMLUListElement;
const todoCount    = document.getElementById('todoCount') as HTMLSpanElement;
const clearDoneBtn = document.getElementById('clearDoneBtn') as HTMLButtonElement;
const filterBtns   = document.querySelectorAll