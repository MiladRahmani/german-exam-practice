# Prüfungsreif

Timed German practice exams for A1, A2, B1 and B2, covering reading, listening, writing and speaking. Plain HTML, CSS and JavaScript with no build step and no server.

**Run it:** open `index.html` in a browser. For the microphone to remember its permission, serve the folder instead: `npx serve` or `python3 -m http.server`.

## What is in it

| Format | Tests | Structure follows |
|---|---|---|
| A1 | 8 | Goethe-Zertifikat A1: Start Deutsch 1 |
| A2 | 8 | Goethe-Zertifikat A2 |
| B1 | 5 | Goethe/ÖSD-Zertifikat B1 |
| B1 | 2 | telc Deutsch B1 |
| B2 | 7 | Goethe-Zertifikat B2 |

Every text, question and script is original. Published exam papers are copyrighted, so none are copied here. Part structure, item counts, timing, points and pass marks come from the providers' published regulations (September 2025) and model papers. The site links to the official papers.

Independent project. Not affiliated with or endorsed by the Goethe-Institut, ÖSD or telc. Results are estimates.

Known simplifications: listening uses the browser's German voices instead of studio recordings, and writing and speaking are self-marked. In telc B2 writing the real exam offers two tasks to choose from; here there is one.

## Marking

`js/marking.js` holds the band descriptions (paraphrased from the published examiner criteria), the listening tips and the measurements taken from a recording. Points, the "0 for the whole part" rule and rounding follow the providers' documents. `js/official.js` lists the providers' own free papers by level.

## Tests

Each test is one file in `tests/`. `AUTHORING.md` explains the format. After changing one:

```
node tools/validate.mjs
```

This checks every test against `js/blueprint.js` and rewrites `js/manifest.js`.

## Publishing

The site runs on GitHub Pages from `main` / root, so every push to `main` updates it. Remove the `noindex` line in `index.html` if search engines should find it.
