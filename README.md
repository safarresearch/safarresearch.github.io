# SAFAR — Shared Futures with Action Research

Website for SAFAR, an action-research collective working with communities across Kolkata.

Published with GitHub Pages at https://safarresearch.github.io

The whole site is one page (`index.html`) with hash routes (`#/about`, `#/people`, `#/research`, …).
Design-system styles live in `_ds/`, logos in `assets/` and photos in `uploads/`.

## Publishing interviews and essays

Interviews and essays are plain files, one per piece:

```text
content/
  essays/        ← one .md or .txt file per essay
  interviews/    ← one .md or .txt file per interview
  images/        ← photos used in those pieces
```

To publish, add a file to the right folder and commit it. The site updates itself within a couple of minutes.
**See [PUBLISHING.md](PUBLISHING.md) for the full, step-by-step guide.**

`data/content-index.json` is generated automatically by the *Update content index* GitHub Action, so don't edit it by hand.
