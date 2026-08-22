# Architecture

Threadmark is a single Next.js App Router application. Its structure is
feature-first and intentionally shallow.

## Boundaries

`app/` is the framework boundary. The root page delegates immediately to the
reader feature, while the layout owns metadata and global CSS.

`features/reader/` is the product boundary:

- `components/` contains the toolbar, overlays, and minimap.
- `model/` contains pure book, progress, position, section, and scrolling logic.
- `epub/` adapts uploaded EPUB files into the reader's `ReaderBook` model.
- `persistence/` owns browser-storage keys and serialization calls.
- `reader.tsx` coordinates the active book, scrolling, navigation, and UI state.

`content/` holds content that belongs to a specific bundled book rather than to
the generic reader. The current recap sequence therefore lives under
`content/before-we-were-us/`.

`config/product.json` owns replaceable product identity, metadata, and built-in
asset URLs. Changing the final product name should not require searching through
reader components.

## State and persistence

Reading preferences, imported books, positions, bookmarks, and navigation
history are device-local browser data. Existing `story-reader:*` storage keys
were retained during the repository extraction so current users do not lose
their saved position.

No database or server-side identity layer is currently required.

## Deployment

Next.js produces `output: "export"`, creating a complete static site in `out/`.
The Portainer stack contains two services:

- `updater` polls the Git repository, validates new commits, and copies a
  successful export into the `generated-site` volume.
- `web` serves that volume with nginx.

The updater records the deployed commit in the generated volume. A failed build
does not replace the last successful site. No custom image build or Node.js
runtime is required in the serving container.
