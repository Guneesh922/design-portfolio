# Guneesh: design portfolio

Nine design projects on one ladder: an opening drawing, an animation of the work, and a list with a link for each project.

On a laptop or tablet the work plays as one continuous film. On a phone each project is a separate short clip, and only the one on screen plays.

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
| `film.html`, `scenes/` | The continuous film (laptops and tablets) |
| `clips/` | One recorded clip and its first picture per project (phones) |
| `tools/render_clips.py` | Records `clips/` from `scenes/` |
| `panels/` | The small interactive piece in each project row |

## After changing a scene

Phones play recordings, so record the changed project again (needs Playwright, Pillow, Google Chrome and ffmpeg):

```
python3 tools/render_clips.py fyndr
```
