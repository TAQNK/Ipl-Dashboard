# IPL Mojj

An independent IPL cricket archive for exploring team records and season match histories from 2008 to 2024.

## Run locally

Start the existing Spring Boot service on port 8081, then run:

    npm install
    npm run dev

The frontend calls http://localhost:8081 directly. Set VITE_API_BASE_URL in a local environment file to use a different Spring Boot origin. The backend must allow the frontend origin through CORS. Configure the host to serve index.html for client-side routes.

## Data flow

Pages request data through services/ipl.js and useResource. The hook cancels stale requests on navigation. Pages pass data and callbacks to focused components through props. There is no global state store. Season selection on team profiles is reflected in the URL.

The existing API provides /team, /team/{name}, and /team/{name}/matches?year=YYYY. The match explorer therefore selects a team and season before fetching. Pagination is client-side within that season. The directory shows names from the previous interface while the service is unavailable. Statistics and match records require the backend.

## Checks

    npm run lint
    npm run build

## Design

IPL Mojj uses a warm paper background, dark field-green surfaces, lime accents, serif editorial headings and team-colored monograms. The field plan and identity marks are original SVG illustrations. Motion respects reduced-motion preferences.

The public Mobbin landing page provided examples of product discovery. Bencho's filter chips and composed chart previews informed the interaction direction. Kobra's navigation, pagination and skeleton documentation informed the controls. Paid component source was not accessed. OpenUI reference FLW-00008496 was unavailable in this environment.
