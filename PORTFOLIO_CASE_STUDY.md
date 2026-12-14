# Somya Temani — UI/UX Portfolio Case Study & Design System Specification

> **Project Type:** Personal UI/UX Designer Portfolio Website  
> **Designer & Developer:** Somya Temani  
> **Live Production URL:** https://somya-temani-portfolio.vercel.app  
> **Repository:** https://github.com/Somya-Temani/Portfolio (`main`)  
> **Tech Stack:** React 19 • Vite 6 • Tailwind CSS v4 • Framer Motion 12 • Lucide React • Vercel  

---

## 1. Executive Summary & Design Challenge

### The Objective
Create a modern, editorial, Gen-Z-friendly UI/UX portfolio website for **Somya Temani** that presents product thinking, visual hierarchy, interactive prototyping skill, and frontend execution in one cohesive experience.

### Core Challenges Solved
1. **Standing Out Beyond Static Grids:** Replaced generic card grids with interactive storytelling—scroll-driven word illumination, a playing-card hand fan for UX field notes, tactile studio artifact tokens, and live interactive UI experiments inside an on-page Design Lab (`/ SANDBOX`).
2. **Bridging Design & Frontend Execution:** Demonstrated technical craft directly inside the portfolio through cursor-tracking spotlights, spring physics, CSS custom masks, responsive breakpoint reflow demos, and interactive token controls.
3. **Cross-Device Consistency:** Tuned viewport sizing (`svh` / `dvh`), touch hover safety (`@media (hover: hover)`), scaled scroll-fan geometry (`320px` phones through `1280px+` desktops), and scrollable modals so no layout clips or breaks on any screen.

---

## 2. Information Architecture & User Flow

The site flows as an intentional single-page narrative anchored by a sticky architectural top navbar and a right-edge section indicator rail (`xl` viewports):

| Order | Section ID | Display Label | Purpose |
| :--- | :--- | :--- | :--- |
| `00` | *(Overlay)* | `Preloader` | 2.2s animated designer introduction (`Somya Temani` + UX status lines + progress bar) |
| `01` | `#hero-banner` | `Intro` (`hero-banner`) | Monochrome portrait, handwritten blush note card, rotating role ticker, CTA & skills marquee |
| `02` | `#ethos` | `Ethos` (`ethos`) | Sticky scroll-paced word-by-word reveal of core UI/UX ethos statement |
| `03` | `#selected-work` | `/ SHOWCASE` | Filterable UI/UX case studies (`ElectroGlobal`, `Seaso`, `VisionTalk`, `Hotel Encyclo`) + Case Study Modal |
| `04` | `#digests` | `/ DIGESTS` | 6 UX field note cards fanning out like a hand of playing cards + Digest Reader Modal |
| `05` | `#cabinet` | `/ CABINET` | Interactive 6-discipline skill switcher paired with a tilt-to-align editorial preview card |
| `06` | `#approach` | `Approach` (`approach`) | Centered sticky scroll-reveal statement bridging visual craft & clarity |
| `07` | `#tokens-of-self` | `Tokens of Taste` | Scroll-driven spread of 6 studio artifact photographs around a centered typographic badge |
| `08` | `#side-quests` | `/ SANDBOX` | Split-screen interactive Design Lab with 4 live interactive UI/UX experiments |
| `09` | `#about` | `About` (`about`) | High-contrast off-white (`#F5F5F5`) editorial reflection band + portrait + bio CTA |
| `10` | `#contact` | `Connect` (`contact`) | Conversational dark footer (`coffee? chai? conversations!`), direct email copy, social links & Gmail Composer Modal |

---

## 3. Color Palette & Surface Token System

The interface relies on a **dark obsidian studio monochrome base** punctuated by **signal crimson (`#FF0000`)** for active states and **blush pink (`#FADADD`)** for human warmth and handwritten personality, flipping to an **off-white gallery band (`#F5F5F5`)** near the close for editorial contrast.

### Primary & Surface Colors
| Token / Role | Hex Value | Usage |
| :--- | :--- | :--- |
| **Canvas Obsidian** | `#080808` | Primary page background (`html`, `body`, Hero, Footer, Modal inner wells) |
| **Deep Charcoal** | `#0A0A0A` | Digest SVG/CSS diagram interior frames |
| **Rail Surface** | `#0B0B0B` | Left craft switcher column in `/ SANDBOX` |
| **Card Surface Dark** | `#0D0D0D` | Showcase card footer, Hand-fan Digest cards, Modal containers |
| **Stage Surface** | `#0E0E0E` | Showcase visual backdrop, `/ SANDBOX` live studio canvas |
| **Elevated Card Base** | `#111111` | `.ref-card` default background, Navbar glass base, Hero anchor pill |
| **Active Module Dark** | `#121212` | Active module highlight inside `/ SANDBOX` |
| **Tile Fallback** | `#141414` | Preloader avatar well, Token tile base, Hero studio object cards |
| **Studio Accent Box** | `#171717` | Floating monochrome tool cards (`Laptop`, `PenTool`, `BookOpen`) in Hero |
| **Gallery Light Band** | `#F5F5F5` | Primary off-white foreground text & `#about` section light background |

### Accent, Contrast & Semantic Colors
| Token / Role | Hex Value | Usage |
| :--- | :--- | :--- |
| **Signal Crimson (Primary Accent)** | `#FF0000` | Progress bar, monogram `st`, active indicators, filter pills, CTAs, section tags, selection highlight |
| **Crimson Hover / Editorial Red** | `#D90000` | Hover state for `RESUME` CTA & handwritten quote color on `#F5F5F5` light `#about` background |
| **Blush Pink (Secondary Warmth)** | `#FADADD` | Handwritten Hero note card, hover card titles, TL;DR Digest callout card, active lab accents |
| **Pure White Highlight** | `#FFFFFF` | Display headings, active links, hover CTA inversion, `/ CABINET` preview card |
| **Case Study Modal Accents** | `#85EE00`, `#DAC5A7`, `#050505` | Active tab indicator (`#85EE00`), category/meta chips (`#DAC5A7`), modal nested panels (`#050505`) |

### Opacity & Utility Scales
- **Primary Body Copy:** `text-white/85`, `text-white/80`, `text-white/75`
- **Muted / Supporting Copy:** `text-white/60`, `text-white/55`, `text-white/45`
- **Hairline Structural Borders:** `border-white/10`, `border-white/12`, `border-white/15`, `border-white/20`
- **Active Borders & Spotlights:** `border-[#FF0000]/65`, `border-[#FF0000]/70`, radial spotlight `rgba(255, 0, 0, 0.11)` – `rgba(255, 0, 0, 0.14)`
- **Portrait Gradient Fade:** `bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent`

---

## 4. Typography System & Scale

Fonts are loaded via Google Fonts in `index.html` and mapped to Tailwind CSS v4 `@theme` variables in `src/index.css`:

| CSS Variable | Font Family | Loaded Weights | Primary Role |
| :--- | :--- | :--- | :--- |
| `--font-display` | **Host Grotesk** (`sans-serif`) | `400, 500, 600, 700, 800` + `400 italic` | Hero name, section titles, ethos statements, card titles, modal headers |
| `--font-sans` | **Host Grotesk** (`sans-serif`) | `400, 500, 600` | Body paragraphs, descriptions, bullet lists, form fields |
| `--font-mono` | **JetBrains Mono** (`monospace`) | `400, 500, 600` | Micro-metadata, numbered kickers (`01 //`), buttons, navigation links, code readouts |
| `--font-hand` | **Caveat** (`cursive`) | `500, 600, 700` | Hero blush note card & `#about` handwritten editorial quote |
| *(Fallback Serif)* | System Serif (`font-serif italic`) | Italic | Sub-kickers under `/ SHOWCASE`, `/ DIGESTS`, `/ CABINET`, `/ SANDBOX`, and `Tokens of Taste` |

### Typographic Hierarchy Scale
| Element | Classes | Size (`Mobile -> Desktop`) | Tracking / Leading |
| :--- | :--- | :--- | :--- |
| **Footer Mega Headline** | `font-display font-bold` | `32px` -> `60px` (`sm`) -> `90px` (`lg`) | `tracking-tight leading-[1.04]` |
| **Hero Display Name** | `font-display font-bold` | `38px` -> `72px` (`sm`) -> `82px` (`lg`) | `tracking-tight leading-none` |
| **Tokens Center Title** | `font-display font-bold` | `30px` (`text-3xl`) -> `60px` (`sm`) -> `72px` (`lg`) | `tracking-tight leading-[0.95]` |
| **Ethos / Approach Statements** | `font-display font-medium` | `26px` -> `48px` (`sm`) -> `54px` (`lg`) | `tracking-tight leading-[1.18] -> leading-[1.15]` |
| **Section Headings (`/ SHOWCASE`, etc.)** | `font-display font-bold` | `30px` (`text-3xl`) -> `48px` (`sm`) | `tracking-[0.06em]` |
| **Cabinet Discipline List** | `font-display font-bold` | `20px` (`text-xl`) -> `30px` (`sm`) -> `36px` (`lg`) | `tracking-tight` |
| **Handwritten Note / Quote** | `font-hand` | `14px–18px` (Hero) / `24px–36px` (`#about`) | `leading-tight` / `leading-snug` |
| **Micro-Tags & Badges** | `font-mono` | `9px–11px` | `tracking-[0.14em]` to `tracking-[0.35em]` uppercase |

---

## 5. Component Styling, Surfaces & Visual Patterns

### Surface Primitives (`src/index.css`)
- **Architectural Sharp Corners:** Almost all primary cards, navbars, buttons, and filter pills intentionally use crisp `0px` architectural corners (`border: 1px solid rgba(255, 255, 255, 0.1)`) contrasted selectively with rounded pills (`rounded-full`) for anchor triggers, tags, and dots.
- **`.ref-card` Utility:** `#111111` surface with `1px` `rgba(255, 255, 255, 0.1)` border and cubic-bezier hover lift (`translateY(-4px)` + `rgba(255, 0, 0, 0.6)` border), wrapped inside `@media (hover: hover)` so touch taps never freeze in hover state.
- **Custom Scrollbar:** `8px` dark track (`#080808`), `#262626` rounded pill thumb turning `#FF0000` on hover.
- **Editorial Portrait Treatment:** Monochrome filter (`grayscale contrast-[1.18] brightness-95`), `object-top` framing, radial CSS mask (`radial-gradient(ellipse 76% 80% at 50% 42%, black 52%, transparent 98%)`), and bottom dark gradient fade so the portrait melts seamlessly into `#080808`.
- **Custom Favicon:** `public/favicon.png` (`128×128` transparent circular crop of `somya-portrait.jpg` in original full color with no border).

---

## 6. Complete Text & Copywriting Inventory

### Global Metadata & Personal Identity (`src/data/portfolioData.js`)
- **Page `<title>`:** `Somya Temani — UI/UX Designer`
- **Name:** `Somya Temani`
- **Monogram:** `st`
- **Spaced Rotating Hero Roles:** `D E S I G N E R` • `R E S E A R C H E R` • `P R O T O T Y P E R` • `D E V E L O P E R`
- **Hero Note Card:** `UI/UX Designer` / `Interactive Prototypes`
- **Hero Subtitle:** `Crafting intuitive digital experiences from wireframe to code.`
- **Hero Anchor Pill:** `SKILLS & SELECTED WORK`
- **Marquee Items:** `FIGMA` • `ADOBE XD` • `WIREFRAMING` • `USER FLOWS` • `E-COMMERCE UX` • `PROTOTYPING` • `HTML / CSS / JS`
- **Metadata Strip (`#ethos`):** `+ MY ETHOS` | `(somyatemani ©2026)` | `(UI/UX • FIGMA • FRONTEND)`
- **Navbar Links:** `ABOUT` (`#about`) • `WORK` (`#selected-work`) • `LOGS` (`#digests`) • `CABINET` (`#cabinet`) • `SANDBOX` (`#side-quests`) + `RESUME` button

### Preloader Rotating Copy (`Preloader.jsx`)
1. `Aligning pixels to the 8pt grid...`
2. `Making the button 2px cleaner...`
3. `Blaming the developers for it instead...`
4. `Polishing micro-interactions...`

### Editorial Statements
- **Ethos Statement (`#ethos`):** *"Rooted in Empathy, Shaped by Systems. I design interfaces that feel intuitive, tactile, & effortlessly human."*
- **Approach Statement (`#approach`):** *"Clarity is my compass. I design beyond pixels to simplify complex journeys, turning every interaction into a natural next step."*
- **Tokens Section (`#tokens-of-self`):** *"what I carry beyond the grid"* — **`Tokens of Taste`**
- **About Light Lead (`#about`):** *"Every product begins with a real user need—translating research and wireframes into responsive interfaces that feel effortless."*
- **About Handwritten Quote (`PROFILE.lightQuote`):** *"From early sketches in Figma to interactive front-end builds, I obsess over small details that make digital journeys memorable."*
- **About Bio (`PROFILE.aboutShort`):** *"I'm Somya Temani—a UI/UX Designer blending user research, design systems, and clean HTML/CSS/JS execution across e-commerce and web products."*
- **Footer Headline (`#contact`):** `coffee? chai? conversations!`
- **Footer Credit:** `MADE WITH CAFFEINE, PIXELS & CURIOSITY • SOMYA TEMANI ©2026`
- **Contact & Profiles:** `somyatemani@gmail.com` • `+91 95490-59076` • LinkedIn (`linkedin.com/in/somya-temani/`) • Dribbble (`dribbble.com/somya-temani`) • Behance (`behance.net/somyatemani`) • GitHub (`github.com/Somya-Temani`)

### `/ SHOWCASE` Case Studies (`CASE_STUDIES`)
Filter tabs: `ALL` • `E-COMMERCE UI/UX` • `UI/UX + FRONTEND` • `SPATIAL INTERACTIONS` • `WEB APP • HTML/CSS/JS`

1. **ElectroGlobal (`2026` — `E-COMMERCE UI/UX`)**
   - *Subtitle:* `E-Commerce Platform Redesign & Responsive Checkout UX`
   - *Summary:* Contributing to the redesign of an e-commerce platform across landing, product, and checkout flows for desktop, tablet, and mobile consistency.
   - *Metrics:* `3 Devices` (`Desktop • Tab • Mobile`) | `End-to-End` (`Landing to Checkout`) | `Figma` (`High-Fidelity System`)
2. **Seaso (`2026` — `UI/UX + FRONTEND`)**
   - *Subtitle:* `User-Centric E-Commerce Web Experience & Frontend`
   - *Summary:* Designed and delivered a user-centric e-commerce platform—taking requirements from Figma wireframes and user flows directly into responsive frontend code.
   - *Metrics:* `0 → 1` (`Wireframe to Code`) | `100%` (`Responsive Breakpoints`) | `Live` (`Production Delivery`)
3. **VisionTalk (`2025` — `SPATIAL INTERACTIONS`)**
   - *Subtitle:* `AR/VR Immersive Chat App Prototype & Dashboard`
   - *Summary:* Designed an AR/VR chat application prototype featuring interactive dashboards, spatial chat screens, secure login, and role-based access flows.
   - *Metrics:* `AR/VR` (`Spatial Chat UX`) | `RBAC` (`Role-Based Access`) | `Figma` (`Dynamic Prototype`)
4. **Hotel Encyclo (`2024` — `WEB APP • HTML/CSS/JS`)**
   - *Subtitle:* `Dynamic Hotel Discovery Directory & Auth Web App`
   - *Summary:* Built a dynamic hotel discovery website allowing users to explore detailed listings—amenities, ratings, and location—backed by user authentication.
   - *Metrics:* `Full UI` (`HTML / CSS / JS`) | `Auth Flow` (`Secure Login Page`) | `Dynamic` (`Interactive Listings`)

### `/ DIGESTS` UX Field Notes (`DIGESTS`)
1. **CHECKOUT FLOWS (`3 MIN READ` — `DESIGN RESEARCH`)**: *Designing Frictionless E-Commerce Journeys* — `"Every extra field or surprise fee between product detail and payment breaks user momentum—clarity wins conversions."`
2. **VISIONTALK AR/VR (`4 MIN READ` — `UI/UX PROTOTYPE`)**: *Immersive Spatial Chat & Role-Based Access* — `"In AR/VR spaces, reusable UI components and clear permission states prevent cognitive overload."`
3. **HOTEL ENCYCLO (`3 MIN READ` — `HTML • CSS • JS`)**: *Dynamic Directory + Authentication UI* — `"Information-heavy travel directories feel effortless when ratings, amenities, and location share a scannable card grid."`
4. **RESPONSIVE GRIDS (`2 MIN READ` — `DESIGN SYSTEMS`)**: *Desktop, Tablet & Mobile UI Consistency* — `"Consistent spacing tokens and breakpoint rules make developer handoff predictable across every screen size."`
5. **MICROSOFT UX (`2 MIN READ` — `CERTIFICATION • 2025`)**: *Foundations of UX & Design Thinking* — `"Design thinking starts with framing the right human problem before opening Figma."`
6. **GENERATIVE AI (`2 MIN READ` — `LINKEDIN • 2024`)**: *AI-Assisted Research & Ideation Workflows* — `"AI accelerates early research synthesis and copy exploration—leaving more time for human judgment and craft."`

### `/ CABINET` Capabilities (`CABINET_ITEMS`)
`SINCE 2024 — PRESENT`:
- **WEB DESIGN** — *Responsive Web Experiences* (`Landing Pages`, `Grid Systems`, `HTML / CSS`)
- **MOBILE UI DESIGN** — *Touch-First Mobile Flows* (`iOS & Android`, `Figma Components`, `Micro-UX`)
- **UX RESEARCH** — *Competitor & User Insights* (`Competitor Audit`, `User Flows`, `Wireframing`)
- **E-COMMERCE UX** — *Product Discovery to Checkout* (`PDP Design`, `Cart & Checkout`, `Conversion`)
- **PROTOTYPING** — *Interactive Figma Demos* (`Figma Prototypes`, `AR/VR Flows`, `Interaction`)
- **FRONTEND DEV** — *Design-to-Code Execution* (`HTML5 / CSS3`, `JavaScript`, `GitHub / VS Code`)

### `/ SANDBOX` Interactive Craft Modules (`SANDBOX_MOMENTS` + Live Labs)
1. `01 // WIREFRAMING` (`Lo-Fi -> Hi-Fi Morph`): **Deconstructing complexity** is my favourite warm-up — turning raw ideas into wireframes & user flows that hold clarity.
2. `02 // RESPONSIVE UI` (`Breakpoint Reflow`): **Finding the right layout & flow,** across desktop, tablet, and mobile breakpoints without losing visual balance.
3. `03 // FIGMA + CODE` (`Live Token Studio`): **My foundation is built on bridging design & code:** prototyping in Figma and shipping clean HTML, CSS & JavaScript interfaces.
4. `04 // DESIGN THINKING` (`UX Friction Audit`): **Reminding myself** that great interfaces still start with empathy, user research, and a curious sketchbook.

---

## 7. Motion, Scroll Choreography & Interactivity Specs

| Feature | Implementation Detail | Technical Values |
| :--- | :--- | :--- |
| **Top Scroll Progress Bar** | `useScroll()` + `useSpring()` scaled on X-axis (`scaleX`) | `h-[3px] bg-[#FF0000]`, `stiffness: 180`, `damping: 26` |
| **Ethos & Approach Word Reveal** | Sticky `100svh` inside scroll container; each word maps opacity `[0.16, 1]` | `offset: ["start 0.25", "end 0.85"]`, `useSpring` (`stiffness: 95`, `damping: 26`) |
| **Showcase Card Hover (`WorkSection`)** | Resting `±1.25°` tilt (`sm+`) springs to upright (`0°`), lifts `-12px`, `scale: 1.02`, red corner brackets + sweeping sheen + pointer-tracking spotlight | `type: "spring"`, `stiffness: 320`, `damping: 24`; `radial-gradient(360px circle, rgba(255,0,0,0.14))` |
| **Digests Hand-of-Cards Fan** | 6 cards (`offset = idx - 2.5`) pivot around `bottom center`; outer `motion.div` holds scroll transforms while inner `motion.button` animates hover pull-up (`y: -28`, `scale: 1.06`) | Scroll spread `[0.05, 0.78]`: `x = offset * 142` (`116` on `lg`), `y = offset² * 10`, `rotate = offset * 7.2°` |
| **Cabinet Card Align** | Active category cross-fades card (`AnimatePresence mode="wait"`) resting at `rotate: -2°` and snapping to `rotate: 0°` on hover | `stiffness: 260`, `damping: 22` |
| **Tokens of Taste Scroll Spread** | 6 photographic artifact tiles scale `[0.42, 1]` and spread smoothly across `h-[160vh] sm:h-[185vh]` without `opacity: 0` fading | `fromX` / `fromY` scaled by `0.42×` on mobile (`< 640px`) inside `overflow-x-clip` |
| **Sandbox Craft Switcher** | Clicking any rail card slides `layoutId="sandbox-active-rail"` & swaps 4 live mini-apps (`Fidelity Slider`, `375/768/1280 Layout Reflow`, `Radius + Theme Token Inspector`, `Before/After Metrics`) | `AnimatePresence mode="wait"` + `motion.div layout` spring reflow |
| **Modals & Keyboard Shortcuts** | `Escape` closes all modals (`CaseStudy`, `Digest`, `Resume`, `Email`); `ArrowLeft`/`ArrowRight` step through Digest logs | Locks `document.body.style.overflow = "hidden"` while open |

---

## 8. Responsive Strategy Across Viewports

| Device Tier | Viewport Range | Key Adaptations |
| :--- | :--- | :--- |
| **Small & Standard Mobile** | `320px – 639px` | Mobile drawer menu (`max-h-[calc(100dvh-6rem)]`), compact Hero portrait stage (`w-64`), smaller `h1` (`38px`) & footer display headline (`32px`), flat `0°` Showcase cards (`max-sm:!transform-none`), always-visible `OPEN CASE STUDY ↗` badge, `grid-cols-1` Digests cards, `0.42×` spread factor on `w-24` Token tiles, `@media (hover: hover)` hover guard |
| **Tablet Portrait** | `640px – 1023px` | 2-column Showcase & Digests grids (`sm:grid-cols-2`), `h-[185vh]` scroll stages, `w-44` Token tiles, desktop inline navbar at `md` (`768px+`) |
| **Tablet Landscape & Laptop** | `1024px – 1279px` (`lg`) | Tighter playing-card fan (`w-[204px]`, `116px` step, `±6.2° × 2.5`) fits cleanly inside container width; 2-column Bento `/ SANDBOX` studio splits (`5 / 7` cols) |
| **Desktop & Wide Monitors** | `1280px+` (`xl`) | Right-edge floating Section Scroll Indicator rail (`aside`), full-spread `236px` Digest hand fan (`142px` step, `±7.2° × 2.5`), `w-56` Token tiles |

---

## 9. Project File Structure & Asset Inventory

```text
c:\Users\acer\OneDrive\Desktop\Somya Temani\
├── index.html                  # Document shell, Google Fonts, circular favicon
├── package.json                # Dependencies (React 19, Vite 6, Tailwind v4, Framer Motion 12, Lucide)
├── vercel.json                 # Vercel Vite framework config & SPA rewrite rules
├── .gitignore                  # Excludes node_modules, dist, env & local files
├── public/
│   ├── favicon.png             # 128x128 round borderless full-color portrait icon
│   └── images/
│       ├── somya-portrait.jpg  # Primary studio portrait (Hero + About + Favicon source)
│       ├── showcase-electroglobal.jpg
│       ├── showcase-seaso.jpg
│       ├── showcase-visiontalk.jpg
│       ├── showcase-hotelencyclo.jpg
│       └── tokens/
│           ├── token-1.jpg     # Dot-grid UI wireframe sketchbook & metal pen
│           ├── token-2.jpg     # Digital stylus on pixel-grid glass tablet
│           ├── token-3.jpg     # Obsidian / Blush / Crimson paper swatches
│           ├── token-4.jpg     # Charcoal ceramic chai cup & brass spoon
│           ├── token-5.jpg     # Mechanical keycaps with red key & aluminum dial
│           └── token-6.jpg     # Classic brushed silver & black 35mm analog camera lens
└── src/
    ├── index.css               # @theme font variables, .ref-card, marquee keyframes, scrollbar
    ├── main.jsx                # React root entry
    ├── App.jsx                 # Page orchestrator, scroll tracker, section indicator, modal states
    ├── data/portfolioData.js   # Structured copy, case studies, digests, cabinet, sandbox items
    └── components/
        ├── Preloader.jsx       # Intro avatar & rotating UX micro-messages + progress bar
        ├── Navbar.jsx          # Floating architectural nav pill + mobile drawer
        ├── Hero.jsx            # Studio portrait, floating objects, pink note card & marquee
        ├── WordRevealSection.jsx
        ├── WorkSection.jsx     # / SHOWCASE with cursor spotlight & corner-bracket animations
        ├── DigestsCabinetSection.jsx
        ├── TokensOfSelfSection.jsx
        ├── SideQuestsSection.jsx
        ├── ContactFooter.jsx   # #about contrast section + #contact footer + Gmail modal
        ├── CaseStudyModal.jsx  # 4-tab interactive project breakdown modal
        └── ResumeModal.jsx     # CV summary modal
```

---

## 10. Build Verification & Production Deployment

- **Vite Production Build (`npm.cmd run build`):** Built `2003` modules cleanly (`dist/index.html` `1.02 kB`, CSS `56.76 kB`, JS `467.97 kB`, exit code `0`).
- **Vercel Deployment (`somya-temani-portfolio`):** Linked to `github.com/Somya-Temani/Portfolio` (`main`), serving live in production at **https://somya-temani-portfolio.vercel.app**.
