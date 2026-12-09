# Figma to React Prototyping Workshop

Turn a Figma design into a working React prototype with Figma’s Simple Design System (SDS). The example is a sailing bookstore with a catalog, four book details, and an account screen.

<a href="docs/prototyping-workflow.png"><img src="docs/prototyping-workflow.png" width="240" alt="Workshop workflow from Figma design through React, GitHub, and Vercel. Select to open the full-size diagram."></a>

## Preview the example

All three images are frame exports from the workshop’s Figma prototype. The runnable example uses separate sample Account details.

| Books catalog | Book detail | Account |
| --- | --- | --- |
| ![Books catalog frame from Figma](docs/screenshots/catalog.png) | ![Crossing The Pacific book detail frame from Figma](docs/screenshots/book-detail.png) | ![Account frame from Figma](docs/screenshots/account.png) |

## Run the prototype locally

Use Node.js 22, npm, Git, a POSIX shell, curl, and tar. Clone this repository, then run these commands from its root.

```sh
npm ci
npm run dev
```

Open [the local prototype](http://localhost:8000). The install downloads the pinned SDS React source from GitHub and applies the [workshop patch](scripts/sds.patch). Run `npm run build` to create the static site in `dist` and `npm run preview` to serve that build locally.

## Start from your own Figma design

1. Open Figma’s official [Simple Design System Community file](https://www.figma.com/community/file/1380235722331273046/simple-design-system). Follow its library setup or duplicate it to create workshop frames in your own Figma workspace. Keep SDS component instances attached where you can.
2. Design at least two connected screens. The Books example uses SDS buttons, cards, inputs, and menus. Wire the main interactions in Prototype mode and copy the link to your design frame or section.
3. Connect [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/) in your coding agent and give the agent access to your file. Ask it to inventory the full prototype, inspect the design at its frame width, and reuse SDS components and tokens. Use published [Code Connect mappings](https://developers.figma.com/docs/figma-mcp-server/code-connect-integration/) when available. If a duplicated library has no mappings, refer to [SDS Storybook](https://figma.github.io/sds/storybook/) and the [upstream React source](https://github.com/figma/sds).
4. Build and test the full flow in a browser. Check click and keyboard navigation, direct URLs, and reloading. In the workshop example, try the four **Learn more** links, the cover selector on **Crossing The Pacific**, and the header menu’s **Books** and **Your account** links. Search, purchases, newsletter signup, and account editing are display-only.

> Use this Figma prototype link to build the full flow. Check every screen and wired interaction. Reuse components, styles, and tokens from Figma’s Simple Design System and the pinned SDS React source in this repository. Verify the prototype in a browser at the design width and report any differences.

## Publish your prototype

If the usual Vercel preview path is unavailable, ask the user whether they want to sign in to Vercel for a project preview or use an anonymous preview that expires after one hour. Wait for their choice before creating an anonymous preview.

Connect your GitHub copy to a Vercel project. Select **Vite**, use the repository root, install with `npm ci`, build with `npm run build`, and publish `dist`. Push a branch for review, verify the preview, then merge into the configured production branch when ready. Verify the running production URL in a signed-out browser before sharing it publicly. [Vercel Git deployments](https://vercel.com/docs/git) · [Deployment protection](https://vercel.com/docs/deployment-protection)

## Credits

This workshop is built with Figma’s [Simple Design System](https://github.com/figma/sds). The [upstream MIT notice](docs/SDS-LICENSE.txt) applies to SDS. The workshop example uses the original workshop book and reviewer imagery, sample account data, and reference images exported from the Figma design.
