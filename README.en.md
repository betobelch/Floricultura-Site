<div align="center">

# Flora Elegante · Flower shop website

**Website for a fictional premium flower shop, with a catalog, a product page, three visitor-selectable color themes and a contact form.**

[![Live demo](https://img.shields.io/badge/demo-live-2D5016?style=flat-square)](https://betobelch.github.io/Floricultura-Site/)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[🇧🇷 Português](README.md) · 🇺🇸 English

</div>

![Flora Elegante home page: the headline "Elegância natural em cada arranjo", Explore Collection and Our Story buttons, a photo of flowers and the theme picker on the side](docs/inicio.png)

> Study project (2025). The flower shop is fictional and the site is in Portuguese.

## The problem

Flower shops sell a product people buy with their eyes, yet many still rely only on Instagram or a PDF catalog. What
is missing is a website that shows the same care as the arrangement itself: large photos, clear information on sizes
and delivery, and a short path to an order or a contact.

## The solution

A two-page website in plain HTML, CSS and JavaScript:

- **Home page** with a hero, about section, product collection, services (events, monthly subscription, floral consulting, express delivery), contact and newsletter.
- **Product page** with a photo gallery, size selection (the price updates with it), color, quantity, favorite button and tabs for description, care, delivery and reviews.
- **Three color themes** (classic forest green, elegant black and beige, modern blue-gray), switched with the buttons on the side and remembered by the browser.
- **Responsive layout** with a mobile menu, Cormorant Garamond and Inter typography, and smooth animations.

![Product page for the Classic Rose Bouquet, with a large photo, ratings, description and highlights](docs/produto.png)

## Tech stack

Semantic HTML, CSS custom properties (each theme redefines the colors under `[data-theme]`), vanilla JavaScript and
`localStorage` to remember the theme. No frameworks and no build step.

## Results

- **Live demo** at [betobelch.github.io/Floricultura-Site](https://betobelch.github.io/Floricultura-Site/).
- **No errors and no broken links:** both pages were checked in the browser. The product page had placeholder images that did not load, a JavaScript error that broke the menu and links to the home page that did not work; all of it was fixed.
- **Personalization without reloading:** visitors switch the theme and the choice is kept on their next visit.

## Running locally

Open `index.html` in a browser or use a local server (for example, Live Server in VS Code). No dependencies.

### Adding a theme

In `src/css/styles.css`, copy a `[data-theme="..."]` block, change the colors and add a button with the same
`data-theme` to the theme picker in `index.html`.

## Project structure

```
index.html              home page
src/
  page/produto.html     product page
  css/styles.css        global styles and themes
  css/produto.css       product page styles
  js/script.js          themes, mobile menu, scrolling and forms
  js/produto.js         gallery, size, color, quantity and tabs
  assets/img/           photos
docs/                   screenshots
```

## License

Code released under the [MIT License](LICENSE). The photos come from stock image sites and are for demonstration only.

---

<div align="center">

Made by **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)

</div>
