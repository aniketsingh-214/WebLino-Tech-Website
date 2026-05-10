# Weblino — Software Solutions Landing Page

A modern, production-grade Next.js landing page for **Weblino**, a software solutions company.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Icons**: Lucide React
- **Fonts**: Syne (display) + Space Grotesk (body) via Google Fonts

## 📁 Project Structure

```
weblino/
├── app/
│   ├── layout.tsx       # Root layout with fonts & metadata
│   ├── page.tsx         # Main page (assembles all sections)
│   └── globals.css      # Global styles, animations, design tokens
├── components/
│   ├── Navbar.tsx       # Sticky navigation with mobile menu
│   ├── Hero.tsx         # Hero section with stats
│   ├── Services.tsx     # 8 service cards with images
│   ├── Products.tsx     # 3 product tiers with pricing
│   ├── About.tsx        # Company story & tech stack
│   ├── Process.tsx      # 4-step work process
│   ├── Testimonials.tsx # 6 client testimonials
│   ├── Contact.tsx      # Contact form + info
│   └── Footer.tsx       # Footer with links & newsletter
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🛠️ Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm start
```

## 📞 Contact Info Included

- **Phone**: 9079629797 | 85549 47633
- **Email**: Weblino@proton.me

## 🎨 Design Features

- **Dark theme** with glassmorphism effects
- **Gradient mesh** backgrounds with floating orbs
- **Smooth animations** on hover and scroll
- **Fully responsive** (mobile, tablet, desktop)
- **High-quality Unsplash images** throughout
- **Custom scrollbar** with gradient
- **Grid pattern** overlays for depth

## 📄 Sections

1. **Navbar** — Sticky with scroll effect, mobile hamburger
2. **Hero** — Full-screen with stats, floating cards, CTAs
3. **Services** — 8 service cards with images (Web Dev, Mobile, E-Commerce, Cloud, Analytics, Security, Custom Software, UI/UX)
4. **Products** — 3 packages (WebLaunch Pro, StoreKit, EnterpriseOS)
5. **About** — Company story, mission/vision, tech stack
6. **Process** — 4-step workflow
7. **Testimonials** — 6 client reviews
8. **Contact** — Form + contact info + business hours
9. **Footer** — Links, newsletter, legal

## 🚢 Deployment

Deploy easily to **Vercel**:

```bash
npx vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.
