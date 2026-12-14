# Himnish Singh — Strategy × Marketing × AI

A static single-page portfolio. Open index.html in a modern browser, or serve this directory locally with a static server. No dependency install, paid APIs, analytics or application server. Node 22+ runs the checks with `node scripts/check.mjs`. All URLs for assets are relative.

## Updating work
Open [the project editor](https://himnishsingh712.github.io/manage.html) to prepare an update locally. Only GitHub collaborators can publish. Keep the downloaded filename projects.js and upload it to src using the editor link. Review the diff and make sure main has not changed since you opened the form. Wait for Pages to rebuild and reload before the next edit. The editor accepts public app links and a screenshot. Uploading application code is separate.

Use src/projects.js. Array order controls placement. Each project needs a unique lowercase id, title, utility, summary, category (work, lab or personal) and status (Ready, Planned, In development or Status to confirm). Optional lines split a display title. The first five work items plus The Lab form the six print layers. Additional work appears below, and Lab and Personal Builds lists expand automatically.

For ready projects supply public HTTPS links as url, demo or repo. Store approved screenshots and short video files under assets/approved. Use cover: {src, alt}, gallery: [{src, alt}] and video: {src, captions} with paths relative to index.html. Include captions for speech. Keep large demos in separate repositories. Only publish files explicitly cleared for public viewing.

## Deployment
GitHub Pages serves the main branch root. Every approved change pushed there is public, including file history. Check the diff, run tests, verify the page on mobile and desktop, and test keyboard, motion controls and downloads. Verify the live site signed out. To roll back, revert the affected commit with a new reviewed commit. Keep a separate clone for backup. No tokens or personal uploads in the source.
