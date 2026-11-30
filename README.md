# ☕ Rio UI Project

A clone of the homepage of **[Rio](https://www.rio.coffee/)**, a coffee shop website, built with HTML, CSS and vanilla JavaScript using a Persian right-to-left (RTL) layout.

## 📖 Description

Rio is a front-end practice project focused on building a complete, responsive layout from scratch. The desktop version was designed first, then adapted for tablet and mobile screens using media queries.

The project started as a pure HTML/CSS interface. It has now grown into an interactive site with a **products page** featuring filtering and sorting, a **live search**, a **dark mode**, and **cookie-based** UI messages, all written in plain JavaScript with no libraries.

> This project is built purely for practice and portfolio purposes and has no affiliation with Rio.

## ✨ Features

### Layout & Design

- Persian RTL layout
- Responsive design for desktop, tablet, and mobile
- Fixed header with a dropdown menu on desktop
- Mobile hamburger menu built with HTML and CSS only
- Fixed bottom navigation bar on mobile
- Custom local font (IRANYekan)
- About section, branch locations and image gallery

### Homepage (`index.html`)

- Product cards rendered dynamically from a JavaScript array
- Live header search with a results dropdown (closes with `Esc` or by clicking outside)
- Welcome message that stays hidden for 7 days after closing (cookie)
- Discount banner that stays hidden for 3 days after closing (cookie)

### Products Page (`product.html`)

- Filter products by **category** (coffee / tools)
- Filter by **availability** (in-stock only)
- Filter by **maximum price**
- **Sort** by cheapest or most expensive
- **Clear filters** button to reset everything
- **Result count** that updates with every filter
- "No products found" message when nothing matches
- Responsive filter panel that toggles on tablet and mobile

### Dark Mode

- Toggle button in the header (moon / sun icon)
- Applied across the header, products, filters and footer
- Preference saved with `localStorage` and restored on the next visit

## 🛠️ Technologies

- HTML5
- CSS3 (Flexbox, CSS Grid, Media Queries, CSS Variables)
- JavaScript (ES6): DOM manipulation, array methods (`filter`, `sort`, `forEach`), template literals
- `localStorage` for saving dark mode
- Cookies for the welcome message and discount banner
- `@font-face` for local fonts

> No frameworks or libraries were used.

🔗 **Live Demo:** [View live project](https://anahita-valipour.github.io/rio-website) <!-- update this link once GitHub Pages is enabled -->

---

## 📸 Preview

### Homepage

|                          Desktop                           |                                       Mobile                                       |
| :--------------------------------------------------------: | :--------------------------------------------------------------------------------: |
| ![Rio homepage on desktop](./screenshots/home-desktop.png) | <img src="./screenshots/home-mobile.png" alt="Rio homepage on mobile" width="240"> |

### Products Page

|                                    Desktop                                     |                                          Mobile                                           |
| :----------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------: |
| ![Product catalog with filters on desktop](./screenshots/products-desktop.png) | <img src="./screenshots/products-mobile.png" alt="Product catalog on mobile" width="240"> |

### Live Search

![Live results for Turkish coffee beneath the homepage search field](./screenshots/live-search.png)

### Filtering and Sorting

![In-stock coffee products sorted from lowest to highest price](./screenshots/filters-and-sort.png)

### Mobile Dark Mode

<img src="./screenshots/mobile-dark-mode.png" alt="Product catalog in dark mode on mobile" width="320">

---

## 📁 Project Structure

```text
rio-website/
├── font/
│   └── iranyekan/
│       ├── IRANYekanWeb.eot
│       ├── IRANYekanWeb.ttf
│       ├── IRANYekanWeb.woff
│       └── IRANYekanWeb.woff2
├── imges/
├── screenshots/
│   ├── home-desktop.png
│   ├── home-mobile.png
│   ├── products-desktop.png
│   ├── products-mobile.png
│   ├── live-search.png
│   ├── filters-and-sort.png
│   └── mobile-dark-mode.png
├── index.html
├── product.html
├── style.css
├── product.css
├── app.js
├── product.js
└── README.md
```

## 🚀 How to Run

Clone the repository and open `index.html` in your browser. No installation required.

```bash
git clone https://github.com/anahita-valipour/rio-website.git
```

Or open the project in VS Code and run it with the **Live Server** extension.

## 🎯 Learning Goals

This project was built to practice and strengthen:

- Structuring pages with semantic HTML
- Building layouts with Flexbox and CSS Grid
- Responsive design with a desktop-first approach
- Using media queries for tablet and mobile layouts
- Positioning elements with the `position` property
- Building menus and hover effects
- Using local fonts with `@font-face`
- Rendering UI dynamically from data with JavaScript
- Combining multiple filters and sorting on an array of objects
- Persisting user preferences with `localStorage` and cookies
- Implementing a dark mode with a CSS class and variables

---

## 👩‍💻 Author

**Anahita Valipour**
🔗 [GitHub](https://github.com/anahita-valipour)

---

## 📄 License

This project was built for educational and portfolio purposes only.
