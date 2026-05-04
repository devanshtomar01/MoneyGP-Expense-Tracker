# MoneyGP 🏁

> **"SMART MONEY LOG — TRACK EVERY MOVE"**

A minimal, dark-themed expense tracker built to manage personal finances with clarity and simplicity. I developed this as a **Semester Mini-Project** to practice DOM manipulation, state management, and modern UI/UX design principles with a focus on clean, aesthetic interfaces.

![Dashboard Preview](./assets/dashboard-preview.png)
*(A screenshot of the application running with sample data)*

## About The Project

Key focus areas during development:
1.  **Logic:** Handling the math for income vs. expenses accurately in real-time.
2.  **Persistence:** Using `localStorage` so users don't lose data on refresh.
3.  **Visuals:** Designing a minimal, dark-themed interface with neutral color palettes and subtle accents—moving away from bright gradients in favor of clean, modern aesthetics.
4.  **Features:** Category management, monthly reporting, and responsive table interactions.

## Features

- **Dark Minimal UI:** Clean, distraction-free interface with neutral tones and muted accents using Google Fonts (**Sora** & **Space Grotesk**).
- **Summary Dashboard:** Real-time display of Net Balance, Total Income, and Total Expense.
- **Dynamic Visualization:** Interactive Doughnut chart (via **Chart.js**) showing income vs. expense breakdown.
- **Category Management:** Select from pre-defined categories or create new ones on-the-fly via a simple prompt.
- **Transaction Tracking:** Add, delete, and view entries with timestamps and category tags.
- **Monthly PDF Reports:** Export monthly expense summaries as professional PDF documents with transaction details.
- **Persistent Storage:** Data is saved to the browser, surviving page reloads and browser sessions.
- **Responsive Design:** Optimized for desktop and mobile devices with adaptive layouts.

## Tech Stack & Design

* **HTML5** (Semantic structure)
* **CSS3** (Flexbox, CSS Variables, Minimal gradients, Dark theme)
* **JavaScript** (ES6+ for logic, state management, and PDF generation)
* **Libraries:** 
  - [Chart.js](https://www.chartjs.org/) (Interactive charts)
  - [jsPDF](https://github.com/parallax/jsPDF) (PDF generation)
  - [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) (Table formatting in PDFs)
* **Fonts:** [Google Fonts](https://fonts.google.com/) (Sora for headers, Space Grotesk for body text)

## Project Structure

```
moneygp-expense-tracker/
│
├── index.html          # Main application structure
├── style/
│   └── style.css       # Custom styling (Dark theme, minimal design, responsive)
├── scripts/
│   └── script.js       # App logic, category management, PDF export, Chart.js config
├── assets/
│   ├── piggy-bank.png  # Favicon
│   └── dashboard-preview.png
└── README.md
```

## How to Run

1. Clone the repository.
2. Open the project folder.
3. Double-click index.html.

Note: Ensure you have an internet connection so the Chart.js library and Google Fonts can load.

Alternatively, you can view the live project here:  https://devanshtomar01.github.io/MoneyGP-Expense-Tracker/

## What I Learned

This project pushed me beyond basic tutorials. I explored:
- **UI/UX Design:** Building a minimal, dark-themed interface that prioritizes clarity over decoration.
- **PDF Generation:** Integrating jsPDF libraries to create formatted monthly reports with tables and summaries.
- **Dynamic DOM Manipulation:** Managing category creation, transaction rendering, and sticky UI elements.
- **State Management:** Keeping localStorage, category lists, and charts synchronized as data changes.
- **Color Theory:** Using neutral palettes and subtle accents to create a professional, non-fatiguing dark mode.

## Future Improvements

- [x] Add category selection and creation
- [x] Export monthly reports as PDF
- [ ] Multi-currency support
- [ ] Cloud synchronization for data backup

## Author

Devansh Tomar B.Tech Computer Science Engineering
