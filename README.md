# Guneesh: design portfolio

Ten design projects on one ladder: an opening drawing, a continuous film through the work, and a list with a link for each project.

## Run it locally

The page loads its data with `fetch`, so serve the folder instead of opening the file directly:

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | The page: opening, work list, contact |
| `doodle.js` | The drawing on the opening screen |
| `projects.json` | Names, roles, descriptions and links |
| `film.html`, `scenes/` | The animation |
| `panels/` | The small interactive piece in each project row |
