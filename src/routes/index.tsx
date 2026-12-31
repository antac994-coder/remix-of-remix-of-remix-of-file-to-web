import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { lovable } from "@/integrations/lovable-client";
import { MusicToggle } from "@/components/MusicToggle";
import { QuestGate } from "@/components/QuestGate";
import { afterPhhScripts, initPhhCloud, phhSessionUserId } from "@/lib/phh-cloud";

// The whole Phủ Hách Hòa site is a self-contained vanilla page: its markup lives in
// content/phh-body.html, its stylesheet and scripts in public/phh/. The markup is
// server-rendered here; the page scripts start once the signed-in user's data has been loaded
// from Lovable Cloud into the storage they read (src/lib/phh-cloud.ts).
import bodyHtml from "../../content/phh-body.html?raw";
import logoAsset from "@/assets/phh/phh-logo-full.webp.asset.json";

// The opening screen shows once per browser session. This runs before first paint so a visitor
// who already entered never sees it flash; the component below then removes it.
const INTRO_SEEN_KEY = "phh-intro-seen";
const INTRO_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}"))document.documentElement.classList.add("phh-intro-seen")}catch(e){}`;
const INTRO_OPEN_MS = 1500;

const TITLE = "Phủ Hách Hòa — 赫和府 · Triều Đại Hòa";
const DESCRIPTION =
  "Cổng thông tin Phủ Hách Hòa (GHA) — Triều Đại Hòa, kinh thành Trường An: hậu cung, triều đình, cơ chế, địa đồ, nội quy và hướng dẫn cho thành viên.";

// motion.js comes last: it adds scroll reveals to the markup the page scripts have finished with.
const APP_SCRIPTS = ["/phh/map-labels.js", "/phh/map-view.js", "/phh/rules-ui.js", ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/phh/app-${n}.js`), "/phh/tables.js", "/phh/motion.js"];

// What search engines read about the site as a whole; it states only what the page itself says.
const SITE_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Phủ Hách Hòa",
  alternateName: ["赫和府", "GHA"],
  description: DESCRIPTION,
  inLanguage: "vi",
});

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

// The scripts share globals and must run in order, after the cloud data is in place.
async function startPage(): Promise<void> {
  if (pageStarted) return;
  pageStarted = true;
  await initPhhCloud();
  for (const src of APP_SCRIPTS) await loadScript(src);
  afterPhhScripts();
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: "Phủ Hách Hòa" },
      { property: "og:locale", content: "vi_VN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&display=swap",
      },
      { rel: "stylesheet", href: "/phh/site.css" },
      { rel: "stylesheet", href: "/phh/motion.css" },
      // Prebuilt Tailwind v3 utilities (scripts/build-phh-tailwind.mjs). Last, where the runtime
      // used to inject its styles, so the cascade is unchanged.
      { rel: "stylesheet", href: "/phh/tailwind.css" },
      // The page scripts start after the visitor's data has loaded; fetching them meanwhile
      // means they run the moment it has.
      ...APP_SCRIPTS.map((href) => ({ rel: "preload", as: "script", href })),
    ],
    scripts: [
      { children: INTRO_SEEN_SCRIPT },
      // Deferred: the icon library is only called by the page scripts, which start later.
      { src: "/phh/vendor/lucide.min.js", defer: true },
      { type: "application/ld+json", children: SITE_JSON_LD },
    ],
  }),
  component: Index,
});

const BODY = { __html: bodyHtml };

type IntroState = "shown" | "opening" | "gone";

// Opening screen: the palace doors stand closed over the home page and part when the visitor enters.
function IntroGate({ onGone }: { onGone: () => void }) {
  const [state, setState] = useState<IntroState>("shown");

  useEffect(() => {
    if (document.documentElement.classList.contains("phh-intro-seen")) setState("gone");
  }, []);

  useEffect(() => {
    if (state === "gone") onGone();
  }, [state, onGone]);

  useEffect(() => {
    if (state !== "opening") return;
    const root = document.documentElement;
    root.classList.add("phh-intro-opening");
    const timer = window.setTimeout(() => {
      root.classList.remove("phh-intro-opening");
      root.classList.add("phh-intro-seen");
      setState("gone");
    }, INTRO_OPEN_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (state === "gone") return null;

  const enter = () => {
    if (state !== "shown") return;
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Private browsing can refuse storage; the screen then simply shows again next visit.
    }
    setState("opening");
  };

  return (
    <div
      className={state === "opening" ? "phh-intro is-opening" : "phh-intro"}
      role="dialog"
      aria-modal="true"
      aria-label="Phủ Hách Hòa"
    >
      <div className="phh-intro-door phh-intro-door-left" aria-hidden="true" />
      <div className="phh-intro-door phh-intro-door-right" aria-hidden="true" />
      <div className="phh-intro-light" aria-hidden="true" />
      <div className="phh-intro-content">
        <img
          className="phh-intro-logo"
          src={logoAsset.url}
          alt="Phủ Hách Hòa — 赫和府"
          width={661}
          height={720}
        />
        <p className="phh-intro-line">Triều Đại Hòa · Kinh thành Trường An</p>
        <button type="button" className="phh-intro-enter" onClick={enter} autoFocus>
          Nhập phủ
        </button>
      </div>
    </div>
  );
}

const SESSION_RELOAD_KEY = "phh-session-reload";

// The page scripts hold the data of the account they started with. When the session changes
// afterwards (signed in or out in another tab, or by the editor preview), the page starts again.
function SessionWatcher() {
  const { data: session, isPending, error } = lovable.auth.useSession();
  const current = session?.user.id ?? null;
  useEffect(() => {
    if (isPending || error) return;
    const check = () => {
      const loaded = phhSessionUserId();
      // The page may still be loading its data; look again once it has.
      if (loaded === undefined || loaded === current) return loaded !== undefined;
      // At most one automatic reload a minute, so a disagreement can never loop.
      const last = Number(window.sessionStorage.getItem(SESSION_RELOAD_KEY) ?? 0);
      if (Date.now() - last < 60_000) return true;
      window.sessionStorage.setItem(SESSION_RELOAD_KEY, String(Date.now()));
      window.location.reload();
      return true;
    };
    if (check()) return;
    const timer = window.setInterval(() => {
      if (check()) window.clearInterval(timer);
    }, 500);
    return () => window.clearInterval(timer);
  }, [current, isPending, error]);
  return null;
}

function Index() {
  const [entered, setEntered] = useState(false);
  const onEntered = useCallback(() => setEntered(true), []);
  useEffect(() => {
    startPage().catch((error: unknown) => console.error(error));
  }, []);
  // The page scripts take over this markup (tabs, icons, forms), so React must leave it alone.
  return (
    <>
      <IntroGate onGone={onEntered} />
      <SessionWatcher />
      <MusicToggle slotId="phh-music-slot" />
      <QuestGate ready={entered} />
      <div id="phh-root" suppressHydrationWarning dangerouslySetInnerHTML={BODY} />
    </>
  );
}
