# The Future Academy Sinjhoro — Website

A premium, fully responsive, multi-page static website for The Future Academy Sinjhoro (Play Group to Grade VIII).

## Folder Structure

```
/
├── index.html          Home (Hero, Why Choose Us, Facilities, Stats, Testimonials, CTA)
├── about.html           School story, mission, vision, principal's message, values, timeline
├── admissions.html      Admission process, documents, fees, dates, online registration form
├── academics.html       Academic levels, subjects, teaching methodology, activities
├── teachers.html        Principal & faculty profiles
├── gallery.html          Gallery + Events combined (filterable masonry gallery, lightbox, events timeline)
├── contact.html          Address, phone, WhatsApp, map, contact form
│
├── assets/
│   ├── css/
│   │   ├── style.css        Base styles, layout, components
│   │   ├── animations.css   Keyframes, reveal-on-scroll, hover/micro-interactions
│   │   └── responsive.css   All media queries / breakpoints
│   ├── js/
│   │   ├── main.js          Navigation, forms, sliders, filters, lightbox, counters
│   │   └── animations.js    Scroll reveal, floating hero icons, button ripple, parallax
│   ├── images/
│   │   └── logo.jpg         School logo (used in nav + footer)
│   ├── icons/                Reserved for any custom icon files (Font Awesome is loaded via CDN)
│   └── fonts/                 Reserved for self-hosted fonts (Google Fonts are loaded via CDN)
│
└── README.md
```

## How to Use

1. Unzip the folder anywhere on your computer.
2. Open `index.html` directly in any browser — no server or build step required.
3. To publish online, upload the entire folder (keeping the structure intact) to any static host — e.g. GitHub Pages, Netlify, Vercel, cPanel/shared hosting, etc.

## Editing Content

- **Text**: Open any `.html` file in a text/code editor and edit directly — all copy is plain HTML.
- **Colors & fonts**: Edit the CSS variables at the top of `assets/css/style.css` (the `:root` block) — changing one variable updates the color/font everywhere.
- **Images**: Replace the Unsplash stock photo URLs in each HTML file with your own photos. For best results, add real photos to `assets/images/` and update the `src="..."` paths to point there (e.g. `assets/images/campus-1.jpg`).
- **Phone numbers / address**: Search and replace across all HTML files (they currently appear in the top marquee, footer, and contact page).
- **Logo**: Replace `assets/images/logo.jpg` with your own file (keep the same filename, or update the `src` in every page's `<header>` and `<footer>`).
- **School introduction video** (About page): open `about.html`, find `YOUR_VIDEO_ID` near the "SCHOOL INTRODUCTION VIDEO" comment, and replace it with your real YouTube video ID. Full instructions are in `assets/videos/README.txt`.
- **Gallery filters**: `gallery.html` uses exactly 4 filter categories — All, Campus, Events, Students. Each photo has a `data-cat="campus|events|students"` attribute you can reassign.
- **Google Form**: a ready-to-use Google Form embed snippet is included as an HTML comment near the bottom of `contact.html` (search "GOOGLE FORM EMBED"). It's disabled by default — uncomment it and add your real form ID to enable it.

## Notes on Tech Stack

- Pure HTML5 + CSS3 + vanilla JavaScript (ES6) — **no React, no backend, no build tools**.
- Fonts: Google Fonts (Sora + Manrope) loaded via CDN.
- Icons: Font Awesome 6 loaded via CDN.
- Animations (scroll reveal, counters, sliders, ripple buttons, marquee, auto-scrolling gallery, flip cards) are hand-built in vanilla JS/CSS instead of GSAP/Lenis/Swiper/Lottie, so the site has zero external animation dependencies and stays fast and reliable offline or on any host.
- No loading/preloader screen — pages render immediately.
- A "Back to Top" button appears bottom-left after scrolling, alongside the WhatsApp button bottom-right.
- The contact and admission registration forms are front-end only (no backend) — they show a confirmation message on submit. Connect them to a real backend, form service (e.g. Formspree), or the included Google Form embed when ready to go live.
- Map embed uses OpenStreetMap (no API key required). Replace with a Google Maps embed if you prefer.

## Browser Support

Tested to work smoothly on the latest versions of Chrome, Firefox, Safari, and Edge, and is fully responsive across desktop, tablet, and mobile.
