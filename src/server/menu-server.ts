import { createServer, type Server } from "node:http";
import type { VendorMenu } from "../lib/menu.ts";
import { renderMenuPage } from "../menu/render-html.ts";

export function menuServer(menu: VendorMenu): Server {
  return createServer((req, res) => {
    const pathname = new URL(req.url ?? "/", "http://localhost").pathname;

    if (req.method === "GET" && pathname === "/menu") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(renderMenuPage(menu));
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ detail: "Not Found" }));
  });
}
