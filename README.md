# 🌐 OPEXN - Virtual Exhibition Platform

OPEXN is a premium, immersive 3D virtual exhibition platform designed to provide a cinematic and interactive experience for visitors.

## ✨ Key Features
- 🎥 **Cinematic Camera**: Immersive camera transitions and guided tours using GSAP.
- 🎨 **High-End 3D Visuals**: Realistic textures, lighting, and post-processing (Bloom, DoF).
- 🏢 **Modular Zones**: Isolated virtual spaces including Hall 1-3, Seminar Hall, and Buyer Zone.
- 🤖 **Interactive Avatars**: AI-driven receptionists with Namaste greetings and text bubbles.
- ⚡ **Performance Optimized**: Built with Next.js and Three.js for smooth web performance.

## 🏗️ Architecture Overview

The project follows a modern, component-driven 3D web architecture:

```mermaid
graph TD
    A[Next.js App Router] --> B[Zustand State Management]
    A --> C[GSAP Animation Engine]
    B --> D[React Three Fiber Scene]
    D --> E[Three.js Postprocessing]
    D --> F[Modular Zone Components]
    F --> G[Stalls & Pavilions]
    F --> H[Interactive Nodes]
```

- **Frontend Framework**: Next.js 15 (App Router) for routing and SSR/SSG.
- **3D Engine**: React Three Fiber / Three.js for rendering the virtual environment.
- **State Management**: Zustand for global application and 3D scene state.
- **Animations**: GSAP for complex camera paths and UI transitions.
- **UI Components**: Tailwind CSS & Radix UI for clean, accessible interfaces.

## 🛠️ Tech Stack
- **Framework**: [Next.js](https://nextjs.org) ⚡
- **3D Rendering**: [Three.js](https://threejs.org) & [React Three Fiber](https://r3f.docs.pmnd.rs) 🧊
- **Animations**: [GSAP](https://gsap.com) & [Framer Motion](https://www.framer.com/motion/) 🎬
- **Styling**: [Tailwind CSS](https://tailwindcss.com) 🎨
- **State**: [Zustand](https://zustand-demo.pmnd.rs) 📦
- **Forms**: [React Hook Form](https://react-hook-form.com) & [Zod](https://zod.dev) ✅

## 📁 Project Structure
- `src/app`: Next.js App Router (pages and layouts)
- `src/components`: React components (Core UI & 3D elements)
- `src/components/examination-hall`: 3D specific modules and exhibition zones
- `src/lib`: Utility functions and helper scripts
- `src/store`: Zustand state definitions
- `public`: Static assets (textures, models, logos)

## 🚀 Getting Started

First, install dependencies:
```bash
npm install
# or
pnpm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
