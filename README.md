# fan-web, Ifana Andriansyah

Static personal site. Plain HTML, CSS and JS, with no build step.

```
index.html        page shell (hero, story, documents, contact)
css/style.css     all styling
js/data.js        ALL content: experiences, projects, skills, documents, links
js/main.js        mode switching, rendering, lightbox, PDF viewer, motion
assets/img/       engineer-1.jpg, engineer-2.jpg (Engineer hero), teacher-1.jpg, teacher-2.jpg (Teacher hero)
assets/docs/      CV PDF (add one without your phone number, then set its path in js/data.js)
```

## Run locally
Open `index.html` directly, or serve the folder with `npx serve .`

## Two modes
`engineer` (Ifana as an engineer) and `teacher` (Ifana as a teacher).
The site opens as Engineer unless the URL says `?mode=teacher`. Switching modes updates `?mode=` in the URL, so the current view can be refreshed or shared.
Nothing is stored between visits. **M** toggles between modes. Each mode sets its hero photos in `portraits` in `js/data.js`; more than one photo crossfades every 5s.

## Editing content
Everything lives in `js/data.js`.

## Documentation photos
In use: Foru AI, Tokocrypto, Kodingnext, SMAN 1 Kota Serang, SMK BPI Bandung and SMAN 2 Kota Serang (one folder each in `assets/photos/`).
Add `photos: shots('folder', ['Caption', ...])` to any experience or project,
then put the images at `assets/photos/folder/01.jpg, 02.jpg ...`.
A documentation gallery and full-screen lightbox show up automatically.

## Social links
Fill in `person.links` in `js/data.js`. Empty links are hidden.

## Deploy
Any static host: Vercel, Netlify, GitHub Pages or Cloudflare Pages. Upload the folder as is.
