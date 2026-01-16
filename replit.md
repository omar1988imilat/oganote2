# Exam Notes Hub

## Overview
A medical education resource hub for surgical revision notes. This is a React frontend application with comprehensive study materials covering anatomy, trauma, endocrine surgery, oncology, and more.

## Tech Stack
- React 18 with TypeScript
- Vite for bundling and development
- Tailwind CSS for styling
- shadcn/ui component library
- React Router for navigation
- TanStack React Query for data fetching

## Project Structure
```
src/
├── App.tsx          # Main app with routing
├── main.tsx         # Entry point
├── index.css        # Global styles and Tailwind
├── pages/           # Route components
│   ├── Index.tsx    # Home page
│   ├── NotesComplete.tsx  # Browse notes
│   ├── SearchIntegrated.tsx  # Search page
│   ├── About.tsx    # About page
│   └── NotFound.tsx # 404 page
├── components/ui/   # shadcn/ui components
├── hooks/           # Custom React hooks
├── lib/             # Utilities
└── assets/          # Static assets
```

## Routes
- `/` - Home page with category overview
- `/notes` - Browse all medical notes
- `/search` - Search functionality
- `/about` - About page

## Development
The app runs on port 5000 with Vite dev server:
```bash
npm run dev
```

## Deployment
Configured for static deployment. Build output goes to `dist/` folder:
```bash
npm run build
```

## Recent Changes
- January 15, 2026: Migrated from Lovable to Replit environment
  - Removed unused Supabase edge functions folder
  - Configured Vite for port 5000
  - Set up static deployment configuration
