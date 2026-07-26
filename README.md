# MealFinder

MealFinder is a recipe discovery web application built using Vue 3 and Vite. The application integrates with the TheMealDB REST API to allow users to search meals, browse recipes by first letter or ingredient, and view detailed recipe information. The project demonstrates modern Vue.js development practices including centralized state management, client-side routing, reusable components, and responsive UI design.

## Features

- Search meals by name
- Browse meals alphabetically (A–Z)
- Browse meals by ingredient
- View complete recipe details
- Display ingredients and measurements
- YouTube recipe tutorial links
- Responsive user interface
- Shared application layout with navigation
- URL-driven navigation and state persistence

## Tech Stack

### Frontend
- Vue.js 3 (Composition API)
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3
- Tailwind CSS

### Routing
- Vue Router

### State Management
- Vuex

### HTTP Client
- Axios

### API
- TheMealDB REST API

## Project Architecture

```
src/
├── components/
│   ├── DefaultLayout.vue
│   ├── Navbar.vue
│   ├── Meals.vue
│   ├── MealItem.vue
│   └── YoutubeButton.vue
│
├── views/
│   ├── Home.vue
│   ├── MealsByName.vue
│   ├── MealsByLetter.vue
│   ├── Ingredients.vue
│   ├── MealsByIngredient.vue
│   └── MealDetails.vue
│
├── router/
├── store/
├── filters/
├── axiosClient.js
├── App.vue
└── main.js
```

## Installation

Clone the repository

```bash
git clone https://github.com/Aishwarya26GM/mealfinder.git
```

Navigate to the project

```bash
cd mealfinder
```

Install dependencies

```bash
npm install
```

Create the environment file

```bash
cp .env.example .env
```

Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

## Build

Build the project for production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

## Key Concepts Implemented

- Vue 3 Composition API
- Component-based architecture
- Vue Router with nested routes
- Centralized state management using Vuex
- REST API integration using Axios
- Reusable UI components
- Environment-based configuration
- Responsive design with Tailwind CSS

## Future Enhancements

- User authentication
- Favorite meals
- Meal categories and filters
- Pagination
- Loading and error handling improvements
- Migration from Vuex to Pinia
- Unit and end-to-end testing

## Author

**Aishwarya Girish**
