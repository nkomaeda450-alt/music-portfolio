# Music portfolio

This static React, TypeScript and Vite portfolio serves its music and fonts locally. One HTML audio element plays on request. The browser uses the Web Audio API to draw the selected track’s waveform.

## Personalize

- Edit the name, email, introduction, About text and tracks in `src/content.ts`.
- A track ID like `pink-skies` maps to `public/music/pink-skies.mp3`. Keep IDs stable when changing display titles. The fourth argument to `track()` can include `bpm`, `description`, `project` and an alternate `audio` path.
- Keep at least one track. The first appears on initial load. The record labels use the title and BPM automatically. No cover images are needed.
- The accent color is set by `--accent` in `src/style.css`. The standalone mark in `public/artwork/mark.svg` uses the same color.

## Run locally

Install Node.js 24. From this folder run `npm ci`, then `npm run dev`. Open the local URL it prints. Run `npm run build` for type checking and the production files in `dist/`. Use `npm run preview` to test the build.

## Publish without coding

1. Extract the project ZIP. In GitHub Desktop, sign in and choose **File → Add Local Repository**. Select the folder containing this README and package.json. Choose **create a repository here** when prompted. Keep the existing files in that folder.
2. Use the branch name **main**. Confirm the initial commit contains the source, public assets, lockfile and `.github/workflows/pages.yml`. Commit any remaining files, then choose **Publish repository**. GitHub Free requires a public repository for Pages.
3. On GitHub.com open the repository’s **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**, select **main** and run it. This also works if the initial push ran before Pages was enabled. Open the deployment URL in the completed run or **Settings → Pages**. A project site normally uses `https://USERNAME.github.io/REPOSITORY/`. A repository named `USERNAME.github.io` uses the root URL. Both work with the relative asset paths.
5. For future changes, connect GitHub to Codex, grant repository access, and select this repository in a Codex environment. Ask for edits and a pull request. Merge approved changes to **main** to republish automatically.

The site requests no indexing or following. Public hosting still makes the site and MP3s accessible to others. No analytics or external audio providers are included.
