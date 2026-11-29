# CodeAlpha_FlashcardQuizApp

Flashcard Quiz App developed as Task 1 for the CodeAlpha Application Development Internship.

## Overview
This project is an interactive, responsive flashcard application created to help students and developers study core software engineering concepts. The application comes pre-loaded with 50 technical study cards and provides full functionality for users to navigate, review, create, edit, and delete flashcards. All user modifications are automatically saved to browser local storage.

The app is built with a mobile-first design and configured as a Progressive Web App (PWA), enabling it to run seamlessly on desktop browsers as well as install directly onto mobile devices.

## Features
- 50 pre-built technical study cards covering five domains:
  - Frontend Development (Semantic HTML, CSS Box Model, Flexbox vs Grid, DOM, Event Bubbling, Closures, Scoping, Event Loop, LocalStorage, Accessibility)
  - Backend & APIs (REST architecture, Sync vs Async, HTTP Status Codes, GET vs POST, JSON, CORS, JWT, SQL vs NoSQL, Rate Limiting, Indexing)
  - Mobile Development (Native vs Hybrid/PWA, Service Workers, Mobile Lifecycle, State Management, Responsive Design, Push Notifications, SQLite, Deep Linking, Capacitor)
  - Data Structures & Algorithms (Big-O Notation, Array Lookup, Stacks vs Queues, Hash Tables, Linked Lists, Binary Search Trees, Binary Search, Recursion, BFS vs DFS, Dynamic Programming)
  - Software Engineering & Git (Version Control, Pull vs Fetch, Merge Conflicts, CI/CD, Unit vs Integration Testing, DRY Principle, MVC Architecture, SOLID Principles, Technical Debt, Agile/Scrum)
- Interactive 3D flip card interaction to toggle between question and answer.
- Category filter dropdown to study specific subjects.
- Real-time deck progress bar with card counter and percentage indicator.
- Full CRUD capabilities: Add new cards, Edit existing cards, and Delete cards via a clean modal interface.
- Reset deck option to restore original defaults at any time.
- Persistent local storage using browser localStorage.
- Keyboard navigation support (Arrow keys to navigate, Spacebar to flip).
- Installable PWA with offline caching via service worker.

## Project Structure
```text
CodeAlpha_FlashcardQuizApp/
├── index.html        # App layout, card structure, and modal forms
├── style.css         # Responsive styling and 3D card animation
├── script.js         # Deck dataset, navigation logic, and CRUD operations
├── manifest.json     # PWA configuration for mobile installation
├── sw.js             # Service worker for offline asset caching
└── README.md         # Project documentation
```

## Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla ES6)
- Browser LocalStorage API
- Service Worker & Web App Manifest

## Getting Started

### Running Locally (Web)
1. Clone or download this repository:
   ```bash
   git clone https://github.com/your-username/CodeAlpha_FlashcardQuizApp.git
   ```
2. Navigate into the project folder:
   ```bash
   cd CodeAlpha_FlashcardQuizApp
   ```
3. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari). No dependencies, build steps, or local servers are required.

### Running on Mobile (PWA)
1. Host the project repository using GitHub Pages (Settings > Pages > Branch: main).
2. Open the published GitHub Pages URL on your mobile phone browser.
3. Tap the browser menu (Share on iOS Safari, or three dots on Android Chrome) and select "Add to Home Screen".
4. The application will install as a standalone mobile app with its own launch icon and offline capability.
