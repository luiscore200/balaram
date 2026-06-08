import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // SEO Sitemap
  app.get("/sitemap.xml", (_req, res) => {
    const baseUrl = "https://fuegosazon.com";
    const pages = [
      { url: "/", lastmod: new Date().toISOString().split('T')[0], priority: "1.0" },
      { url: "/menu", lastmod: new Date().toISOString().split('T')[0], priority: "0.9" },
      { url: "/carrito", lastmod: new Date().toISOString().split('T')[0], priority: "0.8" },
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.type("application/xml").send(sitemap);
  });

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  return app;
}
