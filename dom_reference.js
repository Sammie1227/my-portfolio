/**
 * JAVASCRIPT DOM REFERENCE FOR GDScript DEVELOPERS
 * Analogy: The DOM is the "Scene Tree". Elements are "Nodes".
 */

// 1. SELECTING NODES (Like get_node() or find_child())
// Older methods
const header = document.getElementById('main-header');       // Fast, ID specific
const buttons = document.getElementsByClassName('menu-btn'); // Returns a Live Collection

// Modern Query Selectors (Uses CSS Syntax - Highly Recommended)
const nav = document.querySelector('#nav-placeholder');      // Returns first match
const allLinks = document.querySelectorAll('.nav-link');     // Returns a static NodeList (Array-like)

// 2. MODIFYING CONTENT & TEXT
const title = document.querySelector('.title-name');
if (title) {
    title.textContent = "New Title";      // Plain text (Safer, like setting label.text)
    title.innerHTML = "<span>Hi</span>"; // Parses HTML string (Use for injecting tags)
}

// 3. ATTRIBUTES & DATASET
const img = document.querySelector('.portfolio-picture');
if (img) {
    // Standard attributes
    img.setAttribute('alt', 'My Portfolio Image');
    const source = img.getAttribute('src');
    
    // Data attributes (data-*) - Great for storing metadata on elements
    // If HTML has: <div id="player" data-health="100"></div>
    // JS: console.log(player.dataset.health); 
}

// 4. CLASS MANIPULATION (The best way to change visual states)
// Similar to changing states in a State Machine or AnimationPlayer
const navBar = document.getElementById('nav-placeholder');
if (navBar) {
    navBar.classList.add('active');      // Adds CSS class
    navBar.classList.remove('hidden');   // Removes CSS class
    navBar.classList.toggle('visible');  // Flips state: adds if missing, removes if present
    
    // Advanced: Toggle based on a condition (force parameter)
    // navBar.classList.toggle('active', isActiveVariable); 

    let isActive = navBar.classList.contains('active'); // Boolean check
}

// 5. STYLING DIRECTLY (Inline styles)
// Note: property names use camelCase (background-color -> backgroundColor)
const body = document.body;
body.style.backgroundColor = "#f0f0f0";
body.style.display = "flex";

// 6. EVENT LISTENERS (Like Signals in Godot)
const btn = document.querySelector('.head-button');

const handleClick = (event) => {
    console.log("Button Clicked!", event.target); // event.target is the node that emitted
};

if (btn) {
    // Like btn.connect("pressed", self, "handleClick")
    btn.addEventListener('click', handleClick);
    
    // To disconnect:
    // btn.removeEventListener('click', handleClick);
}

// 7. CREATING & ADDING NODES (Like .instantiate() and add_child())
const newDiv = document.createElement('div');
newDiv.className = 'content-text';
newDiv.textContent = 'Instantiated via JavaScript';

const container = document.querySelector('.main-container');
if (container) {
    container.appendChild(newDiv); // Adds as last child
    // container.prepend(newDiv);  // Adds as first child
}

// 8. TRAVERSING THE TREE
const item = document.querySelector('.content');
const parent = item.parentElement;       // get_parent()
const children = item.children;          // get_children() (HTMLCollection)
const next = item.nextElementSibling;    // Sibling node below this one
const prev = item.previousElementSibling; // Sibling node above this one

// 9. INTERMEDIATE: EVENT DELEGATION
// Instead of adding 100 listeners to 100 buttons (heavy), 
// add 1 listener to the parent and check which child was clicked.
const navContainer = document.querySelector('.nav-container');
if (navContainer) {
    navContainer.addEventListener('click', (e) => {
        // e.target = The specific child you clicked (The "sender")
        // e.currentTarget = The element the listener is attached to (The parent)

        // .matches checks if the clicked element matches a CSS selector
        if (e.target.matches('.nav-link')) {
            console.log('A link was clicked:', e.target.textContent);
            // Prevent default link behavior if needed (like get_tree().set_input_as_handled())
            // e.preventDefault(); 
        }
    });
}

// 10. INTERMEDIATE: TEMPLATE LITERALS FOR DYNAMIC UI
// Efficient way to build complex HTML fragments
const projects = [{id: 1, name: "Project A"}, {id: 2, name: "Project B"}];
const listUI = projects.map(p => `
    <div class="project-card" id="p-${p.id}">
        <h3>${p.name}</h3>
        <button onclick="alert('Viewing ${p.name}')">View</button>
    </div>
`).join('');

// container.innerHTML = listUI;

// 11. THE "READY" EVENT
// Ensure the DOM is fully parsed before running logic

// Scenario A: No Arguments ()
// Use this when you just want to trigger a block of code and don't care about the event details.
document.addEventListener('DOMContentLoaded', () => {
    console.log("The tree is ready, I don't need any extra info.");
});

// Scenario B: One Argument (e)
// The browser passes an 'Event' object. By putting 'e' (or 'event') in the (), 
// you can now use it inside the function (e.g., to see mouse coordinates or which key was pressed).
document.addEventListener('click', (e) => {
    console.log("You clicked at coordinates:", e.clientX, e.clientY);
});

// Scenario C: Multiple Arguments (a, b)
// Used in your own custom functions.
const calculateScale = (width, height) => {
    return width / height;
};

// 12. REMOVING NODES (Like queue_free())

// 12. REMOVING NODES (Like queue_free())
// targetNode.remove();

// 13. PAGE DETECTION (Standard ways to scope your code)

// Method A: The "Node-Based" Check (The most common/Godot-like way)
// Check if a unique element exists on the page before running logic.
const portfolioContainer = document.querySelector('.right-container');
if (portfolioContainer) {
    console.log("We are on the Portfolio page. Initializing gallery...");
    // loadPortfolio();
}

// Method B: The "URL Path" Check
// Check the actual file name or path in the browser address bar.
if (window.location.pathname.includes('experience.html')) {
    console.log("We are on the Experience page.");
}

// Method C: The "Body ID" Check (Cleanest for styling + logic)
// In your HTML: <body id="contact-page">
const pageId = document.body.id;
switch (pageId) {
    case 'index-page':
        // Run home logic
        break;
    case 'portfolio-page':
        // Run portfolio logic
        break;
}
