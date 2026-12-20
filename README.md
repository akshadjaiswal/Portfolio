# 👋 Hi, I'm Akshad Jaiswal

**I turn people's headaches into shipped products.** That's the job, and I love it. 🙋🏻

**Software engineer** building AI products at [Erlin AI](https://erlin.ai), from LLM agents to the full-stack platform around them. Off the clock I freelance with early-stage founders and build side projects. My philosophy? **Ship small, learn fast, repeat.**

## What's This?

My personal portfolio built with Next.js. Projects auto-sync from GitHub because manually updating portfolios is so 2015.

**Live:** [akshad-work.vercel.app](https://akshad-work.vercel.app) 

## What's Inside

- **Projects sync from GitHub**: README parsing for descriptions, live URLs and tech stack, cached for an hour
- **Live "shipping" line**: today's and this week's GitHub contributions in the hero
- **GitHub activity**: profile card, stats, language split and contribution calendar
- **Spotify now playing**: what I'm listening to right now (or last)
- **Per-project SEO**: own title, canonical URL and generated OG image for every project page
- **Dark / light / system theme**, keyboard shortcuts (`h` home, `p` projects, `t` theme), reduced-motion support

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** + **Framer Motion**
- **TanStack Query** for client data, **Zustand** for theme state
- **next/og** for dynamic Open Graph images
- **Vercel** hosting with Analytics + Speed Insights
- Security headers (CSP, HSTS, frame protection) in `next.config.js`

## Quick Start

```bash
# Clone and install
git clone https://github.com/akshadjaiswal/Portfolio.git
cd Portfolio
npm install

# Set up environment
cp .env.local.example .env.local
# Add GITHUB_TOKEN (and Spotify keys if you want the widget)

# Run locally
npm run dev
# Open http://localhost:3000

# Checks
npm run lint
npx tsc --noEmit
npm run build
```

## Make It Yours

1. **Personal Info** - Edit `/lib/constants.ts` with your details
2. **Projects** - Update repos list in `/lib/data/projects.ts` (or let GitHub API do it)
3. **Experience** - Edit `/lib/data/experience.ts` with your work history
4. **Recommendations** - Edit `/lib/data/testimonials.ts`
5. **Styling** - Colors in `tailwind.config.js` and `/app/globals.css`
6. **New external host?** (script, image, embed) - add it to the CSP in `next.config.js`

## Connect

- **GitHub:** [@akshadjaiswal](https://github.com/akshadjaiswal)
- **LinkedIn:** [akshadsantoshjaiswal](https://linkedin.com/in/akshadsantoshjaiswal)
<!-- X account deactivated (Dec 2026)
- **Twitter/X:** [@akshad_999](https://x.com/akshad_999)
-->
- **Cal.com:** [Book a call](https://cal.com/akshad-jaiswal/15min)


## License

MIT - Feel free to fork, clone, and make it your own!
