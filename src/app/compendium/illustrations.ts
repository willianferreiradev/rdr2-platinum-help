import type { Entry } from "./catalog";
import inventory from "./inventory.json";

const images: Record<string, Record<string, string>> = {
  ...inventory,
  herbalist: inventory.plants,
};

const defaults: Record<string, string> = {
  gear: "knapsack",
  fish: "double-fish",
  horses: "horse-head",
  gangs: "bandit",
  plants: "herbs-bundle",
  herbalist: "herbs-bundle",
  weapons: "crossed-pistols",
  cards: "card-pick",
};
const series = [
  "revolver",
  "paint-brush",
  "mountains",
  "gem-pendant",
  "sunflower",
  "theater-curtains",
  "paw-print",
  "steam-locomotive",
  "trophy",
  "light-bulb",
  "horse-head",
  "card-pick",
];
const types: [RegExp, string][] = [
  [/lasso/i, "lasso"],
  [/binocular/i, "binoculars"],
  [/fishing rod/i, "fishing-pole"],
  [/lantern/i, "old-lantern"],
  [/camera/i, "photo-camera"],
  [/holster/i, "cowboy-holster"],
  [/belt|bandolier/i, "belt"],
  [/talisman/i, "gem-necklace"],
  [/trinket/i, "tribal-pendant"],
  [/revolver/i, "revolver"],
  [/shotgun/i, "shotgun"],
  [/rifle|repeater/i, "winchester-rifle"],
  [/^bow$/i, "pocket-bow"],
  [/dynamite/i, "dynamite"],
  [/tomahawk/i, "tomahawk"],
  [/hatchet/i, "wood-axe"],
  [/machete|sword|cleaver/i, "machete"],
  [/knife|dagger/i, "bowie-knife"],
  [/orchid/i, "vanilla-flower"],
  [/mushroom|bolete|chanterelle|parasol|maitake/i, "mushroom"],
  [/berry|currant/i, "berry-bush"],
];
export function iconFor(category: string, row?: Entry) {
  const image = row && images[category]?.[row.en];
  if (image) return "compendium/inventory/" + image + ".png";
  const name =
    row?.series !== undefined
      ? series[row.series]
      : (types.find(([pattern]) => pattern.test(row?.en ?? ""))?.[1] ??
        defaults[category]);
  return "compendium/" + name + ".svg";
}
