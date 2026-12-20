# The-Obsidian-Archive

# 🕯️ The Obsidian Archive

### *Where every mystery has a story, and every story leaves a trace.*

<p align="center">
  <em>An interactive dark academia experience blending Victorian detective fiction, enchanted archives, fantasy storytelling and immersive digital exploration.</em>
</p>

---

## ✦ About the Project

**The Obsidian Archive** is an experimental, interactive portfolio designed as a mysterious Victorian world where fantasy meets investigation.

Inspired by the atmosphere of dark academia, gothic libraries, detective mysteries and enchanted landscapes, the project transforms a traditional personal portfolio into an explorable digital universe.

Visitors are invited to step inside an ancient archive, uncover hidden stories, explore professional milestones, investigate case files and discover independent projects.

This is more than a portfolio.

It is a world waiting to be explored.

## 🗝️ The Concept

The experience unfolds across interconnected environments, each representing a different chapter of the archive.

| Location | Experience |
|---|---|
| The Grand Archive | Introduction and personal profile |
| The Investigation Room | Trust & Safety experience and investigations |
| The Nocturne Express | Career journey, one train carriage per chapter |
| The Alchemist's Laboratory | Independent projects and experiments |
| The Observatory | Skills, languages and contact information |

**🌐 Live:** [sindhu-m-valerie.github.io/The-Obsidian-Archive](https://sindhu-m-valerie.github.io/The-Obsidian-Archive/)

## 🔍 How to Play

The archive plays as a detective case. Every object you inspect is a clue — 28 are hidden across the five rooms.

- **Glowing markers** pulse until you inspect them, then settle into a red wax seal.
- **The case meter** at the top tracks your progress; open it to see the case board, with every clue you've found pinned by room.
- **A narrator's note** greets you in each room and points the way onward once a chamber is solved.
- **Seal the Archive** in the Observatory to see how much of the case you uncovered.
- **Short on time?** *Read the dossier* opens a plain one-page summary of experience, projects, skills and contact details.

Progress is kept in your browser only. The *Reduce motion* option keeps the game but stops the animation, and the rooms still work on devices that can't run 3D graphics.

## ✧ Design Philosophy

The visual direction combines:

- Dark academia aesthetics
- Victorian architecture and detective-inspired environments
- Gothic libraries and antique interiors
- Enchanted objects and subtle magical effects
- Cinematic lighting and atmospheric animation
- Illustrated environments with interactive 3D elements

**Visual palette**

- Obsidian Black
- Antique Walnut
- Aged Parchment
- Antique Gold
- Forest Moss

The experience aims to balance immersive storytelling with usability, accessibility and performance.

## ⚙️ Technology Stack

The project is being developed using:

| Technology | Purpose |
|---|---|
| React | Component-based application |
| Vite | Development server and build tooling |
| Three.js | 3D rendering |
| React Three Fiber | Declarative 3D environments |
| Drei | 3D scene utilities |
| GSAP | Cinematic transitions and animation |
| Tailwind CSS | Interface styling |
| Lucide React | Interface icons |
| Blender | Custom 3D assets (optional) |

## ✨ Features

- [x] Cinematic opening sequence
- [x] Five illustrated, interactive rooms
- [x] Detective game layer: 28 clues, case meter, case board and wax-seal stamps
- [x] Typewriter narrator notes and chapter title cards between rooms
- [x] Living artwork: pointer parallax, candlelight flicker and atmospheric particles
- [x] Investigation room with interactive case files
- [x] Railway career timeline
- [x] Project laboratory
- [x] Skills, languages and contact observatory
- [x] One-page dossier for recruiters
- [x] Responsive mobile layout
- [x] Reduced-motion support and a fallback for devices without WebGL
- [x] Code-split loading so the opening screen appears fast
- [ ] Ambient sound and optional sound effects

## 🏛️ Project Structure

```text
the-obsidian-archive/
│
├── public/
│   ├── assets/
│   │   ├── backgrounds/
│   │   ├── illustrations/
│   │   ├── textures/
│   │   └── audio/
│   │
│   ├── models/
│   └── fonts/
│
├── src/
│   ├── components/
│   ├── scenes/
│   ├── animations/
│   ├── data/
│   ├── hooks/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- GitHub account
- GitHub Codespaces or a local development environment

### Installation

Clone the repository:

```bash
git clone https://github.com/sindhu-M-Valerie/The-Obsidian-Archive.git
```

Navigate into the project:

```bash
cd The-Obsidian-Archive
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev -- --host 0.0.0.0
```

Open the forwarded development port to preview the application.

### Build for production

```bash
npm run build
```

The production-ready build will be generated in the `dist/` directory.

## 🧭 Development Roadmap

- ✅ **Phase I — The Foundation:** architecture, visual identity, opening sequence
- ✅ **Phase II — The Living Archive:** interactive objects, atmospheric animation
- ✅ **Phase III — The Investigation:** case files and professional experience
- ✅ **Phase IV — The Midnight Railway:** career timeline and transitions
- ✅ **Phase V — The Laboratory:** project showcases with live links
- ✅ **Phase VI — The Final Chapter:** observatory, contact, mobile, deployment
- ✅ **Phase VII — The Game:** clues, case board, narrator and dossier
- ⏳ **Next:** ambient sound

## 🕯️ Design Principles

1. Exploration should feel natural, not confusing.
2. Animation should enhance storytelling rather than obstruct navigation.
3. Every interactive object should have a meaningful purpose.
4. The experience should remain usable without sound.
5. Accessibility and reduced-motion preferences should be respected.
6. Performance should be prioritised across desktop and mobile devices.

## 📜 Inspiration

The project draws creative inspiration from:

- Dark academia and gothic architecture
- Victorian detective fiction
- Magical libraries and fantasy worlds
- Mystery-driven storytelling
- Interactive 3D environments and digital worlds

The implementation will use original artwork, assets and storytelling rather than reproducing protected franchise characters or materials.

## 🗝️ Project Status

**Status:** Live — all five rooms open and playable

Deployed automatically to GitHub Pages on every push to `main`. The archive keeps evolving; ambient sound is next.

---

<p align="center">
  <strong>THE OBSIDIAN ARCHIVE</strong>
  <br/>
  <em>Some doors are meant to remain closed. Others are waiting to be discovered.</em>
  <br/><br/>
  🕯️ Built with curiosity, code and a little bit of magic.
</p>
