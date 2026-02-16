# Dehy Crops - Solar Dehydration Platform

A modern, high-performance web platform for Dehy Crops, focused on agricultural solar dehydration services and premium food products.

## Design System & UI Guidelines

- **Aesthetic:** Ultra-modern, Clean, Earthy.
- **Strict Rule:** NO Emojis allowed in UI copy or components.
- **Iconography:** Use `lucide-react` exclusively.
- **Feedback:** Use `sonner` for toast notifications (Bottom-Right placement).
- **Forms:** All forms must render within custom Modals (Dialogs), not separate pages.
- **Behaviors:** No native browser alerts or confirm boxes. Use custom UI primitives.

## Brand Assets

- **Logo:** `public/DEHYCrops_logo.png` – Used in header and footer.

## Color Palette

Colors are derived from the Dehy Crops logo (`DEHYCrops_logo.png`) and extended for the site.

| Token | Hex | Usage |
|-------|-----|-------|
| **dehy.green** | `#1A4D2E` | Primary – Deep Forest Green (headings, body text, primary buttons) |
| **dehy.greenLogo** | `#1E6C2D` | Logo primary – "DEHY" text and stem (from logo) |
| **dehy.lime** | `#8CC63F` | Secondary – Vibrant lime green (logo leaves, hover states, accents) |
| **dehy.limeDark** | `#6B9E30` | Lime dark – Button hover, darker accent |
| **dehy.lightGreen** | `#4F6F52` | Muted green – Supporting elements |
| **dehy.cropsGreen** | `#4F9C5B` | Logo tertiary – "CROPS" text (from logo) |
| **dehy.brown** | `#B0926A` | Earthy Brown – Borders, secondary UI |
| **dehy.cream** | `#FAF7F0` | Background – Off-white/cream |
| **dehy.orange** | `#E85C0D` | Accent – Highlights, CTAs (legacy) |

### Logo Color Reference

The logo uses three greens:

1. **Primary (DEHY + stem):** Deep forest green `#1E6C2D`
2. **Secondary (leaves):** Vibrant lime `#8CC63F` – fused throughout the site for hovers, accents, active states
3. **Tertiary (CROPS):** Medium green `#4F9C5B`

### Tailwind Config

```ts
theme: {
  extend: {
    colors: {
      dehy: {
        green: "#1A4D2E",
        greenLogo: "#1E6C2D",
        lime: "#8CC63F",
        limeDark: "#6B9E30",
        lightGreen: "#4F6F52",
        cropsGreen: "#4F9C5B",
        brown: "#B0926A",
        cream: "#FAF7F0",
        orange: "#E85C0D",
      }
    }
  }
}
```

## Tech Stack

- **Framework:** [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Primitives:** [Radix UI](https://www.radix-ui.com/) (headless accessible components)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Toasts:** [Sonner](https://sonner.emilkowal.ski/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) (Validation)

## Key Features Implementation

### 1. Vercel-Style Toasts

We use `sonner` for high-performance, stackable toasts placed at the bottom right.

```tsx
import { toast } from "sonner";

toast.success("Message sent successfully", {
  description: "We will get back to you within 24 hours.",
});

toast.error("Submission failed", {
  description: "Please check your internet connection.",
});
```

### 2. Custom Modals (Contact Form)

The contact form opens in a centered, backdrop-blurred modal. Triggered by "Contact Us" or "Partner With Us" buttons.

### 3. Dual Device Mode

- **Desktop:** Hover states on interactive elements. Cursor pointers.
- **Mobile:** Touch targets minimum 44px. Full-screen overlay menu.

## Project Structure

```
/src
  /app              # Next.js App Router
  /components
    /ui             # Reusable primitives (Buttons, Inputs, Modals)
    /layout         # Header, Footer, navigation
    /sections       # Page specific sections (Hero, TeamGrid)
  /data             # team.json, products.json, services.json, gallery.json
  /lib
    utils.ts        # CN and helper functions
  /public
    DEHYCrops_logo.png   # Brand logo
    /images         # Optimized WebP images
  /styles
    globals.css     # Global styles & font definitions
```

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/your-org/dehy-crops.git
cd dehy-crops
```

2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Troubleshooting

### ChunkLoadError (Loading chunk failed / timeout)

If you see `ChunkLoadError: Loading chunk app/layout failed`, try:

1. Stop the dev server (Ctrl+C)
2. Delete the `.next` folder: `Remove-Item -Recurse -Force .next` (PowerShell) or `rm -rf .next`
3. Run `npm install` to ensure dependencies are up to date
4. Run `npm run dev` again

If the issue persists, try running a production build and serve: `npm run build && npm run start`

### Blank pages

Ensure the dev server is running and there are no console errors. If ChunkLoadError occurs, the app may fail to load entirely.

## Content Data

- **Team Data:** `src/data/team.json`
- **Products:** `src/data/products.json`
- **Services:** `src/data/services.json`
- **Gallery:** `src/data/gallery.json`

---

Created for Dehy Crops.
