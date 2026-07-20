# Landing Page — Barbershop

🔗 **[Live demo](https://rafaelendy.github.io/landing-page-barbershop/)**

This is a landing page built with plain HTML, CSS, and JavaScript (no frameworks, no build step) for a fictional barbershop — the kind of project a small local business would commission a freelancer for.

## Features

- **Responsive design**, from mobile to desktop, with a slide-in mobile menu
- **Scroll-reveal animations** on sections as they enter the viewport (IntersectionObserver)
- **Testimonial carousel** with autoplay, manual arrows, and dot navigation
- **Booking form with real client-side validation** (name, phone format, date not in the past, etc.), with inline error messages
- **Ticket-stub confirmation** — instead of a generic "thank you" message, submitting the form generates an animated claim-ticket with a booking number, styled after the kind of paper ticket a real barbershop hands out
- Sticky header, back-to-top button, dynamic footer year

## How to run

No installation, no build tools — just open `index.html` in a browser.

```bash
# or, to serve it locally instead of using file://
python -m http.server 8000
```

## Structure

```
landing-page-barbershop/
├── index.html
├── style.css
└── script.js
```

## Tech stack

- **HTML5** — semantic structure
- **CSS3** — custom properties (design tokens), Grid/Flexbox layout, no framework
- **Vanilla JavaScript** — all interactions (menu, carousel, validation, animations) with zero external libraries

## Design notes

- Color palette and typography were chosen specifically for the subject (warm charcoal background, brass and leather-red accents, a condensed display face for a barbershop-signage feel) rather than a generic template look.
- The ticket-stub confirmation is the signature element: it ties the interaction back to something concrete from a real barbershop, instead of a decorative animation.
- Fonts load from Google Fonts — an internet connection is needed for them to display as intended; without it, the page falls back gracefully to the system font.

## Possible improvements

- Hook the booking form up to a real backend (for example, adapting the [scheduling-system-python](https://github.com/RafaelEndy/scheduling-system-python) project's conflict-detection logic as an API)
- Send the confirmation by email or WhatsApp
- Add a small photo gallery section
