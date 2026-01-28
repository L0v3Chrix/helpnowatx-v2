# Help Now ATX v2

**Real help. Right now. No judgment.**

A community-powered resource connecting people in need to 516+ verified resources in Austin and Travis County, Texas.

[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

---

## 🎯 Mission

Connect people in need to what they need, when they need it.

## ✨ Features

- **516+ Verified Resources** — Food, shelter, healthcare, recovery, legal, employment, transportation
- **Crisis-First Design** — 988 hotline and crisis text always visible
- **Mobile-Optimized** — Built for people accessing help on their phones
- **HFF Partnership** — Powered by Heart Forward Foundation with cross-platform integration
- **Quiz Matching** — Get personalized resource recommendations
- **Community Updates** — Submit new resources to keep the database current

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.6 (App Router)
- **React:** 19.2.3
- **Styling:** Tailwind CSS 4
- **Fonts:** Playfair Display + Inter (via next/font)
- **Design:** Heart Forward Foundation design system (dark theme)
- **Deployment:** Vercel

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/L0v3Chrix/helpnowatx-v2.git
cd helpnowatx-v2

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
helpnowatx-v2/
├── app/                    # Next.js App Router pages
│   ├── [category]/         # Dynamic category pages
│   ├── about/
│   ├── quiz/
│   ├── share/
│   ├── submit/
│   ├── support/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage
│   └── globals.css         # Design system tokens
├── components/
│   ├── CrisisRibbon.tsx    # Always-visible crisis hotline
│   ├── SiteHeader.tsx      # Navigation with HFF badge
│   ├── SiteFooter.tsx      # Footer with HFF cross-link
│   ├── CategoryCard.tsx    # Resource category cards
│   └── ResourceCard.tsx    # Individual resource display
├── data/
│   └── resources.json      # 516+ verified resources
├── lib/
│   └── resources.ts        # Data access functions
└── types/
    └── resource.ts         # TypeScript definitions
```

## 🎨 Design System

This site uses the Heart Forward Foundation design system:

- **Dark theme** with warm purple-charcoal background
- **Brand colors:** Plum (#5C3158), Ruby (#8B2D3A), Accent (#C42D44)
- **Typography:** Playfair Display (headings) + Inter (body)
- **Glass effects** for cards and surfaces

## 📊 Resource Categories

| Category | Resources | Color |
|----------|-----------|-------|
| Crisis | 7+ | Red |
| Food | 85+ | Emerald |
| Housing | 45+ | Indigo |
| Healthcare | 62+ | Sky |
| Recovery | 78+ | Purple |
| Legal | 34+ | Gray |
| Employment | 28+ | Fuchsia |
| Transportation | 15+ | Teal |

## 🔗 Cross-Platform Integration

Help Now ATX is integrated with Heart Forward Foundation:

- **HFF → Help Now ATX:** Floating widget + flip card options
- **Help Now ATX → HFF:** Footer badge, recovery page CTAs, scholarship eligibility links

All cross-links include UTM tracking for attribution.

## 🚨 Crisis Resources

Always visible at top of every page:
- **988** — Suicide & Crisis Lifeline
- **741741** — Crisis Text Line (text HOME)
- **512-472-4357** — Austin/Travis County Crisis Line

## 📈 Performance

- Lighthouse Performance: 90+
- Lighthouse Accessibility: 90+
- Static site generation for fast loads
- Mobile-first responsive design

## 🤝 Contributing

1. Submit resources via the [Submit page](/submit)
2. Report issues on GitHub
3. Share with someone who needs it

## 📄 License

Built for public good. Powered by Heart Forward Foundation.

---

**Live Site:** https://helpnowatx.org
**Built By:** Raize The Vibe + Claude Code
**Partnership:** Heart Forward Foundation
