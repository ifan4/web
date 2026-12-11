# fan-web, Ifana Andriansyah

Static personal site. Plain HTML, CSS and JS, with no build step.

```
index.html        page shell (hero, story, documents, contact)
css/style.css     all styling
js/data.js        ALL content: experiences, projects, skills, documents, links
js/main.js        mode switching, rendering, lightbox, PDF viewer, motion
assets/img/       portrait.png
assets/docs/      CV PDF (add one without your phone number, then set its path in js/data.js)
```

## Run locally
Open `index.html` directly, or serve the folder with `npx serve .`

## Two modes
`engineer` (Ifana as an engineer) and `teacher` (Ifana as a teacher).
Link straight to one with `?mode=engineer` or `?mode=teacher`.
The last mode a visitor picked is remembered, and **M** toggles between them.

## Editing content
Everything lives in `js/data.js`.

## Photos (currently off)
Add `photos: shots('folder', ['Caption', ...])` to any experience or project,
then put the images at `assets/photos/folder/01.jpg, 02.jpg ...`.
A documentation gallery and full-screen lightbox show up automatically.

## Social links
Fill in `person.links` in `js/data.js`. Empty links are hidden.

## Deploy
Any static host: Vercel, Netlify, GitHub Pages or Cloudflare Pages. Upload the folder as is.
