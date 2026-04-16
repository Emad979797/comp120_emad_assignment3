# TaskFlow – Task Manager

A modern, responsive task manager web application built with pure HTML, CSS, and JavaScript as part of COMP120 Assignment 3.

---

## Overview

TaskFlow is a clean, dashboard-style task manager that runs entirely in the browser. Tasks are persisted in `localStorage` so they survive page refreshes — no backend or build step required.

---

## Features

| Feature | Details |
|---|---|
| ✅ Add tasks | Title (required), optional notes, priority, and due date |
| ✏️ Edit tasks | Update any field via a polished modal dialog |
| 🗑️ Delete tasks | Confirmation modal prevents accidental deletion |
| ☑️ Complete tasks | Checkbox toggle with visual strikethrough |
| 🎨 Priority levels | Low, Medium, High — colour-coded left border and badge |
| 📅 Due dates | Optional due date shown on each task card |
| 💾 Persistent storage | All tasks saved to `localStorage` automatically |
| 📱 Responsive design | Works on desktop, tablet, and mobile |

---

## Project Structure

```
comp120_emad_assignment3/
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive layout
├── script.js       # App logic and localStorage integration
└── README.md       # Project documentation
```

---

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/Emad979797/comp120_emad_assignment3.git
   ```
2. Open `index.html` in your browser — no setup needed.

---

## Author

**Emad** — COMP120 Assignment 3, Centennial College
