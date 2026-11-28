# MediaHub

MediaHub is a responsive media discovery interface for browsing videos, books,
music, and news in one place. It includes category filters, search, sorting,
rating filters, grid and list views, media preview modals, and prototype
sign-in and sign-up flows.

## Features

- Search across titles, authors, and tags
- Filter content by video, book, music, and news categories
- Sort by popularity, newest, or rating
- Filter by minimum rating
- Switch between grid and list layouts
- Preview videos, read book and news excerpts, and play music
- Toggle bookmarks, likes, and a client-side authentication state
- Responsive dark interface built for desktop and mobile

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Radix UI / shadcn UI primitives

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/Darasimi010/MediaHub.git
cd MediaHub
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

### Production Build

```bash
npm run build
npm start
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Project Structure

```text
app/
  components/       MediaHub UI components
  data/mockMedia.ts Demonstration media catalog
  types/media.ts    Shared domain types
  layout.tsx        Root layout and metadata
  page.tsx          Application state and composition
components/ui/      Reusable UI primitives
lib/                Shared utilities
public/             Static public assets
```

## Current Data Model

MediaHub currently uses a static in-memory catalog in
`app/data/mockMedia.ts`. Authentication, bookmarks, likes, media playback, and
playlist behavior are prototype client-side interactions and are not persisted
to a backend.

External images are loaded from Unsplash, and remote media samples are used for
video and audio previews.

## Roadmap

- Add persistent authentication
- Connect a real media API or database
- Persist bookmarks and playlists
- Add pagination and server-side filtering
- Replace demo media with production content
- Add automated component and end-to-end tests

## Contributing

Contributions are welcome.

1. Create a feature branch.
2. Make your changes and run the quality checks above.
3. Open a pull request with a clear description of the change.

## License

No license has been selected for this repository. All rights are reserved until
a license is added.
