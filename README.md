# FightIQ

## 1. Project Title
FightIQ - AI-powered MMA analytics web app

## 2. Short Description
FightIQ is a web application for exploring MMA fighters, events, rankings, and head-to-head comparisons in a clean analytics-style interface.
The current version is built with mock data and is focused on frontend product quality, UI architecture, and typed data modeling.

## 3. Current Features
- Browse fighters with search and combined filters (promotion + division)
- View fighter detail pages with records and key stats
- Compare two fighters side-by-side using core performance metrics
- View rankings pages for UFC and ONE Championship with tab filters
- Explore events and match records through dedicated pages
- Responsive layout with reusable UI components and image fallbacks

## 4. Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React
- Mock data files for fighters, events, matches, and rankings

## 5. Screenshots
> Add screenshots after UI polishing and final pass.

- Home page: `docs/screenshots/home.png` (placeholder)
- Fighters page: `docs/screenshots/fighters.png` (placeholder)
- Compare page: `docs/screenshots/compare.png` (placeholder)
- Rankings page: `docs/screenshots/rankings.png` (placeholder)

## 6. Current Status
FightIQ is currently in active development.

- Data source: **Mock data only**
- Backend: Not connected yet
- AI integration: Not connected yet

Planned next integrations:
- Supabase (database + backend workflows)
- OpenAI (analytics summaries, matchup insights, and future prediction workflows)

## 7. Roadmap
- [x] Core multi-page frontend (fighters, events, matches)
- [x] Fighter search and filter experience
- [x] Compare page UI with key stat rows
- [x] Rankings page UI with UFC/ONE tabs
- [ ] Supabase schema and API integration
- [ ] Authentication and user profiles
- [ ] OpenAI-powered insight generation
- [ ] Historical trends and richer visual analytics

## 8. How to Run Locally
```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev

# 3) Optional checks
npm run lint
npm run build
```

Then open `http://localhost:3000`.

## 9. What I Learned
- How to structure a typed frontend project for scale using Next.js App Router
- How to design reusable components that keep UI consistent across pages
- How to build search/filter UX that combines multiple criteria cleanly
- How to keep development moving with realistic mock data before backend integration
- How to improve reliability/performance using local image assets and fallback handling

## 10. Future Plans
- Connect real data with Supabase
- Add OpenAI-powered fighter and matchup analysis
- Introduce user accounts, favorites, and custom watchlists
- Add deeper statistics, trend views, and event timeline insights
- Deploy with a production-ready data pipeline and monitoring

## 11. Author
**Krish Karki**

- GitHub: [Add your GitHub profile link]
- LinkedIn: [Add your LinkedIn profile link]
