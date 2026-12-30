# Portfolio-Website
Dhairya Gupta’s static portfolio for GitHub Pages.

## Preview

Run `python3 -m http.server 3000` in this directory and visit
[localhost](http://localhost:3000/). The site uses relative paths and has no build step.

Append `?draft` to try achievement and experience entries. These notes use the current browser’s local storage.
Download notes to keep a copy. They are never posted to GitHub or added to the published profile automatically.
The query parameter selects a view and provides no access control.

## Add content

Edit `profile.js` and the title and description in `index.html`. Keep private information out of the repository.
Achievements and experience accept objects with `date`, `title`, `details` and an optional `url`.
For skills, each group contains a heading and a list of topics. Project cards use
an SVG in `assets/` with a filename matching the project ID. Project details are an array of paragraphs.
The hero loads `assets/dhairya.webp`, a transparent portrait with the monochrome treatment applied in CSS.
Check the contact links before publishing.

The self-hosted fonts are distributed under the SIL Open Font License. See `assets/fonts/`.

## Interactive skills

`skills.js` reads the same skill groups as the list view. Click, tap or fling a badge to light it up.
Keyboard users can tab through the buttons and use Enter or Space. Pulse scatters the badges and
Zero-G keeps them moving until switched off. Reset clears the current category. With reduced motion,
Pulse rearranges the badges instantly and continuous motion requires opting into Zero-G.

The SaveNow card and design walkthrough both link directly to the deployed app.
