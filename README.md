🍔 The Burger Lab — Crown Crunch
A cinematic burger-cafe website powered by scroll-driven storytelling.
Burger Lab is a modern restaurant website project featuring the Crown Crunch burger-cafe brand. It pairs a comic-inspired visual identity with an interactive burger showcase, scroll-synchronized video frames, product storytelling, and dedicated About and Menu pages.
<p align="center">
  <a href="https://the-burger-lab-two.vercel.app/"><strong>🌐 Live Website</strong></a>
  &nbsp; • &nbsp;
  <a href="https://github.com/Akshat-vishwakarm/the-burger-lab"><strong>💻 Source Code</strong></a>
</p>✨ Features
- Cinematic burger homepage with a pinned visual stage.
- Scroll-synchronized burger animation driven by a four-second timeline.
- Three story milestones at 0.0s, 2.0s, and 4.0s.
- Interactive timeline controls with previous/next arrow navigation and keyboard arrow-key support.
- Canvas-based video presentation using decoded frames when supported, with a native video fallback.
- About page with brand story, product philosophy, and cafe identity.
- Menu page with product cards, ingredient details, and ordering actions.
- Order modal for the featured burger and menu items.
- Smooth page transitions between Home, About, and Menu.
- Responsive layout for desktop and mobile.
🍔 Featured Product
Signature Double Crispy Chicken Burger — ₹499
The featured burger is described in the menu data with:
- Double crispy chicken patties
- Fresh lettuce
- Juicy tomatoes
- Melted cheddar cheese
- Signature sauce
Two patties. One legendary burger.
🧭 Pages
Page	Description
Home	Pinned burger showcase, scroll-driven story overlays, and timeline navigation
About	Crown Crunch story, brand pillars, and cafe identity
Menu	Burger listings, ingredient descriptions, and order actions


🎬 Homepage Timeline
The homepage maps scroll progress to a four-second visual timeline:
Milestone	Video timestamp	Story
01	0.0s	Meet the King — introduction
02	2.0s	Crunch. Layer. Repeat. — ingredients
03	4.0s	Bite Into Greatness — final product and ₹499 price


Use the on-screen arrow controls or keyboard ← / → keys to move between milestones.
🛠️ Tech Stack
- React 19 — UI components
- TypeScript — application typing
- Vite — development and production build tooling
- Tailwind CSS 4 — styling
- GSAP + ScrollTrigger — animation and scroll orchestration
- Lenis — smooth scrolling
- Lucide React — interface icons
- HTML Canvas, ImageBitmap, WebCodecs, and HTML5 Video fallback — video-frame rendering
🚀 Getting Started
Prerequisites
Install a Node.js version compatible with the Vite version used by this project, along with npm.
Install and run
git clone https://github.com/Akshat-vishwakarm/the-burger-lab.git
cd the-burger-lab
npm install
npm run dev
Open the local development URL printed by Vite.
Production build
npm run build
npm run preview
📁 Project Structure
the-burger-lab/
├── public/                  # Static assets and burger media
├── src/
│   ├── components/          # Shared UI, overlays, navigation, modal
│   ├── data/                # Menu and product data
│   ├── hooks/               # App router and burger video engine
│   ├── lib/                 # Timeline mapping and helpers
│   ├── pages/               # Home, About, and Menu pages
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
🎨 Visual Direction
The site uses a high-energy comic-book food-advertising style:
- Electric blue, vibrant yellow, orange, and white
- Bold condensed display typography
- Halftone and comic-grunge textures
- Large burger imagery and ingredient callouts
- Motion-led interactions and scroll storytelling
📌 Project Notes
- The repository/project is named Burger Lab; the restaurant identity used in the current UI is Crown Crunch.
- The featured burger is listed at ₹499.
- Other menu entries currently have placeholder pricing in the source data; update those values before presenting the menu as a finalized live price list.
- The homepage timeline is configured for four seconds, while the video engine also defines a media-duration fallback value. Check the final media frame boundary when adjusting the source video.
🔗 Links
- Live Website: https://the-burger-lab-two.vercel.app/
- GitHub Repository: https://github.com/Akshat-vishwakarm/the-burger-lab
Crown Crunch — Built for the love of bold flavours. 🍔
