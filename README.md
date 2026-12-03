# corrigibilityresearch.org

Source for [corrigibilityresearch.org](https://corrigibilityresearch.org/): an introduction to AI corrigibility, the Corrigibility Research Atlas, and the Corrigibility Research Fund.

It is a static site with no build step and no dependencies, served by GitHub Pages (the domain is set in `CNAME`).

## Layout

| Path | Page |
| --- | --- |
| `index.html` | Homepage |
| `atlas/index.html` | Corrigibility Research Atlas (list and timeline views) |
| `atlas/start-contributing.html` | Redirect to `/contribute/`, kept for old links |
| `atlas/timeline.html` | Redirect to `/atlas/`, kept for old links |
| `fund/index.html` | Corrigibility Research Fund |
| `contribute/index.html` | Contribute: how to start contributing to corrigibility research |
| `404.html` | Not-found page (GitHub Pages serves it for missing paths, so its links are root-absolute) |
| `assets/site.css` | The one stylesheet for every page |
| `assets/atlas-data.js` | Atlas milestones (data only) |
| `assets/atlas.js` | Shared helpers and the view switcher |
| `assets/atlas-list.js` | List view (default) |
| `assets/atlas-timeline.js` | Timeline view |
| `assets/atlas-graph.js` | Graph view placeholder ("Coming soon") |
| `assets/images/` | Images (WebP, sized for display) |
| `assets/favicon.svg` | Site icon |

## Local preview

From the repository root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. Use a local server rather than opening files directly: links such as `atlas/` point to folders, which only resolve to `index.html` when served.

## Contributing

See [`AGENTS.md`](AGENTS.md) for editorial rules (sources, neutrality, attribution) and design conventions. Changes go through pull requests.

## License

Public domain; see [`LICENSE`](LICENSE).
