🧩 Browser Extensions Manager UI
Hey there! 👋 Welcome to my solution for the Browser extensions manager UI challenge from Frontend Mentor.

This project looks simple on the surface, but it's actually a fantastic exercise in DOM manipulation, state management, and CSS animations - all built entirely from scratch without relying on heavy frameworks like React or Vue.


✨ Features That Make It Pop
I wanted this to feel like a premium, production-ready interface. Here's what's packed inside:

Flawless Dark/Light Mode: Seamlessly swaps color palettes using CSS custom properties (variables) attached to the data-theme attribute on the HTML root.

Dynamic Rendering: Instead of a massive, hard-coded HTML file, the 12 extension cards are generated dynamically from a JavaScript array.

Staggered Loading Animations: When the page loads (or when you filter the cards), they don't just snap into place. They cascade in one by one using a staggered CSS animation delay.

Buttery Smooth Toggles: The active/inactive switches use hardware-accelerated (transform) animations with a custom cubic-bezier curve so they "spring" into place satisfyingly.

Interactive Filtering: Easily sort between "All," "Active," and "Inactive" extensions, instantly updating the UI.

Safe Deletion: Hitting "Remove" triggers a custom, animated confirmation modal so users don't accidentally delete an extension.

🛠️ Built With
Semantic HTML5 markup

CSS Grid & Flexbox

CSS Variables (for theming)

Vanilla JavaScript (ES6+)

Mobile-first workflow

🧠 What I Learned (The Journey)
Building this without a framework forced me to get really creative with vanilla web technologies. Here are a few "Aha!" moments I had during the build:

1. Event Delegation is a Lifesaver
Because the extension cards are injected into the DOM after the initial page load via JavaScript, attaching event listeners directly to the buttons wouldn't work. I learned to attach a single listener to the parent .grid container and let the events bubble up.

JavaScript

// Listening to the parent grid instead of individual toggles
grid.addEventListener('change', (e) => {
  if (e.target.classList.contains('status-toggle')) {
    // Handle the toggle logic here...
  }
});

2. Taming the SVGs
Dealing with the logo SVG was actually one of the trickiest parts of the layout. On mobile screens, the logo's native size wanted to push the theme toggle button off the screen. I learned to use flex-shrink: 0 alongside explicit heights to keep the navigation bar perfectly aligned.

3. Polish is all in the Timing Functions
The default CSS ease transition is okay, but using a custom curve makes UI elements feel physical. I used this on the toggle switches to give them a slight "bounce":

CSS

/* Speeds up, overshoots slightly, and bounces back into place */
transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);

🚀 Next Steps & Future Improvements
If I were to take this project further, the immediate next step would be implementing localStorage.

Currently, if you delete an extension or change a toggle, it resets when you refresh the page. Hooking the extensionsData array up to the browser's local storage would make this function like a true, persistent web app!

🤝 Let's Connect
Frontend Mentor - @Koustav2303

GitHub - @Koustav2303