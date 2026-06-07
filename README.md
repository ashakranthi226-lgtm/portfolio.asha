# Alex Morgan - Premium Developer Portfolio

A stunning, responsive, and interactive portfolio website built with HTML, Vanilla CSS, and JavaScript. It features glassmorphism aesthetics, scroll-reveal animations, filterable project galleries, dynamic case study modals, a validation-backed contact form, and light/dark theme toggles.

## 🚀 Getting Started

You can launch and view the portfolio website in two ways:

### Method 1: Direct View (Simple & Instant)
Since this project consists of standard HTML, CSS, and JavaScript, you can run it directly:
1. Locate the [index.html](file:///c:/Users/asha2/OneDrive/Desktop/Antigravity/index.html) file in your file explorer.
2. Double-click it (or right-click and open it in Google Chrome, Microsoft Edge, Firefox, or Safari).

### Method 2: Local Development Server (Advanced)
If you want hot-reloading (the page updates automatically when you save changes) and have [Node.js](https://nodejs.org/) installed:
1. Open a terminal in this directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Click the local URL displayed in the terminal (e.g. `http://localhost:5173`) to view the site.

To compile assets for production deployment:
```bash
npm run build
```
This builds optimized files into the `dist/` directory.

---

## 🛠️ Customization Guide

You can easily adapt this portfolio to represent yourself:

1. **Personal Information & Copy**: Open [index.html](file:///c:/Users/asha2/OneDrive/Desktop/Antigravity/index.html) and search for the template texts (e.g. `Alex Morgan`, bio text, social links) and update them.
2. **Project Case Studies**: Open [script.js](file:///c:/Users/asha2/OneDrive/Desktop/Antigravity/script.js) and update the `projectsData` object. This controls the modal descriptions, tags, and features list dynamically when a card is clicked.
3. **Themes & Colors**: Open [style.css](file:///c:/Users/asha2/OneDrive/Desktop/Antigravity/style.css) and customize the CSS variables under `:root`, `[data-theme="dark"]`, and `[data-theme="light"]` (such as background colors, gradients, and typography sizes).
