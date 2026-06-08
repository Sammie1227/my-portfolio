let closeButton = null;
let menuButton = null;
// for portfolio page
let portfolioData = [
    {videoUrl: "https://www.youtube.com/embed/hx4ZhMs5tK0", name: "First-Person Thriller — Environmental State Machine Demo", position: "A first-person psychological horror prototype designed to explore tension through environmental interaction and dynamic lighting systems. The gameplay focuses on subtle shifts in the player's surroundings to build a sense of unease."},
    {videoUrl: "https://www.youtube.com/embed/YAuXTsLR4NM", name: "Narrative Psychological Horror — Story & Task System Prototype(Part 1)", position: "A first-person, story-driven psychological horror prototype where player choices and narrative tasks direct the progression. The gameplay balances tense environment exploration with active objectives to create a highly immersive narrative experience."},
    {videoUrl: "https://www.youtube.com/embed/hl2Ah7TCmDY", name: "Narrative Psychological Horror — Story & Task System Prototype(Part 2)", position: "A first-person, story-driven psychological horror prototype where player choices and narrative tasks direct the progression. The gameplay balances tense environment exploration with active objectives to create a highly immersive narrative experience."},
    {videoUrl: "https://www.youtube.com/embed/Qm3Z1glBGAY", name: "The Late Shift — 7-Day Observational Horror Prototype", position: "An immersive, stationary first-person psychological horror prototype spanning a 7-day survival loop. By constraining player movement to a fixed observation desk, the gameplay shifts focus entirely onto environmental vigilance, data cross-referencing, and listening for audio-driven narrative cues."},

]

document.addEventListener('DOMContentLoaded', () => {
    const body = document.querySelector('body');
    body.setAttribute('data-js-enabled', 'true');
    const navPlaceholder = document.getElementById('nav-placeholder');
    runSpecificMethod();

    // Load Navigation
    if (navPlaceholder) {
        fetch('nav.html')
            .then(response => response.text())
            .then(data => {
                navPlaceholder.innerHTML = data;
                setupNavEvents()
                toggleMenu(navPlaceholder)
            });
    }
});

function runSpecificMethod(){
    const pageId = document.body.id;
    switch (pageId){
        case 'portfolio-body':
            loadPortfolio();
            break;
    }
}

function loadPortfolio() {
    // Using querySelector here ensures we get the single element, not a collection list
    const rightPortfolioContainer = document.querySelector('.right-container');
    console.log(rightPortfolioContainer);
    if (rightPortfolioContainer) {
        const portfolioDataSyntax = portfolioData.map(p => `
            <div class="content">
                <iframe 
                    class="portfolio-picture" 
                    src="${p.videoUrl}" 
                    title="${p.name}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerpolicy="strict-origin-when-cross-origin" 
                    allowfullscreen>
                </iframe>
                <span class="experience-position">${p.name}</span>
                <span class="">${p.position}</span>
            </div>
            `).join('');
        rightPortfolioContainer.innerHTML = portfolioDataSyntax;

    };
}


function setupNavEvents() {
    closeButton = document.getElementById('close-btn');
    menuButton = document.getElementById('menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
}

function toggleMenu(navPlaceholder) {
    if (navPlaceholder && menuButton){
        menuButton.addEventListener('click',() =>{
            navPlaceholder.classList.toggle('active');
            console.log("Menu Opened");
        });
    };
    
    if (navPlaceholder &&closeButton) {
        closeButton.addEventListener('click',() =>{
            navPlaceholder.classList.remove('active');
            console.log("Menu Closed");
        });
    };

};