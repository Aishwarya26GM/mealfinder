# MealFinder 🍲

A meal search app built with **Vue 3 (Composition API)**, **Vue Router**, **Vuex**, **Tailwind CSS** and **Axios**, powered by the free [TheMealDB](https://www.themealdb.com/api.php) API (uses the public test key `1` — no signup, no cost, no rate-limit key required).

Everything in this stack is free and open source:
- Vue 3 / Vite — MIT licensed
- Vue Router / Vuex — MIT licensed
- Tailwind CSS — MIT licensed
- TheMealDB test API (`www.themealdb.com/api/json/v1/1`) — free tier, no key needed

## Features

- 🏠 **Home page** — 10 random meals, reshuffled on every visit
- 🔎 **Search by name** — live search with the keyword synced to the URL
- 🔤 **Browse by letter** — A–Z chips, click any letter to see matching meals
- 🥕 **Browse by ingredient** — full ingredient list with instant client-side filtering
- 📄 **Recipe detail page** — image, category, area, tags, ingredients & measures, instructions, YouTube video link and original source link
- 📱 Fully responsive, Tailwind-styled UI with a shared layout & navbar
- 🗂️ Scalable folder structure (`views`, `components`, `store`, `router`, `filters`)

## Requirements

- [Node.js](https://nodejs.org/) 18+ and npm (both free)
- A code editor such as VS Code or Antigravity (any editor works — this is a plain Vite project)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Copy the env file (already includes the free public API base URL)
cp .env.example .env   # on Windows: copy .env.example .env

# 3. Run the dev server
npm run dev
```

Then open **http://localhost:3000** in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
mealfinder/
├── index.html
├── src/
│   ├── main.js               # app bootstrap
│   ├── App.vue                # root component (router-view only)
│   ├── style.css              # Tailwind directives + small custom styles
│   ├── axiosClient.js         # pre-configured axios instance
│   ├── filters/index.js       # truncateWords text helper
│   ├── router/index.js        # all routes, nested under DefaultLayout
│   ├── store/                 # Vuex: state.js, mutations.js, actions.js, getters.js, index.js
│   ├── components/
│   │   ├── DefaultLayout.vue  # shared page shell (navbar + container + footer)
│   │   ├── Navbar.vue
│   │   ├── Meals.vue          # grid + empty state
│   │   ├── MealItem.vue       # single meal card
│   │   └── YoutubeButton.vue  # reusable button with default slot text
│   └── views/
│       ├── Home.vue
│       ├── MealsByName.vue
│       ├── MealsByLetter.vue
│       ├── Ingredients.vue
│       ├── MealsByIngredient.vue
│       └── MealDetails.vue
```

## Notes

- No API key or account is required anywhere in this project — TheMealDB's `1` test key is free to use for development and personal projects.
- If you ever want to point this at your own MealDB Patreon key or a different API, just change `VITE_API_BASE_URL` in `.env` and restart `npm run dev`.
