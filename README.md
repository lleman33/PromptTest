# Work Order Manager

A single-page React application for viewing and managing equipment work orders. Users select equipment from a dropdown, see progress on the active work order, browse a color-coded work order table, and interact with work orders through an icon action bar that drives a context-sensitive view panel.

## Tech Stack

- **React 18** with Vite
- **Material UI (MUI) 5** for components and icons
- **Mock data** (no backend)

## Features

- **Equipment Dropdown** — Filter work orders by equipment
- **Progress Bar** — Shows units made vs. units needed for the active work order
- **Icon Action Bar** — 10 actions: View, Add, Edit, Delete, Ready, Cancel, Refresh, Clone, View Jobs, View BOM
- **Work Order Table** — Color-coded statuses (Complete, Running, New, Suspended, Ready) with row selection
- **Context-Sensitive View Panel** — Content changes based on the selected action and work order

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    EquipmentDropdown.jsx   # Equipment selector
    ProgressBar.jsx         # Active work order progress
    IconActionBar.jsx       # 10-action toolbar
    WorkOrderTable.jsx      # Color-coded work order table
    ViewPanel.jsx           # Context-sensitive detail/form panel
  data/
    equipment.js            # Mock equipment list
    workOrders.js           # Mock work order records
    statuses.js             # Status enum and color mapping
  App.jsx                   # Main application layout
  main.jsx                  # Entry point
```
