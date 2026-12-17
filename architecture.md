# Architecture and Design

## Design direction

Cinematic real-estate product launch: a dark editorial canvas, precise blueprint marks, restrained glass panels, and line-drawn Gwalior-inspired city geometry without asserting specific landmarks. Palette: deep navy `#0B1220`, warm gold `#E6B450`, soft white, and teal for process/data accents. Use a robust system sans-serif stack (Inter when available) without a remote font dependency.

Core principles: (1) factual restraint—only the supplied Goyal Housing plan supplies claims and figures; (2) mobile-first legibility and touch-friendly navigation; (3) motion explains sequence and progress; (4) process diagrams distinguish proposed workflows from measured outcomes.

Layout: a long-form, single-route editorial journey with a sticky compact nav, full-bleed hero, scroll chapters, a sticky seven-day progress rail, and a final decision frame. Signature elements are animated SVG skyline/blueprint strokes, a glowing gold progress thread, and translucent cards with subtle grid lines. Motion is browser-native (IntersectionObserver, scroll position, CSS transitions) to avoid heavy dependencies; all motion honors `prefers-reduced-motion`. No stock photography.

Typography uses bold oversized display headings, small tracked labels, and short readable paragraphs. Brand essence: a clear operating plan for Goyal Housing's owners and manager; decisive, considered, accountable. Voice: concise and operational. Example lines: “First, secure the system.” “Bookings cannot be proven in seven days.” Wordmark concept: a geometric GH monogram formed from a plot-corner outline. Signature color is warm gold.

## Technical architecture

Vanilla HTML, CSS, and JavaScript served by Vite on port 3000. The experience is static and needs no server or database. Source files are `index.html`, `styles.css`, `main.js`, and `public/manus-routes.json`. Inline SVGs are original line-art assets. Native browser APIs implement scroll cues, active navigation, counters, sticky timeline progress, chat sequencing, and diagrams. No external analytics, web fonts, imagery, or user data collection.
