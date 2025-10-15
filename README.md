# MoodTracker — Landing Page

This repository uses Vite + React. I added a simple landing page component and a small view toggle in `src/App.jsx` so you can open the landing page or the existing expense tracker app.

How to run locally

1. Install dependencies (from project root):

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

Open http://localhost:5173 in your browser (Vite default). Use the Home/Open App buttons at the top to switch between the landing page and the app UI.

Files added/changed

- `src/Landing.jsx` — new landing page React component
- `src/landing.css` — styles for the landing page
- `src/App.jsx` — updated to add a simple Home / Open App toggle
- `README.md` — run instructions

Next improvements

- Add a proper router and dedicated `/` and `/app` routes
- Replace inline styles on nav with a small component and unit tests
- Add images, meta tags, and analytics for production
