# Crumb Café Website

A responsive, single-page website for **Crumb Café**, built using semantic HTML5, clean CSS3, and modern vanilla JavaScript. Grounded entirely in the official Crumb Café copy and guide.

---

## Folder Structure

```text
crumb-cafe/
├── index.html        # Main HTML structure containing all six website sections
├── style.css         # Mobile-first CSS stylesheet (375px optimized)
├── script.js         # Vanilla JavaScript for interactive UI features
├── images/           # Directory for section images and visuals
│   ├── hero.jpg      # Hero section banner photo
│   ├── about.jpg     # About section interior photo
│   ├── menu.jpg      # Menu section coffee and pastry photo
│   └── space.jpg     # Space and events workshop photo
└── README.md         # Documentation and project file guide
```

---

## File Details

### 1. `README.md`
* **Purpose**: Serves as the primary documentation for the website project.
* **Contents**: Outlines the file structure, explains what each component file does, provides deployment and local setup instructions, and documents accessibility features.

### 2. `index.html`
* **Purpose**: Houses the single-page semantic HTML5 markup for the website.
* **Key Features**:
  * Contains all **six sections** in exact sequence:
    1. **Brand Tagline**: Café title and hero banner.
    2. **About Us**: Story and philosophy.
    3. **Menu & Pricing**: Complete 8-item menu table with prices and descriptions.
    4. **Space & Events**: Seating rules, Wi-Fi details, and 3 regular workshops/events.
    5. **Transport & Hours**: Contact info, operating schedule, transport instructions, and styled map placeholder box.
    6. **FAQ & Footer**: 8 expandable Q&A accordion items and class project disclaimer.
  * Links to `style.css` via relative path (`<link rel="stylesheet" href="style.css">`) and `script.js` via `<script src="script.js"></script>`.
  * Uses relative image references inside `images/` with descriptive `alt` tags (`images/hero.jpg`, `images/about.jpg`, `images/menu.jpg`, `images/space.jpg`).

### 3. `style.css`
* **Purpose**: Provides mobile-first styling for all screen sizes, strictly optimized for 375px mobile viewports up to desktop.
* **Key Features**:
  * **Mobile-First Responsive Layout**: Prevents horizontal scrolling (`overflow-x: hidden`, `max-width: 100%`).
  * **Touch Target Compliance**: Enforces minimum 48px height/width for buttons, links, and accordion headers.
  * **Mobile Card Table**: Transforms the menu `<table>` into clean stacked cards on narrow mobile screens.
  * **Brand Styling**: Custom warm color palette (`#5C3D2E` primary brown, `#C87D55` accent, `#FFFDF9` background).
  * **Interactive Component Styles**: Styles the slide-down mobile menu, map placeholder box, FAQ accordion, and floating back-to-top button.

### 4. `script.js`
* **Purpose**: Handles user interactions without external dependencies or jQuery.
* **Key Features**:
  * **Hamburger Mobile Menu**: Toggles the navigation drawer open/closed and updates `aria-expanded` attributes for accessibility. Auto-closes the menu when a link is clicked.
  * **FAQ Accordion**: Expands one question at a time while collapsing others, providing a seamless mobile browsing experience.
  * **Back-to-Top Button**: Monitors scroll position and displays a floating button when scrolled down past 300px, enabling smooth scrolling back to the top.

### 5. `images/` Directory
* **Purpose**: Holds all visual assets required by `index.html`.
* **Expected Files**:
  * `hero.jpg`: Main header banner image showing coffee and fresh desserts.
  * `about.jpg`: Cozy café interior seating atmosphere.
  * `menu.jpg`: Display of handcrafted espresso beverages and baked pastries.
  * `space.jpg`: Seating area and community workshop space.

---

## Local Setup & Deployment

1. Download or place all files (`index.html`, `style.css`, `script.js`, `README.md`) into a single project folder.
2. Create an `images/` subfolder and place your corresponding image assets (`hero.jpg`, `about.jpg`, `menu.jpg`, `space.jpg`) inside it.
3. Open `index.html` in any web browser to view the site locally.
4. To upload to web hosting (GitHub Pages, Netlify, Vercel, or traditional FTP), upload the root folder keeping all relative paths intact.
