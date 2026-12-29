# salman-arefin74.github.io

My portfolio: plain HTML, CSS and JavaScript, served by GitHub Pages. No build step.

```
index.html               page layout and fixed text (hero, experience, about, thesis, contact)
assets/js/data.js        ← projects and skills: edit this to add things
assets/js/main.js        renders data.js and runs the interactions
assets/css/style.css     all styles; colours are at the top (:root and [data-theme="dark"])
assets/img/projects/     project illustrations (SVG)
assets/img/icons/        skill logos (SVG, from simpleicons.org)
```

## Add a project
1. Open `assets/js/data.js`.
2. Copy a block `{ ... },` in `professionalProjects` (big cards) or `personalProjects` (list), paste it where you want it, and edit the text. The fields are described in the comment above each list.
3. Optional: put an illustration in `assets/img/projects/` and point `image` at it. Without one, the card uses `default.svg`.

## Add a skill
Add `{ name: "Rust", icon: "rust", color: "#DEA584" }` to a category in `skills`. For the logo, download the SVG from https://simpleicons.org into `assets/img/icons/rust.svg`. Leave out `icon` to get a coloured square, and leave out `color` to use the text colour (good for black logos).

## Preview locally
```bash
python3 -m http.server
```
Then open http://localhost:8000.
