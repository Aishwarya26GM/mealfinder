# MealFinder

MealFinder is a responsive web application built with Vue.js that allows users to discover recipes using TheMealDB API. Users can search meals by name, browse recipes alphabetically, explore ingredients, and view complete cooking instructions with ingredient lists and video tutorials.

## Features

- Search meals by name
- Browse meals by first letter (A–Z)
- Explore recipes by ingredient
- View complete recipe details
- Watch recipe tutorials via YouTube
- Responsive design for desktop and mobile
- Fast client-side routing with Vue Router
- State management using Vuex

## Tech Stack

- Vue 3
- Vue Router
- Vuex
- Vite
- Tailwind CSS
- Axios
- TheMealDB API

## Installation

Clone the repository:

```bash
git clone https://github.com/Aishwarya26GM/mealfinder.git
```

Navigate to the project directory:

```bash
cd mealfinder
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

## Build

To create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
mealfinder/
│
├── public/
├── src/
│   ├── components/
│   ├── views/
│   ├── router/
│   ├── store/
│   ├── filters/
│   ├── App.vue
│   └── main.js
│
├── index.html
├── package.json
└── vite.config.js
```

## API

This project uses the public **TheMealDB API** to fetch recipe information.

Documentation:
https://www.themealdb.com/api.php

## Future Improvements

- Favorite meals
- Dark mode
- Pagination
- Advanced filtering
- Meal categories

## Author

**Aishwarya Girish**

GitHub: https://github.com/Aishwarya26GM
