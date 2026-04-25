# FightIQ Project Instructions

This is a Next.js TypeScript application with Tailwind CSS for a FightIQ platform.

## Project Setup Checklist

- [x] Created copilot-instructions.md file
- [x] Scaffolded Next.js project with TypeScript, Tailwind CSS, and app router
- [x] Installed all dependencies via create-next-app
- [x] Tailwind CSS pre-configured during scaffolding
- [x] Generated folder structure for pages, components, API routes, and mock data
- [x] Created pages, components, mock data, and API routes
- [x] Updated layout with Navigation and Footer components
- [x] Created comprehensive README.md documentation

## Project Structure

### Pages Created
- `/` - Home page with featured fighters and events
- `/fighters` - Fighters listing with filtering
- `/fighters/[id]` - Fighter detail page
- `/events` - Events listing with filtering
- `/events/[id]` - Event detail page
- `/matches` - Match records table

### Components Created
- `FighterCard` - Reusable fighter card component
- `EventCard` - Reusable event card component
- `Navigation` - Global navigation bar
- `Footer` - Global footer

### API Routes Created
- `GET /api/fighters` - Returns all fighters
- `GET /api/events` - Returns all events
- `GET /api/matches` - Returns all matches

### Mock Data Files
- `data/fighters.ts` - 5 sample fighters with full profiles
- `data/events.ts` - 3 upcoming/completed events
- `data/matches.ts` - 5 match records

### Types
- `app/types/index.ts` - Fighter, Event, Match, and User interfaces

## Development Guidelines

- TypeScript strict mode enabled
- Next.js 14+ app router with latest features
- Tailwind CSS for utility-first styling
- All components use `'use client'` for interactivity
- Mock data in separate files for easy replacement with real API calls
- Responsive design with mobile-first approach

## Getting Started

### Development Server
```bash
npm run dev
# Open http://localhost:3000
```

### Build
```bash
npm run build
npm start
```

## Next Steps

1. Add placeholder images to `public/images/`
2. Connect to real backend API or database
3. Add user authentication
4. Implement search and advanced filtering
5. Add favorites/bookmarking functionality
6. Set up CI/CD pipeline

## Technology Stack

- Next.js 14+ (App Router)
- React 19+
- TypeScript 5+ (strict mode)
- Tailwind CSS 3.4+
- PostCSS 8+
- ESLint

## Notes

- All mock data can be easily replaced with real API calls
- Components are fully typed with TypeScript interfaces
- Responsive design works on mobile, tablet, and desktop
- Navigation and filtering implemented for all listing pages
- Detail pages fully functional with mock data relationships
