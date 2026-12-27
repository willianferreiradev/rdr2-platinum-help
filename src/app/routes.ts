export function canonicalRoute(hash: string) {
  return hash
    .replace(/^#\/missoes(?=[?\/]|$)/, "#/missions")
    .replace(/^#\/compendio\/animais(?=[?\/]|$)/, "#/compendium/animals")
    .replace(/^#\/compendio(?=[?\/]|$)/, "#/compendium");
}

export function currentRoute() {
  const hash = canonicalRoute(location.hash);
  if (hash !== location.hash) history.replaceState(history.state, "", hash);
  return hash.split("?")[0];
}
