/**
 * DOM ANIMATION CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {
    initToggleAnimation();
});

/**
 * Example: Triggering a CSS transition by toggling a class.
 * This is the most efficient way to animate with JS.
 */
function initToggleAnimation() {
    const btn = document.querySelector('#toggle-trigger');
    const box = document.querySelector('#js-box');

    if (btn && box) {
        btn.addEventListener('click', () => {
            // Toggling the 'active' class triggers the 'transition' defined in CSS
            box.classList.toggle('active');
            
            // Logic check (like an animation_finished signal)
            if (box.classList.contains('active')) {
                console.log("Movement Started: Rightward bound!");
            }
        });
    }
}