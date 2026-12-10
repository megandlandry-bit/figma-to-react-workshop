# Workshop maintenance

The app uses hash routes for the catalog, four book detail pages, and Account. At 375 px, test the catalog links and detail Back links, the header menu on each screen, the Crossing The Pacific cover selector, and a direct Account reload. [App](../../src/main.tsx) · [Book routes](../../src/books.ts)

The postinstall script fetches SDS at the recorded revision, preserves its license, and applies the workshop patch. If the revision changes, run `npm ci` from a fresh checkout and check the full browser flow after `npm run build`. [Fetch script](../../scripts/fetch-sds.sh) · [Pinned revision](../../scripts/sds-revision.txt)

Use the official SDS Community file as the design reference. Use native-size exports of the current Figma frames for the README images. Review each export for public redistribution, and confirm approval for any contact details before publishing. The runnable example keeps separate sample Account details. Label the image sources in the README. [Workshop README](../../README.md)

If a review branch push produces no Vercel deployment and the CLI is signed out, ask the user to choose between signing in for a project preview and creating an anonymous preview with a one-hour lifetime. Wait for their choice before using temporary mode. [Project instructions](../../AGENTS.md) · [Publishing guide](../../README.md#publish-your-prototype)

The page shell and portaled navigation menu share the same width setting. Check both edges on a narrow phone, a phone wider than the 375 px design frame, and in landscape. The centered 375 px shell applies to viewports at least 1024 px wide with a fine primary pointer. [Prototype CSS](../../src/prototype.css)
