# Book Vibe

A Next.js book discovery app with a wishlist, read list and reading statistics.

**Live demo:** https://book-vibe-byrauf.netlify.app/

## Features

- Browse a catalogue of 9 books with cover, author, rating, page count and publication year.
- Open a detail page for each book with full information.
- Add books to a wishlist or a read list during the session, with duplicate checks and toast notifications.
- Sort the read list by rating, number of pages or publication year.
- View a chart of page counts for the books on your read list.

## Tech stack

- Next.js (App Router)
- React
- Tailwind CSS

## Note on the data

The book data is local demo content bundled with the project; there is no backend or external API. Wishlist and read-list state is kept in the browser session.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.
