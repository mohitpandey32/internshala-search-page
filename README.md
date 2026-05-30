# Internshala Internship Search Page Replica

A frontend-only Internshala search page clone built with React, Vite, JavaScript, React Router, and Tailwind CSS.

The goal of this project is to recreate the internship search experience with clean UI, modular code, URL-synced filters, and client-side interactions.

## Features

- Fetches internships from `https://internshala.com/hiring/search`
- Search by title/profile, location, and skills
- Filter by opportunity type, duration, stipend, work from home, part-time, job offer, early applicant, and internships for women
- URL-synced filters, sorting, and pagination
- Browser Back/Forward restores previous search state
- Active filter chips with remove and clear-all actions
- Sort by latest, stipend, and relevance
- Location suggestions dropdown using cities available in the API data
- Internship cards with company logo fallback, metadata icons, skills, posted status, and early applicant badge
- Details popup for each internship
- Saved internships using `localStorage`
- Loading skeletons, empty state, FAQ accordion, footer, and dark mode
- Responsive sidebar and mobile filter drawer

## Tech Stack

- React
- Vite
- JavaScript
- React Router
- Tailwind CSS

## Project Structure

```txt
src/
  components/   Reusable UI components
  constants/    Static options and FAQ content
  hooks/        Fetching, filters, URL state, bookmarks
  pages/        Page-level composition
  utils/        Filtering helpers and formatters
```

## Important Files

- API fetch: `src/hooks/useFetch.js`
- Search page layout: `src/pages/SearchPage.jsx`
- URL query state: `src/hooks/useInternshipSearchParams.js`
- Filtering and sorting: `src/hooks/useFilters.js`
- Pure filter helpers: `src/utils/filterHelpers.js`
- Internship card UI: `src/components/InternshipCard.jsx`

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Notes

The API is fetched once on page load. All searching, filtering, sorting, bookmarking, pagination, and UI state changes are handled on the frontend.

Some labels, such as "Be an early applicant", are derived from API fields like applicant count and posted date because the API does not provide a direct boolean for that badge.
