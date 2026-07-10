# Greenworld Activity Calculator

Greenworld is a playful educational web app for estimating greenhouse gas emissions from everyday activities. The current MVP establishes the project architecture and ships the first complete calculator: gasoline-car trips.

The interface uses a hand-drawn chalkboard style with a dark forest-green background, warm off-white text, irregular outlines, simple doodle icons, and a small classroom-notebook feel.

## Technology Stack

- Next.js App Router
- TypeScript and React
- Tailwind CSS
- Recharts for footprint charts
- Zod for validation and local-storage parsing
- Vitest and React Testing Library
- Browser local storage for the MVP footprint summary

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Tests

```bash
npm test
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  app/                 App Router pages
  calculators/         Activity-specific UI configuration
  components/          Reusable interface components
  data/                Activity definitions and emission factors
  lib/
    calculations/      Pure emissions logic
    conversions/       Unit conversion helpers
    format/            Display formatting
    storage/           Local footprint storage helpers
    validation/        Zod schemas
  tests/               Unit and component tests
  types/               Shared TypeScript interfaces
docs/                  Methodology, sources, limitations, roadmap
```

## Emission Factors

Emission factors live in `src/data/emission-factors.json`. Constants are not hidden inside React components. Each factor includes:

- Factor value and denominator unit
- Activity slug and category
- Region and year
- Source name
- Methodology note
- Uncertainty rating
- Lifecycle boundary
- `isPlaceholder` when the value is seed data

The current values are development placeholders. The UI displays a visible warning whenever a placeholder factor is used.

## Add a New Activity

1. Add the activity to `src/data/activities.ts`.
2. Add factors to `src/data/emission-factors.json`.
3. Create a calculation module in `src/lib/calculations/`.
4. Add Zod validation in `src/lib/validation/`.
5. Add a calculator configuration file in `src/calculators/`.
6. Add a route or route branch under `src/app/calculator/[activitySlug]/page.tsx`.
7. Add focused tests in `src/tests/`.

## Update an Emission Factor

1. Replace the placeholder factor in `src/data/emission-factors.json`.
2. Add the authoritative `sourceName`, `sourceUrl`, year, region, uncertainty, and lifecycle boundary.
3. Remove `isPlaceholder` only when the value is ready for publication.
4. Update `docs/data-sources.md`.
5. Run tests.

## Methodology Limitations

Results are estimates. They depend on assumptions, geography, technology, fuel blends, electricity mix, occupancy, data quality, and lifecycle boundary choices.

## Deployment

This is a standard Next.js app. Build it with `npm run build`. For static hosting or a production runtime, confirm the target platform's Next.js support and environment requirements before publishing.
