import { createServer } from "node:http";
const key = process.env.SUPABASE_PUBLISHABLE_KEY;
if (!key?.startsWith("sb_publishable_"))
  throw Error("Expected Supabase publishable key");
const origin = "http://localhost:4291";
createServer((req, res) => {
  if (
    req.headers.origin !== origin ||
    req.method !== "GET" ||
    req.url !== "/config"
  ) {
    res.writeHead(403).end();
    return;
  }
  res.writeHead(200, {
    "Access-Control-Allow-Origin": origin,
    "Cache-Control": "no-store",
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify({ key }));
}).listen(4292, "127.0.0.1");
