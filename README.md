# Mohamed Rawash

Bilingual React portfolio for mobile and web projects. English is the default. The language switch changes the reading direction and remembers the selection in the browser.

## Development

Run `npm ci` and `npm run dev`. Check changes with `npm run lint` and `npm run build`, then inspect the production build with `npm run preview`. Firebase Hosting serves the contents of `dist/`.

## Updating the portfolio

- Edit project descriptions, roles, skills, platforms and gallery images in `src/projects.json`. Translation arrays contain Arabic first and English second.
- Store project images in `public/images/`. Select thumbnail indices in `src/Projects.jsx` and style them in `src/Projects.css`.
- Update contact links and the existing EmailJS form in `src/Profile.jsx`. The download uses `src/assets/Mohamed-Rawash-Flutter.pdf`.
- The portrait illustration in `public/images/mohamed.webp` is based on Mohamed’s photo. Fonts are bundled locally.
