# Vidhi Joshi | Premium Space-Theme React Portfolio

A state-of-the-art, highly interactive, and production-ready **React + Vite + Tailwind CSS + Framer Motion** developer portfolio. Designed with premium high-end aesthetics (deep space theme, custom glassmorphic interfaces, neon accents) and hardware-accelerated animations while maintaining robust responsive support across all devices.

---

## 🚀 Live Demo & Deployment

The codebase is fully optimized, streamlined, and pre-configured for **instant zero-config deployment to Vercel** or Netlify.

### Local Setup & Development

To run the portfolio workspace locally on your system, execute the following commands in order:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   *The application will boot at `http://localhost:5173` with instant Hot Module Replacement (HMR).*

3. **Compile Production Bundle**:
   ```bash
   npm run build
   ```
   *Performs strict code optimizations, compiles assets, and exports a production-grade bundle to the `dist/` directory with zero build warnings.*

---

## 🎨 Design System & Premium Features

This portfolio is packed with recruiter-wowing micro-interactions and interactive assets:

- **Futuristic Boot Sequence**: A customized initial loading screen typing out environment initialization steps and displaying an interactive SVG circular progress bar before smoothly fading out.
- **Custom Trailing cursor**: A responsive cursor tracking system with inertia spring physics that scales up, glows, and adapts dynamically on hovering interactive triggers.
- **Interactive Canvas Particles**: A performant background particle starfield that drifts slowly and pulses automatically based on screen dimensions to maintain a beautiful deep-space atmosphere.
- **3D Parallax Tilt Cards**: Project elements that physically tilt in three-dimensional space following desktop mouse sweeps, utilizing Framer Motion's `useMotionValue` and custom spring dampeners.
- **Sticky Frosted Navigation**: A sticky header bar that dynamically changes height and adds deep glassmorphic drop-shadows when scrolling, coupled with active viewport intersection highlights and progress tracking.
- **Modular Timeline Node**: A vertical milestones map highlighting academic achievements (including C lexical foundations) and professional engineering accomplishments.
- **Glassmorphic Toasts**: A custom built-in Toast notification alert that slides up to report clipboard copy successes and message statuses without loading bloated packages.
- **Perfect Accessibility**: Seamless semantic markup, high-contrast text accessibility, proper ARIA tags, and full responsiveness across mobile, tablet, and widescreen layouts.

---

## 📂 Project Architecture

The workspace is structured cleanly as a production-grade React application, keeping personal university program files fully preserved in the root directory:

```text
c:\portfolio
├── assets/                    # Original static resource backups
├── public/
│   └── assets/                # Served optimized assets (images & CVs)
├── src/
│   ├── components/            # Reusable modular UI components
│   │   ├── CustomCursor.jsx   # Trailing Spring Cursor Core
│   │   ├── BackgroundParticles.jsx # Canvas cosmic starfield
│   │   ├── FuturisticLoader.jsx    # System boot sequence
│   │   ├── Navbar.jsx         # Sticky frosted navigation header
│   │   ├── Hero.jsx           # Animated role typewriters & rotating avatar
│   │   ├── About.jsx          # Glass Experience/Education grid widgets
│   │   ├── Skills.jsx         # Animated skill bars & stack lists
│   │   ├── Projects.jsx       # 3D interactive tilting cards with category tabs
│   │   ├── Timeline.jsx       # Vertical milestone journey
│   │   ├── Contact.jsx        # Glowing input forms & custom toast popups
│   │   └── Footer.jsx         # Navigation mapping & back-to-top scrolling
│   ├── App.jsx                # Core router wiring & orchestrations
│   ├── main.jsx               # React mount entry
│   └── index.css              # Custom font loads, scrollbars, and keyframes
├── tailwind.config.js         # Dark space palette & glowing neon custom tokens
├── postcss.config.js          # PostCSS processor rules
├── vite.config.js             # Vite compilers
├── package.json               # Package declarations
├── vidhi.c                    # Original preserved lexical programming program
├── vidhi.exe                  # Original preserved binary file
├── index.html.bak             # Original static portfolio backup
└── style.css.bak              # Original CSS backup
```

---

## 🛠️ Technology Stack

- **Core**: React 18+ (JavaScript XML)
- **Bundler**: Vite (ESM fast bundler)
- **Styling**: Tailwind CSS v3 (Utility classes) & PostCSS
- **Animations**: Framer Motion (Hardware-accelerated springs and transforms)
- **Icons**: Lucide React (Scalable clean vector badges)
- **Deployment Platform**: Vercel ready
