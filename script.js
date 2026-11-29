const defaultDeck = [
    {
        category: "Frontend Development",
        question: "What is semantic HTML and why is it important?",
        answer: "Semantic HTML uses tags that convey the meaning of the content (e.g. <header>, <nav>, <article>, <main>) rather than just presentation (<div>, <span>). It improves accessibility, SEO, and maintainability."
    },
    {
        category: "Frontend Development",
        question: "What is the CSS Box Model?",
        answer: "Every HTML element is modeled as a rectangular box consisting of four parts: content, padding (space inside the border), border, and margin (space outside the border)."
    },
    {
        category: "Frontend Development",
        question: "What is the difference between flexbox and CSS Grid?",
        answer: "Flexbox is primarily designed for one-dimensional layouts (a row or a column), while CSS Grid is designed for two-dimensional layouts (rows and columns simultaneously)."
    },
    {
        category: "Frontend Development",
        question: "What is the Document Object Model (DOM)?",
        answer: "A programming interface that represents an HTML document as a hierarchical tree of objects, allowing scripts to dynamically manipulate document structure, style, and content."
    },
    {
        category: "Frontend Development",
        question: "What is event bubbling in JavaScript?",
        answer: "A mechanism where an event triggered on a nested child element propagates upwards through its parent ancestors in the DOM tree unless event.stopPropagation() is called."
    },
    {
        category: "Frontend Development",
        question: "What is a closure in JavaScript?",
        answer: "A closure is a function that retains access to its outer lexical environment variables even after the outer function has finished executing and returned."
    },
    {
        category: "Frontend Development",
        question: "What is the difference between 'let', 'const', and 'var'?",
        answer: "'var' is function-scoped and hoisted. 'let' and 'const' are block-scoped and temporal-dead-zone safe; 'let' allows reassignment, while 'const' prevents reassignment."
    },
    {
        category: "Frontend Development",
        question: "What is the JavaScript Event Loop?",
        answer: "A runtime mechanism that coordinates asynchronous execution by monitoring the Call Stack and moving queued callbacks from the Microtask and Task queues onto the stack once it is empty."
    },
    {
        category: "Frontend Development",
        question: "What is LocalStorage and how does it differ from SessionStorage?",
        answer: "LocalStorage persists data indefinitely with no expiration across browser sessions (around 5MB per origin). SessionStorage persists data only for the duration of the current tab session."
    },
    {
        category: "Frontend Development",
        question: "What is Web Accessibility (a11y) and ARIA?",
        answer: "Accessibility ensures digital products can be used by people with disabilities. ARIA (Accessible Rich Internet Applications) attributes provide additional semantic information for assistive technologies like screen readers."
    },

    {
        category: "Backend & APIs",
        question: "What is a RESTful API?",
        answer: "An architectural style for network APIs that relies on stateless communication, resource identification via URIs, and standard HTTP methods (GET, POST, PUT, DELETE, PATCH)."
    },
    {
        category: "Backend & APIs",
        question: "What is the difference between synchronous and asynchronous operations?",
        answer: "Synchronous operations execute sequentially and block the execution thread until finished. Asynchronous operations run concurrently in the background and notify the thread upon completion via promises or callbacks."
    },
    {
        category: "Backend & APIs",
        question: "What does an HTTP Status Code 404 signify compared to 500?",
        answer: "404 is a client-side error indicating the requested URL was Not Found on the server. 500 is an Internal Server Error indicating the server encountered an unexpected failure."
    },
    {
        category: "Backend & APIs",
        question: "What is the difference between HTTP GET and POST requests?",
        answer: "GET requests retrieve data from a server and should be idempotent and safe without modifying state. POST requests send data to the server to create or process resources, altering server state."
    },
    {
        category: "Backend & APIs",
        question: "What is JSON and why is it universally used?",
        answer: "JavaScript Object Notation is a lightweight, language-agnostic text format for structured data exchange, supported natively by almost all modern programming languages."
    },
    {
        category: "Backend & APIs",
        question: "What is CORS (Cross-Origin Resource Sharing)?",
        answer: "A browser security mechanism that uses HTTP headers to restrict or allow a web application running at one origin from making requests to resources on a different origin."
    },
    {
        category: "Backend & APIs",
        question: "What is JWT (JSON Web Token)?",
        answer: "A compact, URL-safe token standard consisting of Header, Payload, and Signature, used securely to transmit authenticated user claims between client and server."
    },
    {
        category: "Backend & APIs",
        question: "What is the difference between SQL and NoSQL databases?",
        answer: "SQL databases are relational, structured with rigid schemas, and use SQL for querying (e.g., PostgreSQL, MySQL). NoSQL databases are non-relational, schema-flexible, and store documents, key-values, or graphs (e.g., MongoDB, Redis)."
    },
    {
        category: "Backend & APIs",
        question: "What is API Rate Limiting?",
        answer: "A server-side defense mechanism that limits how many API requests a client can make within a specified time window to prevent abuse and denial-of-service."
    },
    {
        category: "Backend & APIs",
        question: "What is database indexing and how does it work?",
        answer: "A data structure (often a B-Tree) created on table columns that speeds up data retrieval at the expense of additional storage and slightly slower write operations."
    },

    {
        category: "Mobile Development",
        question: "What is the core difference between Native and Hybrid/Cross-Platform Mobile Apps?",
        answer: "Native apps are built specifically for an OS (Kotlin/Java for Android, Swift for iOS) with direct hardware access. Hybrid apps (Flutter, React Native, PWAs) use a single codebase that runs across multiple operating systems."
    },
    {
        category: "Mobile Development",
        question: "What is a Progressive Web App (PWA)?",
        answer: "A web application built with web technologies (HTML, CSS, JS) that uses a Web App Manifest and Service Workers to provide an installable, full-screen, offline-capable mobile experience."
    },
    {
        category: "Mobile Development",
        question: "What is a Service Worker in modern web and mobile apps?",
        answer: "A client-side script running in the background independent of the web page, capable of intercepting network requests, caching assets for offline use, and handling push notifications."
    },
    {
        category: "Mobile Development",
        question: "What is Mobile App Lifecycle?",
        answer: "The sequence of states an app moves through from launch to termination (such as Initialized, Foreground/Active, Paused, Background, and Destroyed)."
    },
    {
        category: "Mobile Development",
        question: "What is State Management in mobile apps?",
        answer: "The systematic handling and synchronization of application data across multiple UI screens and components, ensuring consistent state across orientation changes and user interactions."
    },
    {
        category: "Mobile Development",
        question: "What is Responsive Design in mobile applications?",
        answer: "Designing layouts with fluid units (percentages, flexbox, grid, rem) and CSS media queries so UI components dynamically adapt across varying mobile phone and tablet screen resolutions."
    },
    {
        category: "Mobile Development",
        question: "What is Push Notification architecture?",
        answer: "A system where an app backend delivers notifications to a device cloud messaging service (like Firebase Cloud Messaging or APNs), which then routes the alert to the target mobile device."
    },
    {
        category: "Mobile Development",
        question: "What is SQLite and why is it popular in mobile development?",
        answer: "A lightweight, self-contained, serverless relational database engine stored as a single file on the device, ideal for local persistent data storage on mobile devices."
    },
    {
        category: "Mobile Development",
        question: "What is Deep Linking in mobile applications?",
        answer: "A mechanism that uses custom URI schemes or universal web links to direct a user straight into a specific in-app screen rather than simply launching the app's home screen."
    },
    {
        category: "Mobile Development",
        question: "What is Capacitor / Cordova?",
        answer: "An open-source runtime that wraps web applications in a native mobile container (WebView), exposing native device APIs (camera, geolocation, storage) to JavaScript."
    },

    {
        category: "Data Structures & Algorithms",
        question: "What is Big-O notation?",
        answer: "A mathematical notation used in computer science to describe the upper bound of time or space complexity of an algorithm as the input size (n) scales toward infinity."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is the time complexity of looking up an element in an Array by index?",
        answer: "O(1) constant time, because arrays store elements in contiguous memory addresses accessible through a simple index calculation."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is the difference between a Stack and a Queue?",
        answer: "A Stack follows Last-In, First-Out (LIFO) order with push/pop operations. A Queue follows First-In, First-Out (FIFO) order with enqueue/dequeue operations."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is a Hash Map / Hash Table and how does it achieve O(1) average lookup?",
        answer: "It maps keys to bucket indices using a hash function. In the average case, it performs insertions, deletions, and searches in O(1) time, though collisions can degrade it to O(n)."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is a Linked List and when is it preferred over an Array?",
        answer: "A sequence of nodes where each node contains data and a pointer to the next node. It allows O(1) insertions and deletions at known positions without reallocating contiguous memory."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is a Binary Search Tree (BST)?",
        answer: "A binary tree where the left child of any node contains values strictly smaller than the node, and the right child contains values strictly greater, allowing average O(log n) searches."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is the difference between Linear Search and Binary Search?",
        answer: "Linear Search inspects every element sequentially with O(n) complexity. Binary Search requires a sorted array and repeatedly halves the search space with O(log n) complexity."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is Recursion and what happens if a base case is missing?",
        answer: "Recursion is when a function calls itself to solve smaller subproblems. Without a terminating base case, it causes infinite recursion leading to a Call Stack Overflow error."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is Breadth-First Search (BFS) vs Depth-First Search (DFS)?",
        answer: "BFS explores tree or graph neighbors layer by layer using a Queue. DFS explores as deep as possible along each branch before backtracking using a Stack or recursion."
    },
    {
        category: "Data Structures & Algorithms",
        question: "What is Dynamic Programming?",
        answer: "An algorithmic optimization technique that solves complex problems by breaking them into overlapping subproblems, storing previously computed results (memoization/tabulation) to avoid duplicate work."
    },

    {
        category: "Software Engineering & Git",
        question: "What is Git version control?",
        answer: "A distributed version control system that tracks file changes over time, facilitates concurrent team collaboration, and supports non-linear development through branching."
    },
    {
        category: "Software Engineering & Git",
        question: "What is the difference between 'git pull' and 'git fetch'?",
        answer: "'git fetch' downloads commits and refs from the remote repository without altering your local working directory. 'git pull' performs a fetch followed by an automatic merge into your current branch."
    },
    {
        category: "Software Engineering & Git",
        question: "What is a Git Merge Conflict and how is it resolved?",
        answer: "A conflict occurs when two branches modify the same line in a file differently. Git marks the conflict sections (<<<<<<<, =======, >>>>>>>), requiring the developer to choose the correct code manually and commit."
    },
    {
        category: "Software Engineering & Git",
        question: "What is CI/CD (Continuous Integration and Continuous Deployment)?",
        answer: "An automated software practice where code changes are regularly integrated, tested against automated test suites, and automatically deployed to staging or production environments."
    },
    {
        category: "Software Engineering & Git",
        question: "What is Unit Testing vs Integration Testing?",
        answer: "Unit testing tests individual functions or isolated components in isolation. Integration testing verifies that multiple modules or services communicate and operate correctly together."
    },
    {
        category: "Software Engineering & Git",
        question: "What is the DRY Principle?",
        answer: "Don't Repeat Yourself: a fundamental software design principle aimed at reducing duplication of information and logic by replacing it with reusable functions and abstractions."
    },
    {
        category: "Software Engineering & Git",
        question: "What is MVC Architecture?",
        answer: "Model-View-Controller separates concerns: Model manages business logic and state, View renders the user interface, and Controller processes user input and updates the Model and View."
    },
    {
        category: "Software Engineering & Git",
        question: "What are SOLID principles?",
        answer: "Five design principles for maintainable OOP code: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion."
    },
    {
        category: "Software Engineering & Git",
        question: "What is Technical Debt?",
        answer: "The implied future cost of additional rework caused by choosing an easy or expedient solution now instead of using a better, well-architected approach that would take longer."
    },
    {
        category: "Software Engineering & Git",
        question: "What is Agile / Scrum development?",
        answer: "An iterative software development methodology where cross-functional teams deliver functional software increments through short time-boxed cycles called sprints (typically 2-4 weeks)."
    }
];

let allCards = [];
let filteredCards = [];
let currentCardIndex = 0;
let isFlipped = false;
let editingId = null;
let currentFilter = "all";

const STORAGE_KEY = "codealpha_task1_flashcards_v3";

const cardInner = document.getElementById("card-inner");
const questionText = document.getElementById("question-text");
const answerText = document.getElementById("answer-text");
const cardCounter = document.getElementById("card-counter");
const cardCategoryTag = document.getElementById("card-category-tag");
const progressBarFill = document.getElementById("progress-bar-fill");
const progressPercent = document.getElementById("progress-percent");
const deckStatus = document.getElementById("deck-status");
const categoryFilter = document.getElementById("category-filter");
const flipBtn = document.getElementById("flip-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const editCardBtn = document.getElementById("edit-card-btn");
const deleteCardBtn = document.getElementById("delete-card-btn");
const addCardBtn = document.getElementById("add-card-btn");
const resetDeckBtn = document.getElementById("reset-deck-btn");

const modalBackdrop = document.getElementById("modal-backdrop");
const modalHeading = document.getElementById("modal-heading");
const cardEditForm = document.getElementById("card-edit-form");
const formCategory = document.getElementById("form-category");
const formQuestion = document.getElementById("form-question");
const formAnswer = document.getElementById("form-answer");
const modalCloseBtn = document.getElementById("modal-close-btn");

function loadDeck() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            allCards = JSON.parse(saved);
        } catch (e) {
            allCards = [...defaultDeck];
        }
    } else {
        allCards = [...defaultDeck];
        saveDeck();
    }
}

function saveDeck() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allCards));
}

function applyFilter() {
    if (currentFilter === "all") {
        filteredCards = [...allCards];
    } else {
        filteredCards = allCards.filter(c => c.category === currentFilter);
    }
    if (currentCardIndex >= filteredCards.length) {
        currentCardIndex = 0;
    }
}

function render() {
    applyFilter();

    if (filteredCards.length === 0) {
        questionText.textContent = "No cards found in this category.";
        answerText.textContent = "Click 'Add Card' or select another category.";
        cardCounter.textContent = "0 of 0";
        cardCategoryTag.textContent = "Empty";
        progressBarFill.style.width = "0%";
        progressPercent.textContent = "0%";
        deckStatus.textContent = "No cards";
        flipBtn.disabled = true;
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        editCardBtn.disabled = true;
        deleteCardBtn.disabled = true;
        resetFlipState();
        return;
    }

    if (currentCardIndex < 0) currentCardIndex = 0;
    if (currentCardIndex >= filteredCards.length) currentCardIndex = filteredCards.length - 1;

    const card = filteredCards[currentCardIndex];
    questionText.textContent = card.question;
    answerText.textContent = card.answer;
    cardCategoryTag.textContent = card.category;
    cardCounter.textContent = `Card ${currentCardIndex + 1} of ${filteredCards.length}`;

    const pct = Math.round(((currentCardIndex + 1) / filteredCards.length) * 100);
    progressBarFill.style.width = `${pct}%`;
    progressPercent.textContent = `${pct}%`;
    deckStatus.textContent = `Card ${currentCardIndex + 1} of ${filteredCards.length}`;

    resetFlipState();

    flipBtn.disabled = false;
    editCardBtn.disabled = false;
    deleteCardBtn.disabled = false;
    prevBtn.disabled = currentCardIndex === 0;
    nextBtn.disabled = currentCardIndex === filteredCards.length - 1;
}

function resetFlipState() {
    isFlipped = false;
    cardInner.classList.remove("is-flipped");
    flipBtn.textContent = "Show Answer";
}

function toggleCardFlip() {
    if (filteredCards.length === 0) return;
    isFlipped = !isFlipped;
    if (isFlipped) {
        cardInner.classList.add("is-flipped");
        flipBtn.textContent = "Show Question";
    } else {
        cardInner.classList.remove("is-flipped");
        flipBtn.textContent = "Show Answer";
    }
}

function openModal(editMode = false) {
    if (editMode && filteredCards.length > 0) {
        const card = filteredCards[currentCardIndex];
        editingId = allCards.indexOf(card);
        modalHeading.textContent = "Edit Flashcard";
        formCategory.value = card.category;
        formQuestion.value = card.question;
        formAnswer.value = card.answer;
    } else {
        editingId = null;
        modalHeading.textContent = "Add Flashcard";
        formCategory.value = currentFilter === "all" ? "Frontend Development" : currentFilter;
        formQuestion.value = "";
        formAnswer.value = "";
    }
    modalBackdrop.classList.add("active");
    formQuestion.focus();
}

function closeModal() {
    modalBackdrop.classList.remove("active");
    cardEditForm.reset();
    editingId = null;
}

cardEditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cat = formCategory.value;
    const q = formQuestion.value.trim();
    const a = formAnswer.value.trim();

    if (!q || !a) return;

    if (editingId !== null && editingId >= 0 && editingId < allCards.length) {
        allCards[editingId] = { category: cat, question: q, answer: a };
    } else {
        allCards.push({ category: cat, question: q, answer: a });
        currentFilter = "all";
        categoryFilter.value = "all";
        currentCardIndex = allCards.length - 1;
    }

    saveDeck();
    render();
    closeModal();
});

cardInner.addEventListener("click", toggleCardFlip);
flipBtn.addEventListener("click", toggleCardFlip);

prevBtn.addEventListener("click", () => {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        render();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentCardIndex < filteredCards.length - 1) {
        currentCardIndex++;
        render();
    }
});

categoryFilter.addEventListener("change", (e) => {
    currentFilter = e.target.value;
    currentCardIndex = 0;
    render();
});

addCardBtn.addEventListener("click", () => openModal(false));
editCardBtn.addEventListener("click", () => openModal(true));
modalCloseBtn.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
});

deleteCardBtn.addEventListener("click", () => {
    if (filteredCards.length === 0) return;
    if (confirm("Delete this card from the deck?")) {
        const card = filteredCards[currentCardIndex];
        const masterIndex = allCards.indexOf(card);
        if (masterIndex !== -1) {
            allCards.splice(masterIndex, 1);
            saveDeck();
            if (currentCardIndex >= filteredCards.length - 1 && currentCardIndex > 0) {
                currentCardIndex--;
            }
            render();
        }
    }
});

resetDeckBtn.addEventListener("click", () => {
    if (confirm("Reset deck back to default 50 study cards?")) {
        allCards = [...defaultDeck];
        currentFilter = "all";
        categoryFilter.value = "all";
        currentCardIndex = 0;
        saveDeck();
        render();
    }
});

document.addEventListener("keydown", (e) => {
    if (modalBackdrop.classList.contains("active")) return;
    if (e.code === "Space") {
        e.preventDefault();
        toggleCardFlip();
    } else if (e.code === "ArrowLeft" && currentCardIndex > 0) {
        currentCardIndex--;
        render();
    } else if (e.code === "ArrowRight" && currentCardIndex < filteredCards.length - 1) {
        currentCardIndex++;
        render();
    }
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}

loadDeck();
render();
