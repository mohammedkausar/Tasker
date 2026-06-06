# Tasker

A simple Todo app built to learn and understand core React concepts hands-on.

## Why this project?

This project was not built to be a production app. It was built to understand how React actually works — state, props, component communication, context, and side effects — by applying each concept in a real, working app rather than just reading about them.

Concepts practised through this project:

- `useState` — managing primitive values, objects, and arrays
- Immutable state updates — using spread and filter instead of mutating state directly
- Lifting state up — sharing state between components through props and callbacks
- Conditional rendering — showing and hiding UI based on state
- `useEffect` — running side effects, auto-dismissing toast notifications
- `useContext` — sharing toast state across components without prop drilling
- Framer Motion — animating list items on enter, exit, and layout shift

---

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion

---

## Features

- Add a task
- Edit a task inline
- Remove a task
- Animated row enter, exit, and layout transitions via Framer Motion
- Toast notifications on add, edit, and remove — auto dismisses after 3 seconds

---

## Run locally

**Prerequisites:** Node.js installed on your machine.

```bash
# Clone the repo
git clone https://github.com/your-username/Tasker.git

# Move into the project folder
cd Tasker

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173` in your browser.
