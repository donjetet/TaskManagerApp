# TaskManager — Personal Task Management App

A production-ready React Native mobile app built with Expo SDK 54 and TypeScript for managing personal tasks.

---

## Features

### Core
- **Task List** — Browse all tasks with search, filter, and live stats
- **Add Task** — Create tasks with title and description via a modal form
- **Task Details** — View full task info with inline edit mode
- **Toggle Status** — Mark tasks as Completed or Pending
- **Delete Task** — Delete with confirmation dialog
- **Input Validation** — Required field checks, min/max length enforcement
- **Local Persistence** — Tasks saved to device via `AsyncStorage` (survives app restart)

### Bonus
- **Search** — Filter tasks by title and description in real time
- **Filter Chips** — Filter by All / Pending / Completed with live counts
- **Motivational Quote** — Random quote fetched from [dummyjson.com](https://dummyjson.com/quotes/random) on every app open, with a refresh button and pull-to-refresh
- **Navigation** — Stack-based navigation using Expo Router (list → detail → edit)
- **Empty States** — Contextual messages for no tasks, no search results, no filtered results

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React Native (Expo SDK 54) |
| Language | TypeScript (strict mode) |
| Navigation | Expo Router v6 (file-based) |
| State | React Context + `useState` / `useRef` |
| Persistence | `@react-native-async-storage/async-storage` |
| Icons | `@expo/vector-icons` (Ionicons) |
| Public API | [DummyJSON Quotes](https://dummyjson.com/quotes/random) |

---

## Project Structure

```
app/
  _layout.tsx          # Root Stack layout + TasksProvider + GestureHandlerRootView
  index.tsx            # Task list screen
  task/
    new.tsx            # Add new task (modal)
    [id].tsx           # Task detail + edit screen
  +not-found.tsx       # 404 fallback

components/
  TaskCard.tsx         # Task list item with toggle & delete
  EmptyState.tsx       # Empty list / no results states
  SearchBar.tsx        # Search input
  FilterBar.tsx        # Filter chips (All / Pending / Completed)
  QuoteCard.tsx        # Motivational quote from API
  ListHeader.tsx       # FlatList header (quote + filter + stats pills)
  TaskDetailView.tsx   # Read-only task info and metadata cards
  TaskEditForm.tsx     # Edit mode inputs (title + description)
  MetaRow.tsx          # Single icon + label + value row for metadata
  ui/
    Button.tsx         # Reusable button (primary, secondary, danger, ghost)
    Input.tsx          # Reusable labeled text input with validation
    Badge.tsx          # Status badge (Pending / Completed)

contexts/
  TasksContext.tsx     # Shared task state + all CRUD operations

hooks/
  useQuote.ts          # Quote fetch hook with loading/error/refresh states
  useNewTask.ts        # State and handlers for the new task screen
  useTaskDetail.ts     # State and handlers for the task detail/edit screen

services/
  storage.ts           # AsyncStorage read/write abstraction
  quotesApi.ts         # DummyJSON quotes API client with timeout + runtime validation

types/
  index.ts             # Task, TaskStatus, TaskFilter, Quote, TaskStats

constants/
  theme.ts             # Colors, spacing, typography, shadows, border radii

utils/
  date.ts              # formatDate, formatDateTime, timeAgo
  validation.ts        # validateTaskForm with typed error results
```

---

## Setup & Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Expo Go](https://expo.dev/go) app on your phone, **or** an Android/iOS simulator
- npm (comes with Node)

### Steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd TaskManagerApp

# 2. Install dependencies
npm install

# 3. Start the development server
npm start

# 4. Run on device
#    - Scan the QR code with Expo Go (Android/iOS)
#    - Or press `a` for Android emulator
#    - Or press `i` for iOS simulator (Mac only)
#    - Or press `w` for web browser
```

### Platform-specific commands

```bash
npm run android   # Android emulator / device
npm run ios       # iOS simulator (macOS only)
npm run web       # Web browser
```

---

## Architecture Decisions

### Context over per-screen state
All task state lives in `TasksContext`, mounted once at the root layout. This ensures the list and detail screens share the same in-memory state — no stale data when navigating back after edits.

### Screens render, hooks think
Each screen delegates all state and business logic to a dedicated hook (`useNewTask`, `useTaskDetail`). The screen file only renders JSX. This keeps screens thin and makes logic independently testable without mounting the screen.

### `useRef` for async closure safety
Mutation callbacks (`addTask`, `toggleTask`, `deleteTask`, `updateTask`) read the current task list via a `useRef` updated each render. This avoids stale closures in async callbacks without re-creating the callbacks on every state change.

### Optimistic updates with rollback
`persist()` in `TasksContext` updates UI state immediately before the AsyncStorage write completes. If the write fails, state is rolled back to the previous snapshot. Users see instant feedback with no risk of UI/storage divergence.

### `memo` + stable callbacks on list items
`TaskCard` and `ListHeader` are wrapped in `React.memo`. Their callbacks are stabilised with `useCallback` in the parent. This prevents unnecessary re-renders of unchanged list items when only one task changes.

### SearchBar outside FlatList
The search input lives in the stable React tree above the `FlatList`, not inside `ListHeaderComponent`. This prevents the input from losing focus on every keystroke — a known issue when `ListHeaderComponent` receives a new function reference and React unmounts/remounts the header.

### Expo Router file-based routing
Screens are co-located with their route in the `app/` directory. The `task/new` screen is presented as a modal, keeping the navigation stack clean.

---

## What Was Implemented

| Requirement | Status |
|---|---|
| Task list screen | ✅ |
| Add new task | ✅ |
| Mark task completed / pending | ✅ |
| Delete task | ✅ |
| Task details view | ✅ |
| Input validation | ✅ |
| Clean UI | ✅ |
| Public API integration | ✅ (DummyJSON Quotes) |
| Search tasks by title and description | ✅ |
| Filter by status | ✅ |
| Local storage | ✅ |
| Navigation | ✅ |
