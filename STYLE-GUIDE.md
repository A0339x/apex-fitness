# APEX FITNESS - Style Guide

## Brand Overview
A hyper-modern, energetic fitness brand targeting Phoenix, AZ adults seeking personal training and wellness guidance. The visual identity draws from the desert landscape—sunset oranges, deep reds, and sandy neutrals—paired with sleek dark metallic accents.

---

## Color Palette

### Primary Colors - Desert Sunset
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Sunset Orange | `#FF6B35` | rgb(255, 107, 53) | Primary brand color, CTAs, highlights |
| Light Orange | `#FF8C5A` | rgb(255, 140, 90) | Hover states, accents |
| Deep Orange | `#E55A25` | rgb(229, 90, 37) | Active states, shadows |

### Secondary Colors - Desert Earth
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Deep Red/Crimson | `#C41E3A` | rgb(196, 30, 58) | Secondary accent, gradients |
| Light Crimson | `#D64161` | rgb(214, 65, 97) | Hover accents |
| Dark Crimson | `#9A1830` | rgb(154, 24, 48) | Deep accents |

### Neutral Colors - Sandy & Metallic
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Light Sand | `#F5E6D3` | rgb(245, 230, 211) | Light mode backgrounds |
| Sandy Neutral | `#D4B896` | rgb(212, 184, 150) | Dividers, subtle borders |
| Dark Sand | `#A89078` | rgb(168, 144, 120) | Muted elements |

### Dark Mode Base
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Near Black | `#0D0D0D` | rgb(13, 13, 13) | Primary background |
| Elevated Surface | `#1A1A1A` | rgb(26, 26, 26) | Section backgrounds |
| Card Surface | `#242424` | rgb(36, 36, 36) | Cards, inputs |
| Borders | `#333333` | rgb(51, 51, 51) | Subtle borders |

### Metallic Accents
| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Silver | `#C0C0C0` | rgb(192, 192, 192) | Premium accents |
| Gold | `#D4AF37` | rgb(212, 175, 55) | Special highlights |

---

## Typography

### Font Families
- **Headings:** Oswald (Google Fonts)
  - Weights: 400, 500, 600, 700
  - Style: Bold, uppercase, condensed

- **Body:** Montserrat (Google Fonts)
  - Weights: 300, 400, 500, 600, 700, 800, 900
  - Style: Clean, modern, highly legible

### Type Scale
```css
h1: clamp(2.5rem, 8vw, 5rem)   /* 40px - 80px */
h2: clamp(2rem, 5vw, 3.5rem)   /* 32px - 56px */
h3: clamp(1.5rem, 3vw, 2rem)   /* 24px - 32px */
h4: clamp(1.125rem, 2vw, 1.5rem) /* 18px - 24px */
body: 1rem (16px)
small: 0.875rem (14px)
```

### Text Styles
- **Letter Spacing:** Headings use 0.02em - 0.1em, body uses normal
- **Line Height:** Headings 1.2, Body 1.6-1.8
- **Transform:** Headings are uppercase

---

## Gradients

### Primary Gradient (Sunset)
```css
background: linear-gradient(135deg, #FF6B35, #C41E3A);
```

### Sunset Vertical
```css
background: linear-gradient(180deg, #FF6B35 0%, #C41E3A 50%, #1A1A1A 100%);
```

### Dark Gradient
```css
background: linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 100%);
```

---

## Glow Effects

### Primary Glow (for CTAs and highlights)
```css
box-shadow:
  0 0 20px rgba(255, 107, 53, 0.5),
  0 0 40px rgba(255, 107, 53, 0.3),
  0 0 60px rgba(255, 107, 53, 0.1);
```

### Subtle Glow (for cards and hover states)
```css
box-shadow: 0 0 15px rgba(255, 107, 53, 0.3);
```

### Secondary Glow
```css
box-shadow:
  0 0 20px rgba(196, 30, 58, 0.5),
  0 0 40px rgba(196, 30, 58, 0.3);
```

### Animated Glow Button
```css
.glow-btn {
  position: relative;
}

.glow-btn::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, #FF6B35, #C41E3A);
  border-radius: inherit;
  opacity: 0;
  filter: blur(15px);
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}

.glow-btn:hover::before {
  opacity: 0.7;
}
```

---

## Interactive Effects

### Card Hover Glow (Mouse-following)
```css
.card {
  position: relative;
}

.card-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    rgba(255, 107, 53, 0.1),
    transparent 40%
  );
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.card:hover .card-glow {
  opacity: 1;
}
```

```javascript
// JavaScript for mouse tracking
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  card.style.setProperty('--mouse-x', `${x}%`);
  card.style.setProperty('--mouse-y', `${y}%`);
});
```

### Icon Proximity Glow
```javascript
document.addEventListener('mousemove', (e) => {
  icons.forEach(icon => {
    const rect = icon.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.sqrt(
      Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
    );

    if (distance < 150) {
      const intensity = 1 - (distance / 150);
      icon.style.boxShadow = `0 0 ${20 * intensity}px rgba(255, 107, 53, ${0.5 * intensity})`;
    }
  });
});
```

---

## Animation Guidelines

### Timing Functions
```css
--transition-fast: 0.15s ease;
--transition-base: 0.3s ease;
--transition-slow: 0.5s ease;
--transition-glow: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
```

### Scroll Animations
```css
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Fade In Up (Hero)
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Scroll Bounce (Indicator)
```css
@keyframes scrollBounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateX(-50%) translateY(8px);
    opacity: 0.5;
  }
}
```

---

## Spacing System

```css
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 2rem;     /* 32px */
--spacing-lg: 4rem;     /* 64px */
--spacing-xl: 8rem;     /* 128px */
```

---

## Border Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 16px;
--radius-xl: 24px;
--radius-full: 9999px;
```

---

## Shadows

```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.4);
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.5);
--shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.6);
```

---

## Stock Image Recommendations

### Hero Section
- Keywords: "fitness training Phoenix sunrise", "personal trainer motivating client", "desert workout outdoor", "strength training dramatic lighting"
- Style: Wide shots, dramatic lighting, warm tones, action-oriented
- Sources: Unsplash, Pexels, Adobe Stock

### About Section (Trainer Photo)
- Keywords: "professional personal trainer portrait", "fitness coach confident", "athletic trainer natural light"
- Style: Portrait orientation, approachable expression, professional attire or athletic wear
- Lighting: Natural or studio with warm tones

### Services Cards
- Keywords: "one on one training session", "nutrition healthy meal prep", "online fitness coaching video call"
- Style: Authentic moments, connection between trainer and client
- Avoid: Overly staged or generic stock photos

### Testimonials
- Can use initials/avatars (as implemented) or real client photos with permission
- If using stock: diverse group of fit adults, natural expressions

### Background Elements
- Keywords: "Phoenix cityscape sunset", "Arizona desert sunrise", "Camelback Mountain fitness"
- Style: Landscape orientation, dramatic desert colors, can be used with overlays

### Recommended Stock Sources
1. **Unsplash** (Free) - High quality, authentic fitness imagery
2. **Pexels** (Free) - Good variety of workout scenes
3. **Adobe Stock** (Paid) - Premium quality, Phoenix-specific options
4. **Shutterstock** (Paid) - Extensive fitness library

---

## Component Reference

### Buttons
- **Primary:** Gradient background, white text, glow on hover
- **Secondary:** Transparent, border, color transition on hover
- **Outline:** Transparent, colored border, fills on hover

### Cards
- Background: Elevated surface color
- Border: 1px solid border color
- Hover: Lift effect (-10px), border color change, glow effect
- Featured: Gradient border, badge

### Forms
- Floating labels that animate on focus
- Input glow effect on focus
- Submit button with loading/success states

### Navigation
- Fixed position, transparent to solid on scroll
- Mobile: Slide-in menu from right
- Active link: Underline gradient animation

---

## Light Mode Considerations

The site defaults to dark mode. Light mode variables are included:

```css
body.light-mode {
  --color-dark: #F5F5F5;
  --color-dark-elevated: #FFFFFF;
  --color-dark-surface: #EBEBEB;
  --color-dark-border: #D0D0D0;
  --color-text-primary: #1A1A1A;
  --color-text-secondary: rgba(26, 26, 26, 0.7);
  --color-text-tertiary: rgba(26, 26, 26, 0.5);
}
```

To enable light mode, add `light-mode` class to `<body>` or implement a theme toggle.

---

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Mobile)

Uses modern CSS features:
- CSS Custom Properties (Variables)
- CSS Grid and Flexbox
- backdrop-filter (with fallback)
- clamp() for responsive typography
- CSS animations and transitions
