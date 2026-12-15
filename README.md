# learning-from-failure

Project page. Plain HTML, CSS and JS with no build step, like
`anirudhparameswaran.github.io`.

Preview: `python3 -m http.server 8080 --bind 127.0.0.1`, then open http://localhost:8080.

## Editing

All content is in `assets/js/content.js`; images and videos go in `assets/media/`. Add, remove or reorder sections
and blocks there. Empty blocks show as dashed slots while `draft: true`; with `draft: false` they, empty sections and
links without a URL are hidden.

| Block | Fields |
| --- | --- |
| `text` | `html` |
| `figure` | `src`, `alt`, `caption` |
| `video` | `src`, `poster`, `caption` |
| `gallery` | `items: [{src, alt, caption}]` |
| `stats` | `items: [{value, label}]` |
| `steps` | `items: [{title, html}]` |
| `table` | `head: []`, `rows: [[]]`, `caption` |
| `code` | `text` (for example BibTeX) |

All paths are relative, so the site also works under a GitHub Pages subpath (`<user>.github.io/<repo>/`).
