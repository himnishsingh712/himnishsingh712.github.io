# Himnish Singh — Strategy × Marketing × AI

A static single-page portfolio. Open index.html in a modern browser, or serve this directory locally with a static server. No dependency install, paid APIs, analytics or application server. Node 22+ runs the checks with `node scripts/check.mjs`. All URLs for assets are relative.

## Updating work
Open [the project editor](https://himnishsingh712.github.io/manage.html) to prepare an update locally. Only GitHub collaborators can publish. Keep the downloaded filename projects.js and upload it to src using the editor link. Review the diff and make sure main has not changed since you opened the form. Wait for Pages to rebuild and reload before the next edit. The editor accepts public app links and a screenshot. Uploading application code is separate.

Use src/projects.js. Array order controls placement. Each project needs a unique lowercase id, title, utility, summary, category (work, lab or personal) and status (Ready, Planned, In development or Status to confirm). Optional lines split a display title. The first five work items plus The Lab form the six print layers. Additional work appears below, and Lab and Personal Builds lists expand automatically.

For ready projects supply public HTTPS links as url, demo or repo. Store approved screenshots and short video files under assets/approved. Use cover: {src, alt}, gallery: [{src, alt}] and video: {src, captions} with paths relative to index.html. Include captions for speech. Keep large demos in separate repositories. Only publish files explicitly cleared for public viewing.

## Deployment
GitHub Pages serves the main branch root. Every approved change pushed there is public, including file history. Check the diff, run tests, verify the page on mobile and desktop, and test keyboard, motion controls and downloads. Verify the live site signed out. To roll back, revert the affected commit with a new reviewed commit. Keep a separate clone for backup. No tokens or personal uploads in the source.

## Project handoff across tools
Use the project id in src/projects.js as the stable key. In ChatGPT, Codex, Gemini or Antigravity, end a meaningful session with a short public-safe update in the project's PROJECT_STATUS.md or a proposed registry change. Include the id, date, status, verified work, current focus, next step and how to check it. Keep private evidence in the originating workspace. Chat-only work outside connected projects needs a handoff.

In the portfolio, map verified work to done, an evidenced bottleneck and the resulting choice to the decision field, current focus to current and next step to planned. Use plain text of up to 320 characters each. Omit unknowns. Planned entries only use planned. In development means work has begun. Ready requires a working build. Never infer completion from a proposal. The editor also supports these fields.

Pull the latest main before starting an isolated branch. Change only the relevant entry. Compare concurrent edits by id, reconcile conflicts with evidence, and never replace the registry from a stale editor download. Run node scripts/check.mjs and follow AGENTS.md. The designated reviewer has standing approval for verified, public-safe progress text and status on existing entries only. Ask for approval for any other change, including new projects, layout, code, links, media or merges. After release verify the live registry.

## Previewing the story edition
Run node scripts/preview.mjs from this directory. Open http://127.0.0.1:5212/ or append #project/civilisation, #project/geo, #project/health or #project/prep. Serve over HTTP on localhost or HTTPS. Opening the HTML file directly does not support the WebGL demos. Stop the local server with Ctrl+C.

Edit src/projects.js for the summary, status and progress. Use src/stories.js for supporting examples, titles, image captions, demo routes and proposed tests. Use only reviewed, public-safe screenshots under assets/approved. The copy link button uses the current host. Local links only work on the local machine.

The demo folders are static snapshots. GEO is a static rendering of the sample report with its native answer disclosures. The simulation bundles use a standalone synthetic cast, separate save names, and Three.js with its license. Never replace them with builds that use real profiles. A subsequent build requires recapturing evidence and checking all assets before publishing. No credential, backend, external API or account is needed for the sample experiences.

### Release notes and link previews
Keep the latest changes short in the changelog branch of src/site.js. Check #changelog and the footer button by keyboard. The static homepage metadata references assets/share-portfolio.png. Reuse the public site URL and update the file name and metadata together if a cached preview needs replacing. The picture uses the site artwork and is not loaded by the visible homepage. Social platforms can cache it independently. Run node scripts/check.mjs to check its dimensions and the scorecard totals.

For the canonical public coordination protocol and handoff requirements, see [Portfolio collaboration](COLLABORATION.md).
