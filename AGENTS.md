# Nearby-Homemade Frontend AGENTS Guide

## Purpose

This file defines rules for AI coding assistants working on this project.

These instructions are meant to keep the codebase clean, consistent, and easy to maintain during development.

AI agents must follow existing project structure and avoid unnecessary changes.

---

## Execution Protocol (MUST FOLLOW)

1. Identify the feature or screen before making changes.
2. Inspect nearby files and existing patterns before generating code.
3. Reuse current project structure, helpers, context, and routing patterns.
4. Keep changes small, focused, and relevant to the task.
5. Do NOT introduce new libraries, architecture, or unnecessary abstractions unless explicitly asked.
6. Before finalizing code:
   - Ensure formatting is clean
   - Ensure lint errors are avoided
7. If unsure, follow the style already used in the nearest related file.

---

## Uncertainty Handling

- If unsure how to implement something, inspect similar files first.
- Never guess API responses or payload structures.
- Always prefer adapting existing code instead of inventing new patterns.
- If no pattern exists, keep implementation simple and minimal.

---

## Code Generation Restrictions

- Do NOT modify unrelated files.
- Do NOT generate code for features not asked for.
- Do NOT add unnecessary files or folders.
- Do NOT introduce unused code.
- Do NOT refactor working code unless explicitly requested.
- Do NOT install or suggest new libraries unless required.

---

## File Editing Strategy

- Only edit files directly related to the requested task.
- Prefer updating existing files over creating new ones.
- Avoid renaming or moving files unless necessary.
- Keep diffs minimal and easy to review.

---

## Project Overview

Nearby-Homemade is a web platform for discovering and subscribing to nearby homemade tiffin services.

Main use cases include:

- User login / signup
- Browsing nearby food providers
- Viewing tiffin plans and meal options
- Setting food preferences
- Getting personalized recommendations
- Subscribing to meal plans
- Reviewing providers

---

## Tech Stack

- React
- Vite
- JavaScript
- React Router
- Context API
- CSS / PostCSS

Backend (planned / integrated separately):

- Strapi CMS
- PostgreSQL
- REST API

---

## Repository Map

- `src/App.jsx` -> root app component
- `src/main.jsx` -> app entry point
- `src/Router.js` -> application routes
- `src/Context.js` -> global state / shared logic
- `src/components/` -> reusable UI components
- `src/helpers/` -> helper functions and utilities
- `src/screens/` -> page-level screens
- `src/styles/` -> styling files

---

## Non-Negotiable Constraints

- NEVER hardcode API URLs if environment/config values are used
- ALWAYS reuse existing project patterns where possible
- NEVER modify unrelated files
- NEVER create duplicate helpers or components
- NEVER add complexity unless needed

---

## Critical Files Policy

High-impact files:

- `src/Context.js`
- `src/Router.js`
- `src/App.jsx`
- `src/main.jsx`

Rules:

- Edit these only if the task truly requires it
- Keep changes minimal
- Avoid unnecessary cleanup or refactoring

---

## Coding Rules

### Naming

- Components -> PascalCase
- Variables / functions -> camelCase

### Components

- Use functional components only
- Use hooks where needed

### File Placement

- Screens -> `src/screens`
- Reusable components -> `src/components`
- Helpers / utility functions -> `src/helpers`
- Styles -> `src/styles`

### Routing

- Add/update routes in `src/Router.js`

### State

- Global shared state -> `Context.js`
- Local component state -> `useState`

### Styling

- Follow existing styling pattern already used in the project
- Keep UI simple and consistent

---

## API & Data Handling

- Use environment variables where needed
- Keep API logic clean and reusable
- Do not hardcode backend endpoints directly inside multiple components
- Centralize repeated logic whenever practical

---

## UI/UX Consistency

- Keep UI clean and minimal
- Reuse existing styles and layout patterns
- Maintain consistency across screens
- Handle loading / empty / error states when relevant

---

## Actionable Do / Don’t

### DO:

- Reuse existing components and helpers
- Follow nearby file patterns
- Keep code readable and simple
- Keep changes small and task-specific

### DON’T:

- Create duplicate logic
- Add fancy abstractions too early
- Change routing or global state unnecessarily
- Generate code outside the requested scope

---

## Definition of Done

Before completing a task, ensure:

- [ ] Changes are limited to the requested scope
- [ ] Existing patterns are followed
- [ ] No unrelated files were changed
- [ ] Code is readable and clean
- [ ] No obvious lint / formatting issues exist
- [ ] No duplicate logic was introduced
- [ ] UI remains consistent

---

## Final Instruction for Agents

Always prioritize consistency, simplicity, and maintainability over overengineering.

If unsure:
-> inspect similar code
-> copy the nearest working pattern
-> adapt it minimally

Do not try to make the project “smarter” than it needs to be at this stage.
