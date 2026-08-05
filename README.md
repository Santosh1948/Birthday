# Happy Birthday Didi ❤️

A premium interactive birthday surprise website — made with love by a younger brother for his elder sister.

## Tech Stack

- React (Vite)
- Tailwind CSS v4
- Framer Motion
- React Icons
- Canvas Confetti

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customization

### Personal Content

Edit `src/data/content.js` to update:
- Letter text
- Gallery images & captions
- Funny moments
- Reasons
- Quiz questions

### Background Music

Add your own soft instrumental track as `public/music.mp3`.  
Music does **not** auto-play — the user taps the music button to start.

### Gallery Photos

Replace Unsplash placeholder URLs in `src/data/content.js` with your own family photos (local paths in `src/assets/` or hosted URLs).

## Project Structure

```
src/
├── animations/     # Framer Motion variants
├── assets/         # Local images & media
├── components/
│   ├── layout/     # Footer, MusicToggle, ProgressDots
│   ├── sections/   # All 8 page sections
│   └── ui/         # Reusable UI components
├── data/           # All Hinglish content
├── hooks/          # useMusic, useRandomPopup
├── utils/          # Confetti helpers
├── App.jsx
└── main.jsx
```

## Features

- 8 interactive sections with smooth page transitions
- Hinglish copy throughout
- Glassmorphism & soft gradient design
- Floating hearts, balloons & sparkles
- Polaroid memory gallery with lightbox
- Funny sibling moments cards
- Interactive quiz (you always win 😎)
- 3D-style cake cutting with confetti
- Grand finale with fireworks
- Random cute popups
- Music toggle with mute
- Fully responsive (320px → 1440px+)
- Accessible & reduced-motion friendly

---

Made with ❤️ by your little brother.
