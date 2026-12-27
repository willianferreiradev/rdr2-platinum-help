const siteCode = "rdr2-platinum-help";

export function pagePath(hash: string) {
  const path = hash.slice(1).split("?")[0];
  if (!path) return "/";
  if (/^\/compendio\/animais\/\d+$/.test(path))
    return "/compendio/animais/ficha";
  return ["/", "/missoes", "/compendio", "/compendio/animais"].includes(path)
    ? path
    : null;
}

export function recordView() {
  const path = pagePath(location.hash);
  if (
    !siteCode ||
    !path ||
    location.origin !== "https://willianferreiradev.github.io" ||
    !location.pathname.startsWith("/rdr2-platinum-help/") ||
    navigator.doNotTrack === "1" ||
    !navigator.onLine
  )
    return;
  const pixel = new Image();
  pixel.referrerPolicy = "no-referrer";
  pixel.src = `https://${siteCode}.goatcounter.com/count?p=${encodeURIComponent(path)}`;
}
