# Coffee Shop Admin Portal

A React-based single-page application for managing a coffee product catalog. Administrators can view store information, browse coffee products, add new products, edit prices, and delete products. The app uses React Router for client-side routing, Tailwind CSS for styling, and localStorage for data persistence.

## Features

- Landing page with store information card
- Product listing page with search and fixed sidebar
- Add new coffee product via modal form
- Edit product price on product detail page
- Delete products with custom confirmation modal
- Responsive design with Tailwind CSS
- Full CRUD operations (Create, Read, Update, Delete)
- Custom React hook for product state management
- Client-side routing with React Router
- Basic test example for the Home page

## Tech Stack

- React 19
- React Router DOM 7
- Tailwind CSS 4
- React Icons
- Vite
- Vitest + React Testing Library

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

## Folder Structure

src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Sidebar.jsx
│   ├── AdminModal.jsx
│   ├── Coffeecard.jsx
│   └── ConfirmModal.jsx
├── hooks/
│   └── Useproducts.jsx
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   └── Coffee.jsx
├── services/
│   └── Productservice.jsx
├── __tests__/
│   └── Home.test.jsx
├── App.jsx
├── main.jsx
└── index.css

## Conclusion
This code was written by Christian.
