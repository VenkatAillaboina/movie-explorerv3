# Movie Explorer

Movie Explorer is a web application that allows users to search for movies and view detailed information about them. It's built with modern web technologies, providing a fast and responsive user experience.

## Features

* **Search for movies**: Users can search for movies by title.
* **View movie details**: See detailed information for a specific movie, including the plot, actors, ratings, and more.
* **Responsive design**: The application is designed to work well on various devices, including desktops, tablets, and mobile phones.
* **Not Found Page**: A custom 404 page to handle invalid URLs.

## Technologies Used

This project is built using the following technologies:

* **Next.js**: A React framework for building server-side rendered and static web applications.
* **React**: A JavaScript library for building user interfaces.
* **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
* **TanStack Query**: For fetching, caching, and managing server state in the application.
* **CSS Modules**: For locally scoped CSS.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine.

```bash
npm install npm@latest -g
```

### Installation

1. **Clone the repo**

   ```bash
   git clone https://github.com/your_username/movie-explorerv3.git
   ```

2. **Install NPM packages**

   ```bash
   npm install
   ```

3. **Get an API key**

   You will need to get an API key from [OMDb API](http://www.omdbapi.com/).

4. **Set up environment variables**

   Create a `.env.local` file in the root of your project and add your API key like this:

   ```env
   NEXT_PUBLIC_OMDB_API_KEY=your_api_key
   ```

5. **Run the development server**

   ```bash
   npm run dev
   ```

6. **Open the application**

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
movie-explorerv3/
├── public/
│   ├── 404.svg
│   ├── 500.png
│   └── NoResult.svg
├── src/
│   ├── app/
│   │   ├── movie/
│   │   │   └── [imdbID]/
│   │   │       └── page.tsx
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   └── providers.tsx
│   ├── components/
│   │   └── MoviesCard.tsx
│   └── styles/
│       ├── globals.css
│       ├── Home.module.css
│       ├── MovieDetails.module.css
│       ├── MoviesCard.module.css
│       └── NotFound.module.css
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```
