# HR Workflow Designer

A visual workflow builder for HR teams to design, validate, and simulate processes like onboarding, approvals, document review, and notifications.

## Overview

I built this project to make HR workflows easier to design without code. Instead of managing steps in scattered documents or rigid tools, users can create a process visually by dragging nodes onto a canvas, connecting them, and configuring each step from a side panel.

The goal was to keep the interface simple while making the system flexible enough to grow. That is why the project supports validation, simulation, import/export, and a schema-driven configuration model.

## Features

- Drag-and-drop workflow canvas
- Node palette for Start, Task, Approval, Automated, End, and Notification nodes
- Right-side configuration panel for editing selected nodes
- Schema-driven forms for node settings
- Workflow validation before execution
- Step-by-step workflow simulation
- Export and import as JSON
- Extensible node system with minimal core changes

## How It Works

The application is divided into three main areas:

### 1. Canvas

The center canvas is where the workflow is built. Users can drop nodes, connect them, reposition them, zoom, pan, and view the flow through a minimap.

### 2. Sidebar

The left sidebar acts as a node palette. It contains the available workflow steps, which can be dragged directly onto the canvas.

### 3. Configuration Panel

The right panel opens when a node is selected. It shows that node’s editable fields, such as title, assignee, due date, message, or automation parameters depending on the node type.

## Key Design Choice: Schema-Driven Forms

One of the main ideas behind this project was to avoid hardcoding a separate form for every node type.

Instead, each node has a schema that defines:

- its label and icon
- default configuration values
- the fields shown in the configuration panel
- validation rules

Because of this, the config panel can render forms dynamically. It also makes the system easier to extend. If I want to add a new node type, I only need to define the type, add its schema, and register it. The core editor does not need to change.

## Validation and Simulation

I added validation so the system can catch workflow mistakes before execution. For example:

- the workflow must have exactly one Start node
- it must have at least one End node
- Start cannot have incoming edges
- End cannot have outgoing edges
- all nodes must be reachable
- cycles are not allowed

There is also node-level validation for required fields inside the configuration panel.

After validation, the user can run a simulation. The workflow is executed step by step and displayed in a timeline view so the user can understand how the process would run from Start to End.

## Example Workflow

A simple example would be:

`Start -> Task -> End`

This could represent a basic HR process such as:

- Start the workflow
- Review employee documents
- Mark the process complete

The user can configure the task details, validate the flow, and simulate execution to confirm that the sequence works correctly.

## Tech Stack

- React
- TypeScript
- React Flow
- React Context + `useReducer`
- Vite
- Vanilla CSS

## Screenshots

### Workflow Canvas

![Workflow Canvas](pics/workflow.png)

### Configuration Panel

![Configuration Panel](pics/configuration.png)

### Simulation View

![Simulation View](pics/runningWorkflow.png)

## Run Locally

```bash
npm install
npm run dev
```

Then open:

`http://localhost:5173`

## Future Improvements

- Undo and redo support
- Better automated testing
- Accessibility improvements
- Auto-layout for larger workflows
- Real backend integration for automation steps

## Links

- Demo: https://hr-workflow-khaki.vercel.app/
- GitHub: https://github.com/codedbyshashi/HR-WORKFLOW
