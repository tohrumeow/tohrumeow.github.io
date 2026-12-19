# [osu!wave](https://tohrumeow.github.io/)

The GitHub Pages homepage for [osu!wave](https://github.com/tohrumeow/osu-wave), a music player for osu!stable and osu!lazer.

The root URL redirects to the [project site](https://tohrumeow.github.io/osu-wave/). The redirect keeps query parameters and fragments in browsers with JavaScript enabled. The [root sitemap](https://tohrumeow.github.io/sitemap.xml) lists the same canonical URLs as the project sitemap.

## Updating the site

Run these steps when the icons or canonical URLs change.

1. In the osu-wave checkout, install the development dependencies and run `node scripts/mark.cjs` and `node scripts/site.cjs`.
2. In this repository, run `node sync.cjs ../osu-wave` with the path to the player checkout.
3. Review and commit the files in `docs/`. GitHub Pages publishes this folder from `main`.
