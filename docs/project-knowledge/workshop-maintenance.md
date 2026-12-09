# Workshop maintenance

The app uses hash routes for the catalog, four book detail pages, and Account. At 375 px, test the catalog links and detail Back links, the header menu on each screen, the Crossing The Pacific cover selector, and a direct Account reload. [App](../../src/main.tsx) · [Book routes](../../src/books.ts)

The postinstall script fetches SDS at the recorded revision, preserves its license, and applies the workshop patch. If the revision changes, run `npm ci` from a fresh checkout and check the full browser flow after `npm run build`. [Fetch script](../../scripts/fetch-sds.sh) · [Pinned revision](../../scripts/sds-revision.txt)

Use the official SDS Community file as the design reference. Capture README screenshots from the public workshop build with its sample account data and approved workshop imagery. If an asset is replaced, confirm that the replacement is approved for public redistribution and recapture the affected screenshots from the updated build. [Workshop README](../../README.md)
