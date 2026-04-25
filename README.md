# FightIQ - AI Powered MMA Fighter Analytics Platform

The premium MMA analytics platform for serious fight fans. Real-time fighter statistics, advanced analytics, and expert insights for UFC, ONE Championship, and more.

## 🥊 Features

- **Elite Fighter Database**: Browse 10+ real MMA fighters with complete statistics
- **AI-Powered Analytics**: Advanced fighter metrics including win percentage, promotion tracking, and style analysis
- **MMA Divisions**: Filter fighters by weight class (Flyweight to Heavyweight)
- **Live Events**: Track upcoming and completed combat events from top promotions
- **Match Records**: Comprehensive matchup history with results and performance data
- **Premium Dark Dashboard**: Sports analytics aesthetic inspired by UFC and ESPN
- **Real-Time Stats**: Fighter ratings, records, and promotional information
- **Fully Responsive**: Mobile-optimized interface for all devices

## 🥋 Included Real Fighters

- Islam Makhachev (UFC Lightweight)
- Jon Jones (UFC Heavyweight)
- Sean O'Malley (UFC Bantamweight)
- Alex Pereira (UFC Middleweight)
- Demetrious Johnson (ONE Championship Flyweight)
- Rodtang Jitmuangnon (ONE Championship Lightweight)
- Anatoly Malykhin (ONE Championship Heavyweight)
- Ilia Topuria (UFC Featherweight)
- Kamaru Usman (UFC Welterweight)
- Jiri Prochazka (UFC Light Heavyweight)

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router with Turbopack)
- **Language**: TypeScript 5+ (strict mode)
- **Styling**: Tailwind CSS 3.4+
- **UI Components**: Custom React components with premium styling
- **Images**: High-quality placeholder URLs for fighter headshots

## 🚀 Getting Started

### Development

```bash
# Start development server at http://localhost:3000
npm run dev
```

### Building

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📄 Pages

- **Home** (`/`): Hero section with top fighters and upcoming events
- **Fighters** (`/fighters`): Browse all fighters with division filtering
- **Fighter Detail** (`/fighters/[id]`): Complete fighter profile with stats and match history
- **Events** (`/events`): Filter events by status (Upcoming/Live/Completed)
- **Event Detail** (`/events/[id]`): Event details with all matchups
- **Matches** (`/matches`): Table view of all match records with results

## 🔌 API Endpoints

- `GET /api/fighters` - Get all fighters with stats
- `GET /api/events` - Get all events
- `GET /api/matches` - Get all match records

## 🧩 Components

### FighterCard
Premium card component showing:
- Fighter image with hover zoom
- Name and nickname
- Promotion badge (UFC/ONE Championship)
- Division badge
- Rating (★)
- Win percentage
- Record (W-L-D)
- Fighting style

### EventCard
Event display with:
- Event image
- Event name and location
- Date
- Match count
- Status badge

### Navigation
Gradient navigation bar with active route indicators

### Footer
Professional footer with links and copyright

## 🎨 Design System

### Colors
- **Primary**: Red (#dc2626)
- **Dark Background**: Slate (#0f172a)
- **Accents**: Blue, Green, Purple, Cyan

### Features
- Gradient backgrounds
- Dark premium aesthetic
- Hover animations
- Responsive design

## 📊 Supported MMA Divisions

Flyweight • Bantamweight • Featherweight • Lightweight • Welterweight • Middleweight • Light Heavyweight • Heavyweight

## 🏢 Promotions

UFC • ONE Championship • Bellator • PFL

## 🚀 Future Enhancements

- Real MMA API integration
- User authentication
- Match predictions with AI
- Betting odds integration
- Fighter comparison
- Real-time event updates
- Social features

## 📝 Notes

- All components use TypeScript strict mode
- Fully responsive mobile design
- Optimized image loading
- Dynamic routing for detail pages
- Easy backend integration with mock data

---

**FightIQ** - AI Powered MMA Fighter Analytics ⚡

Built with Next.js, React, TypeScript, and Tailwind CSS
