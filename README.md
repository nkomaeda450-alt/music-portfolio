# Music portfolio

A static React, TypeScript and Vite site. Music, cover art and fonts are served locally. One HTML audio element plays only on request. The waveform is decorative and its progress follows the browser’s playback time.

## Personalize

Ask Codex to update `src/content.ts` with your name and email before sending the site to studios. The defaults are Soundfolio and hello@example.com. The project entries are themed collections, and the track titles and categories are suggestions based on source filenames.

- Keep MP3s in `public/music/` and covers in `public/artwork/`. A track ID like `pink-skies` maps to matching .mp3 and .webp files.
- Edit titles without changing IDs. The optional fourth argument to `track()` supports a description, project name (`project`), alternate audio and artwork paths, or `artwork: undefined` for a generic disc.
- Keep at least one track. The first appears on initial load. Project entries link to the player by track ID. Update those references if removing music.

## Run locally

Install Node.js 24. From this folder run `npm ci`, then `npm run dev`. Open the local URL it prints. Run `npm run build` for type checking and the production files in `dist/`. Use `npm run preview` to test the build.

## Publish without coding

1. Extract the project ZIP. In GitHub Desktop, sign in and choose **File → Add Local Repository**. Select the folder containing this README and package.json. Choose **create a repository here** when prompted. Keep the existing files in that folder.
2. Use the branch name **main**. Confirm the initial commit contains the source, public assets, lockfile and `.github/workflows/pages.yml`. Commit any remaining files, then choose **Publish repository**. GitHub Free requires a public repository for Pages.
3. On GitHub.com open the repository’s **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**, select **main** and run it. This also works if the initial push ran before Pages was enabled. Open the deployment URL in the completed run or **Settings → Pages**. A project site normally uses `https://USERNAME.github.io/REPOSITORY/`. A repository named `USERNAME.github.io` uses the root URL. Both work with the relative asset paths.
5. For future changes, connect GitHub to Codex, grant repository access, and select this repository in a Codex environment. Ask for edits and a pull request. Merge approved changes to **main** to republish automatically.

The site requests no indexing or following. Public hosting still makes the site and MP3s accessible to others. No analytics or external audio providers are included.
