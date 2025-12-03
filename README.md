# Swiggy Clone

This is a React application that mimics the functionality of the Swiggy food delivery platform. It allows users to browse restaurants, view details, and place orders.

## Features

- Browse a list of restaurants
- View detailed information about each restaurant
- Responsive design for mobile and desktop
- Custom hooks for data fetching

## Project Structure

```
swiggy-clone
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── index.jsx          # Entry point of the React application
│   ├── App.jsx            # Main App component
│   ├── components          # Reusable components
│   │   ├── Header.jsx     # Header component
│   │   ├── Footer.jsx     # Footer component
│   │   └── RestaurantCard.jsx # Component to display restaurant info
│   ├── pages              # Page components
│   │   ├── Home.jsx       # Home page component
│   │   └── Restaurant.jsx  # Restaurant detail page component
│   ├── services           # API service functions
│   │   └── api.js        # Functions for fetching data
│   ├── hooks              # Custom hooks
│   │   └── useFetch.js    # Hook for data fetching
│   ├── styles             # CSS styles
│   │   └── main.css       # Main stylesheet
│   └── utils              # Utility functions
│       └── helpers.js     # Helper functions
├── package.json           # Project metadata and dependencies
├── .gitignore             # Files to ignore in Git
└── README.md              # Project documentation
```

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd swiggy-clone
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.