# RDR2 Platinum Help

**English** · [Português do Brasil](README.pt-BR.md)

[Open the guide](https://willianferreiradev.github.io/rdr2-platinum-help/)

An unofficial, installable guide for Red Dead Redemption 2. Plan your next mission replay, track the **70 gold medals** you need for Gold Rush, and check off animals in the compendium.

Track trophy requirements in Best in the West, open compendium categories and use separate plant checklists for the compendium and Herbalist 9. Maps and photos help you find graves and homesteads.

**JSON backup covers gold medals and animal records only.** Other checklists and counters stay in the current browser.

## Plan a replay

1. Search for a mission by its English or Brazilian Portuguese title.
2. Review the gold medal requirements and use the filters to pick your next mission.
3. Mark the medal as earned after you finish the replay.

**Progress stays in your browser.** Before clearing site data or switching devices, open **My progress** and choose **Export JSON**. Use **Import JSON** in the destination browser to restore your progress.

## Run locally

Use Node.js 24 and npm. From the project root, run

```sh
npm ci
npm start
```

Open [localhost:4287](http://localhost:4287/).

| Command | Purpose |
| --- | --- |
| `npm test` | Run the tests once |
| `npm run build:pages` | Build the Angular app for GitHub Pages under `/rdr2-platinum-help/` |
| `npm run lint` | Check TypeScript and Angular templates with ESLint |
| `npm run lint:fix` | Fix import order and spacing, then format source files |
| `npm run ci` | Check formatting and lint, run tests and build for Pages |

## Deployment

Each push to `main` runs `npm run ci`. If all checks pass, GitHub Actions publishes the verified build to GitHub Pages. Pull requests and manual runs only run checks.

## Code conventions

- Group files by feature. Use relative imports within a folder and aliases across folders. ESLint groups Angular, external packages and internal imports, sorting each group alphabetically.
- Use `@componentes/` for shared components, `@services/` for services, `@core/` for core logic, `@app/` for features and `@i18n/` for language catalogs.
- Keep component styles in SCSS. Share design values in `src/_tokens.scss`. Use BEM names for multi-part components such as `guide-header__brand`.
- Keep interface text in both JSON catalogs in `src/app/i18n/`. Use the ngx-translate pipe for labels. Game data stays with its feature.

## License and credits

The original source code is available under the [ISC License](LICENSE). Third-party libraries, fonts, images and game materials retain their respective rights and licenses.

This fan project is independent of Rockstar Games and Take-Two Interactive.

Compendium references: [PowerPyx](https://www.powerpyx.com/red-dead-redemption-2-full-compendium/) and [LMI](https://lmi.gg/rdr2/wiki/tracker/compendium). Cards are indexed by set and number. When migrating an old category counter, each newly checked entry replaces one unidentified record until all previous records are identified.
