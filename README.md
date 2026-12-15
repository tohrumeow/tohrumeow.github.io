# [osu!wave](https://tohrumeow.github.io/)

The GitHub Pages homepage for [osu!wave](https://github.com/tohrumeow/osu-wave), a music player for osu!stable and osu!lazer.

The homepage shares the player demo, styles and screenshots with the [project site](https://tohrumeow.github.io/osu-wave/). The project URLs stay canonical for all three languages. The root serves the site's icons and points crawlers to the project sitemap.

## Updating the homepage

The version and update title load from the project site's `site/latest.json` on each visit. The full history and screenshots live on the [Updates page](https://tohrumeow.github.io/osu-wave/updates/). Only changes to the homepage template or icons need a new snapshot here.

1. In the osu-wave checkout, install the development dependencies and run `node scripts/mark.cjs` and `node scripts/site.cjs`.
2. In this repository, run `node sync.cjs ../osu-wave` with the path to the player checkout.
3. Review and commit the files in `docs/`. GitHub Pages publishes this folder from `main`.
