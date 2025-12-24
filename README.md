# Portfolio App - GSAP Animations

A highly responsive React portfolio website featuring advanced GSAP animations including horizontal scrolling gallery and curve swipe effects.

## Features

### 1. **Horizontal Scrolling Gallery**
- Smooth horizontal scroll animation using GSAP ScrollTrigger
- Pin effect for seamless scrolling experience
- Snap functionality for precise navigation
- Responsive design that adapts to all screen sizes
- Project cards with hover effects and image zoom

### 2. **Curve Swipe Animation**
- Animated SVG path drawing effect
- Particle animations that rotate and scale
- Scroll-triggered card reveals
- Gradient effects and smooth transitions

### 3. **Responsive Design**
- Mobile-first approach with breakpoints at:
  - 480px (small mobile)
  - 768px (tablet)
  - 1024px (desktop)
- Fluid typography using `clamp()`
- Flexible grid layouts
- Touch-friendly interactions

### 4. **Advanced GSAP Integrations**
- `useGSAP` hook for React integration
- Automatic cleanup on component unmount
- ScrollTrigger with scrub effects
- Staggered animations
- Context-safe event handlers

## Tech Stack

- **React 18.2** - UI library
- **GSAP 3.12** - Animation library
- **@gsap/react 2.1** - React integration
- **Vite 5** - Build tool

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx & .css      - Sticky navigation with hover effects
│   ├── Hero.jsx & .css           - Hero section with animations
│   ├── HorizontalScroll.jsx & .css - Horizontal scrolling gallery
│   ├── CurveSwipe.jsx & .css      - Curve swipe with SVG animation
│   └── Footer.jsx & .css        - Footer with links
├── App.jsx                         - Main app component
├── main.jsx                        - Entry point
└── index.css                      - Global styles
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens at `http://localhost:3000`

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Key Animations

### Hero Section
- Title slide-up with power4.out easing
- Subtitle fade-in with stagger
- Tags appear with stagger effect
- Gradient text highlights

### Horizontal Scroll
- Panels scroll horizontally
- Pin effect on scroll
- Snap to each panel
- Hover reveals description and link
- Image zoom on hover

### Curve Swipe
- SVG path draws on scroll
- Particles animate independently
- Cards fade in with stagger
- Hover lift effect with border glow

## Performance

- Uses `will-change` for GPU acceleration
- Optimized scroll triggers
- Lazy loading for images
- Debounced resize handling
- Minimal re-renders with React

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)
