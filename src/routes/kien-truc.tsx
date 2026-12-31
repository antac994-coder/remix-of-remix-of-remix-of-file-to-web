import { MusicToggle } from "@/components/MusicToggle";
import { QuestGate } from "@/components/QuestGate";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { initPhhArch } from "@/lib/phh-arch";

// Doanh tạo kiến trúc: the isometric builder for a player's own courtyard and for a clan's
// estate. Like the home page it is a vanilla page (markup in content/phh-arch-body.html, script
// in public/phh/arch/) that shares the home page's stylesheet and prebuilt Tailwind v3 utilities; its script
// starts once the plans this account may open are known (src/lib/phh-arch.ts).
import bodyHtml from "../../content/phh-arch-body.html?raw";

const TITLE = "Doanh Tạo Kiến Trúc — Phủ Hách Hòa";
const DESCRIPTION =
  "Dựng bản vẽ kiến trúc hậu viện cá nhân và phủ đệ gia tộc tại Phủ Hách Hòa: lát nền, dựng tường, cổng, nhà và cảnh quan trên lưới.";

let pageStarted = false;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.body.appendChild(script);
  });
}

async function startPage(): Promise<void> {
  if (pageStarted) return;
  pageStarted = true;
  await initPhhArch();
  await loadScript("/phh/arch/arch-snap.js");
  await loadScript("/phh/arch/arch-app.js");
}

export const Route = createFileRoute("/kien-truc")({
  // ?plan=personal or ?plan=clan:<id> picks the plan to open; the page script keeps it current.
  validateSearch: (search: Record<string, unknown>): { plan?: string } => {
    const plan = search["plan"];
    return typeof plan === "string" && plan ? { plan } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/kien-truc" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "canonical", href: "/kien-truc" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&display=swap",
      },
      { rel: "stylesheet", href: "/phh/site.css" },
      { rel: "stylesheet", href: "/phh/arch/arch.css" },
      { rel: "stylesheet", href: "/phh/motion.css" },
      // Prebuilt Tailwind v3 utilities (scripts/build-phh-tailwind.mjs), last as on the home page.
      { rel: "stylesheet", href: "/phh/tailwind.css" },
      { rel: "preload", as: "script", href: "/phh/arch/arch-app.js" },
    ],
    scripts: [{ src: "/phh/vendor/lucide.min.js", defer: true }],
  }),
  component: KienTruc,
});

const BODY = { __html: bodyHtml };

function KienTruc() {
  useEffect(() => {
    startPage().catch((error: unknown) => console.error(error));
  }, []);
  // The page script owns this markup (canvas, palette, panels), so React must leave it alone.
  return (
    <>
      <MusicToggle />
      <QuestGate />
      <div suppressHydrationWarning dangerouslySetInnerHTML={BODY} />
    </>
  );
}
