# Todo List — TypeScript

The same todo app, rewritten in TypeScript for interview prep. TypeScript adds compile-time type checking on top of JavaScript, but browsers can't run `.ts` files directly — they need to be compiled ("transpiled") to plain `.js` first.

## Project structure

todo-ts/
├── index.html         ← loads dist/todo.js
├── src/
│   └── todo.ts         ← TypeScript source (edit this)
├── dist/
│   └── todo.js          ← compiled output (generated, don't edit by hand)
├── tsconfig.json        ← compiler configuration
├── package.json
└── README.md

## Setup

You need Node.js installed (which includes npm).

    npm install

This installs the TypeScript compiler (typescript) as a dev dependency, listed in package.json.

## Build

    npm run build

This runs tsc, which reads tsconfig.json, type-checks everything in src/, and — if there are no type errors — writes plain JavaScript to dist/todo.js.

While actively editing, run this instead to auto-rebuild on every save:

    npm run watch

## Run locally

Just open index.html in a browser — no server required.

## What's different from the JavaScript version

- interface Todo — defines the exact shape of a todo object (id, text, done).
- type Filter = 'all' | 'active' | 'done' — a union type.
- Typed DOM references — casting with `as HTMLInputElement` etc.
- Typed function signatures — every function declares parameter/return types.
- Type narrowing on events — narrowing EventTarget to Element/HTMLElement.

## Deploy to GitHub Pages

1. Push the whole todo-ts/ folder to a GitHub repo (include dist/todo.js).
2. Repo Settings → Pages → Source: Deploy from a branch → Branch: main, folder / (root).
3. Site goes live at https://<username>.github.io/<repo-name>/.

**Important:** if you edit src/todo.ts later, run npm run build again and commit the updated dist/todo.js.

## Interview talking points

- Why TypeScript needs a build step and JavaScript doesn't.
- The difference between a type error and a runtime error.
- What strict: true in tsconfig.json does.
- Why `as HTMLInputElement` is a "trust me" cast.