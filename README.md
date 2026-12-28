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
| `npm run ci` | Check formatting, run tests and build for Pages |

## License and credits

The original source code is available under the [ISC License](LICENSE). Third-party libraries, fonts, images and game materials retain their respective rights and licenses.

This fan project is independent of Rockstar Games and Take-Two Interactive.
