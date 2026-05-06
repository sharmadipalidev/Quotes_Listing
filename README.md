# Random Quote Generator

A simple React application that fetches and displays random quotes from a free API. Built with Vite for fast development and modern React features.

## Features

- Fetches quotes from a public API
- Displays random inspirational quotes with author attribution
- Simple, clean interface
- "Next Quote" button to load new quotes
- Responsive design

## Technologies Used

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and formatting
- **FreeAPI** - Public quotes API (https://api.freeapi.app)

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd quotes-listing
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

- The app loads a random quote on startup
- Click the "Next Quote" button to fetch and display a new quote
- Quotes are fetched from the FreeAPI quotes endpoint

## API

This app uses the [FreeAPI Quotes API](https://api.freeapi.app/api/v1/public/quotes) which provides a collection of inspirational quotes.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
quotes-listing/
├── public/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is for educational purposes.
