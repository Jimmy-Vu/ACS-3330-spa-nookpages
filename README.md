# NookPages

A Yellow Pages-inspired single-page React app for browsing Animal Crossing villagers using the Nookipedia API. Users can view villagers in a paginated grid, filter them by species, open a detail page, and favorite villagers.

## Features

- Fetches live villager data from the Nookipedia API
- Loading, error, and empty states for API requests
- Species category filter using a controlled `<select>` input
- Paginated villager grid
- Favorite toggling with global Zustand state
- Detail pages using React Router
- Tailwind CSS styling
- Framer Motion card animations
- React Query server state management

## Tech Stack

- React
- Vite
- TypeScript
- Zustand
- React Query
- React Router
- Tailwind CSS
- Framer Motion

## Run Locally

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and add your Nookipedia API key:

```bash
VITE_NOOKIPEDIA_API_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

Run checks:

```bash
npm run lint
npm run build
```

## State Management Choice

This app uses Zustand for global state management. Zustand is a good fit because the shared client state is small and focused. The app only needs to track favorite villager IDs and expose actions to add or remove them.

Redux Toolkit would also work, but it would add more structure and boilerplate than this app needs. It takes much more boilerplate and setup to get started. React Query handles server state from the API while Zustand handles the lightweight user state.

## API

The app uses the Nookipedia villager endpoint:

```text
https://api.nookipedia.com/villagers
```

The API key is read from `VITE_NOOKIPEDIA_API_KEY`.

## AI Reflection

Prompts used during development:

- "What items are available to us at this endpoint?"
- "How can I spin up a mock API while the main API is down?"
- "Why isn't this pulling in data from the API?"

AI helped with exploring the API response shape, setting up mock API data while the live API was unavailable, debugging the switch back to live data, checking the project against the assignment requirements, and making a few styling refinements.

One decision I made myself was the visual design direction for NookPages, including the Animal Crossing inspired colors and card layout. I wrote the bulk of the Tailwind styling myself, and I also decided how to set up pagination so the villager list stays easy to browse without loading too many cards at once.
