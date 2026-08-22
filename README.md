# Threadmark

Threadmark is the working name for a focused web reader with EPUB import,
automatic resume, bookmarks, content-weighted navigation, and spoiler-safe
recaps. The name and public metadata live in `config/product.json` so they can
be changed in one place when the final product name is chosen.

## Requirements

- Node.js 22.13 or newer
- npm
- Docker with Compose, for the production/Portainer deployment

## Local development

```sh
npm install
npm run dev
```

The development server is available at `http://localhost:3000` by default.

## Validation

```sh
npm test
npm run lint
npm run build
npm run test:integration
```

Run the full sequence with `npm run validate`.

## Container deployment

The application uses standard Next.js standalone output. Build and run the same
stack locally with:

```sh
docker compose up --build -d
```

For Portainer, create a stack from this Git repository and select `compose.yml`
as the Compose path. Set `THREADMARK_PORT` if port 3000 is already occupied and
set `NEXT_PUBLIC_SITE_URL` to the externally visible URL before building the
image. See `docs/deployment.md` for the full handoff.

## Project layout

- `app/` contains the thin Next.js route and global document shell.
- `features/reader/` contains reader components, domain logic, EPUB parsing,
  and browser persistence.
- `content/` contains book-specific application content such as recaps.
- `public/books/` contains generated, deployable book assets.
- `config/product.json` is the single place for working product identity and
  built-in book URLs.
- `tests/unit/` covers reader calculations and behavioral source contracts.
- `tests/integration/` verifies the production build and standalone output.

More detail is available in `docs/architecture.md`.

## Regenerating the built-in book

Pass the source manuscript explicitly; the project no longer depends on a
sibling repository:

```sh
npm run book:generate -- path/to/manuscript.md
```

Set `BOOK_AUTHOR` when the author name should differ from the current default.
The script writes `book.json` and `book.epub` under
`public/books/before-we-were-us/`.
