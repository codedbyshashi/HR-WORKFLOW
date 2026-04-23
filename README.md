# HR Workflow Designer

> A production-quality workflow builder for HR operations — built with React, TypeScript, and React Flow.

![HR Workflow Designer](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue) ![React Flow](https://img.shields.io/badge/React%20Flow-v12-purple) ![Vite](https://img.shields.io/badge/Vite-5.x-yellow)

## Problem

HR teams need to design repeatable processes (onboarding, leave approval, document verification) without writing code. Existing solutions are either too rigid (hardcoded flows) or too complex (BPMN editors). This module provides a visual workflow designer that balances power and simplicity.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Tech Stack

| Layer | Choice |
|-------|--------|
| Language | TypeScript (strict mode) |
| Framework | React 18 |
| Build Tool | Vite 5 |
| Canvas Engine | React Flow v12 (`@xyflow/react`) |
| State Management | React Context + `useReducer` |
| Styling | Vanilla CSS + CSS Custom Properties |

**No external state libraries.** No UI frameworks. No form libraries. Every non-choice is [justified below](#why-this-solution-avoids-overengineering).

## Architecture

4-layer architecture: **UI → Hooks → Registry → Services**

```
src/
├── components/           # UI layer — renders state, dispatches actions
│   ├── canvas/           # React Flow canvas, edges, empty state
│   ├── nodes/            # BaseNode (single component for all types)
│   ├── forms/            # FormRenderer + field-type components
│   ├── panels/           # Sidebar, ConfigPanel, SimulationPanel
│   ├── shared/           # FormField, StatusBadge, Spinner
│   └── layout/           # ActionBar, AppLayout
├── context/              # WorkflowContext + reducer + action creators
├── hooks/                # useValidation, useSimulation
├── registry/             # configSchemaRegistry, nodeRegistry
├── services/             # Mock API layer (automations, simulation)
├── types/                # Discriminated unions, schema types
└── utils/                # Graph algorithms, validation, serialization
```

**Why this layering?**

- **Components** render state. They don't compute, validate, or fetch.
- **Hooks** orchestrate. They don't render or call APIs directly.
- **Registry** maps types to behavior. It doesn't contain behavior.
- **Services** handle I/O. They don't know about React.

### Schema-Driven Forms

Forms are NOT individual React components per node type. They are rendered from **declarative field schemas** stored in `configSchemaRegistry`. A generic `FormRenderer` interprets schemas at runtime.

**Why?** At 5 node types, per-type form components are manageable. At 50, they're a maintenance nightmare. Schemas are data — they can be serialized, validated, versioned, and generated.

### Adding a New Node Type

Adding a new node type (e.g., "Notification") requires exactly **3 changes**:

1. Add type to discriminated union in `types/nodes.ts`
2. Add schema entry in `registry/configSchemaRegistry.ts`
3. Add registry entry in `registry/nodeRegistry.ts` (one line: `notification: BaseNode`)

**Zero changes** in: FormRenderer, ConfigPanel, WorkflowCanvas, Sidebar, useWorkflow, useValidation, useSimulation, or any routing/conditional logic.

### State Management

React Context + `useReducer`. Not Zustand, not Redux.

**Why?** This is a single-module workflow editor, not a multi-page app. Context+useReducer provides identical single-store guarantees with zero external dependencies. The hook API surface (`addNode`, `updateNodeConfig`, etc.) is designed as a stable contract — swapping to Zustand requires changing the provider, not the consumers.

## Features

### Node Types (6)

| Type | Icon | Purpose |
|------|------|---------|
| Start | ▶ | Workflow entry point. Title + metadata. |
| Task | 📋 | Assigned work item. Title, assignee, due date, custom fields. |
| Approval | ✅ | Requires sign-off. Approver role, auto-approve threshold. |
| Automated | ⚡ | API-driven action. Dynamic parameters based on selected action. |
| End | ⏹ | Workflow termination. End message, summary flag. |
| Notification | 🔔 | Channel-based alerts (email/slack/sms) with conditional visibility. |

### Workflow Canvas

- Drag nodes from sidebar palette
- Connect nodes with bezier edges
- Select/delete nodes and edges
- Snap-to-grid alignment
- Zoom, pan, fit-to-view
- MiniMap with type-colored nodes

### Validation System

**Graph-level:**
- Exactly one Start node
- At least one End node
- No incoming edges to Start
- No outgoing edges from End
- All nodes reachable from Start (BFS)
- No cycles (DFS with back-edge detection)

**Node-level:**
- Per-field validation from schema registry
- Inline error messages under form fields
- Error badges on canvas nodes with pulse animation

### Simulation Engine

- State machine: `idle → validating → serializing → executing → complete | error`
- BFS graph traversal generating execution steps
- Progressive step-by-step reveal in timeline UI
- Status indicators (success, warning, error)
- Error handling with try/catch and retry UI

### Export / Import

- Export workflow as JSON file
- Import from JSON file
- Full roundtrip preservation

## Key Design Decisions

| Decision | Alternative | Why This |
|----------|------------|----------|
| Schema-driven forms | Per-type form components | Scales to 50+ types without new files |
| Single BaseNode | Per-type canvas components | Visual variety from registry (icon/color), not component variants |
| Discriminated unions | String enums + type assertions | Exhaustive type checking, zero runtime type errors |
| BFS simulation | Real workflow engine | Proves end-to-end data flow; real engine swaps in at service layer |
| Vanilla CSS | Tailwind/CSS-in-JS | Zero build-time dependency, full control, CSS variables for theming |
| Context+useReducer | Zustand/Redux | Sufficient for single-module scope, documented migration path |

## Why This Solution Avoids Overengineering

| What I didn't add | Why |
|-------------------|-----|
| Redux / Zustand | Single `useReducer` provides identical guarantees. Hook API designed as a stable contract — implementation swappable without consumer changes. |
| Abstract factory / plugin loader | Registry maps are statically analyzable, TypeScript-checked, IDE-navigable. Plugin system would add complexity for team-internal tool. |
| Zod / Yup | Validators are 3-8 line functions returning `Record<string, string>`. Schema library adds dependency/weight to save ~20 lines. |
| React Hook Form / Formik | `FormRenderer` is ~40 lines. Form library would conflict with Context-driven state. |

**Principle:** Every abstraction must reduce complexity more than it introduces.

## Trade-offs

1. **No undo/redo**: Would implement via command pattern wrapping the reducer. ~2hr lift.
2. **No real-time collaboration**: Requires CRDT (Yjs/Automerge) — entirely different problem domain.
3. **Mock API**: Service contracts are defined; swap to `fetch()` without touching UI or hooks.
4. **Synchronous validation**: Async validation would need debounced execution and `Promise<Record<string, string>>` return.

## What's Complete

- [x] 6 node types with full configuration
- [x] Schema-driven dynamic form engine (FormRenderer)
- [x] Registry pattern (zero-change extensibility proof)
- [x] Graph validation (BFS reachability, cycle detection)
- [x] Node-level validation with inline errors
- [x] Mock API layer with service abstraction
- [x] Workflow simulation with progressive timeline
- [x] Visual feedback (selection, errors, simulation states)
- [x] Export/import JSON
- [x] Custom edges with selection styling and delete
- [x] Empty canvas state
- [x] TypeScript strict mode throughout

## What Would Improve With More Time

1. **Testing**: Unit tests for validation utils, integration tests for reducer, Playwright E2E for drag-drop
2. **Accessibility**: ARIA roles, keyboard navigation, screen reader announcements
3. **Performance profiling**: React DevTools at 100+ nodes, virtualization if needed
4. **Auto-layout**: Dagre/ELK for automatic node positioning
5. **Undo/redo**: Command pattern on reducer with history stack
6. **Theming**: Dark/light mode via CSS custom property swap

## License

MIT
