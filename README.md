# Pixel-Motion Portfolio | Sabbella Laharika

A modern, high-performance personal portfolio built with Next.js for **Sabbella Laharika**, an **AI, Backend & Full-Stack Engineer** specializing in Multi-Agent AI Systems, RAG Pipelines, Event-Driven Architectures, and Scalable Full-Stack Platforms.

## 🚀 Live Demo
View the live project here: [https://sabbella-laharika-portfolio.vercel.app/](https://sabbella-laharika-portfolio.vercel.app/)

## ✨ Key Features
- **8 Featured Case Studies**: Interactive carousel with zoomable `.webp` architecture diagrams, Problem → Challenge → Outcome breakdowns, and live/GitHub links.
- **46-Repository Archive (`/projects`)**: Dedicated searchable archive with real-time keyword & tech-stack search, category filters, `Has Demo` filter, and a **Video Previews / Compact Cards** toggle (with embedded live preview for **MedEcho**).
- **Interactive Bento Skills Matrix**: Filterable technology stack (`All Stack`, `AI & Agents`, `Backend & Systems`, `Data & DevOps`) with brand icons and smooth Framer Motion transitions.
- **Performance & Accessibility**: Compressed `.webp` assets, Next.js `<Image>` with lazy loading, `@media (prefers-reduced-motion: reduce)` support, and Light/Dark + multi-accent theme switching.
- **Contact Integration**: EmailJS contact form alongside clickable links for Email, GitHub, LinkedIn, YouTube, Phone, and WhatsApp.

## 🛠️ Technology Stack
- **Framework**: Next.js 16 (App Router) & React 19
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React & React Icons
- **Contact Service**: EmailJS
- **Deployment**: Vercel

## 💻 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/SabbellaLaharika/pixel-motion-portfolio.git
   cd pixel-motion-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your EmailJS and personal details:
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   NEXT_PUBLIC_PERSONAL_EMAIL=your_email@example.com
   NEXT_PUBLIC_PERSONAL_GITHUB=your_github_url
   NEXT_PUBLIC_PERSONAL_LINKEDIN=your_linkedin_url
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the project:**
   Navigate to [http://localhost:3000](http://localhost:3000) (and [http://localhost:3000/projects](http://localhost:3000/projects) for the full 46-project archive).

## 🚀 Deployment on Vercel

1. Push your code to GitHub (`main` branch).
2. Import `pixel-motion-portfolio` into [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.local` in Vercel's **Environment Variables** settings.
4. Click **Deploy**.

## 📄 License
This project is for personal portfolio purposes. Feel free to use the structure as inspiration for your own work!
