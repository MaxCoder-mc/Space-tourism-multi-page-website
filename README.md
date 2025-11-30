Here’s a filled version of your README template based on the project files and setup you provided:

---

# Frontend Mentor - Space tourism website solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3).

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

### Screenshot

![](./screenshot.jpg)

### Links

- Solution URL: [GitHub Repository](https://github.com/yourusername/space-tourism-website)
- Live Site URL: [Live Demo](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- Tailwind CSS with custom text presets and utility classes
- Flexbox and CSS Grid for layout
- Mobile-first workflow with responsive breakpoints (`md` and `xl`)
- Vanilla JavaScript for interactive tabs, auto-rotation, and fade animations
- JSON-driven content for destinations, crew, and technology

### What I learned

During this project I reinforced several important front-end concepts:

- **Dynamic content rendering** – Using a single JSON source (`data.json`) to populate multiple pages dynamically with fade-in/out transitions.

```js
function fadeSwap(elements, updateFn, duration = 400) {
  const els = elements.filter(Boolean);
  els.forEach((el) => el.classList.remove("show"));

  setTimeout(() => {
    updateFn();
    els.forEach((el) => el.classList.add("show"));
  }, duration);
}
```

- **Accessible navigation and tabs** – Implemented ARIA attributes for menu toggle and tab controls to support keyboard navigation.

```html
<button data-crew-btn role="tab" aria-selected="true"></button>
```

- **Responsive imagery** – Used `<picture>` elements with WebP and PNG sources to serve optimal images per viewport.

```html
<picture>
  <source srcset="./assets/destination/image-moon.webp" type="image/webp" />
  <img src="./assets/destination/image-moon.png" alt="Moon" />
</picture>
```

- **Tailwind CSS custom plugins** – Created reusable text presets with responsive clamp values.

```js
".text-preset-3": {
  fontFamily: theme("fontFamily.bellafair"),
  fontSize: "clamp(1.5rem, 0.5458rem + 4.0712vw, 2.5rem)",
}
```

### Continued development

Areas I plan to improve in future projects:

- Implementing **smooth scroll animations** between sections for a more polished experience.
- Optimizing **image loading** further with `loading="lazy"` and advanced WebP fallbacks.
- Exploring **modern JS frameworks** (like React + Next.js) for more maintainable component-based architecture.
- Adding **unit and integration tests** for JavaScript functionality to ensure interactive features remain stable.
