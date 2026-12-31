import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import musicAsset from "@/assets/phh/nhac-nen.mp3.asset.json";

// Background music for the vanilla pages. It starts with the visitor's first click or key press
// (browsers refuse sound before that), remembers an explicit "off", and carries its position
// across the full page loads between the home page and /kien-truc.
const PREF_KEY = "phh-music";
const TIME_KEY = "phh-music-time";
const VOLUME = 0.7;

const CSS = `
.phh-music{position:fixed;right:12px;top:8px;z-index:45;width:38px;height:38px;display:grid;place-items:center;padding:0;border-radius:9999px;border:1px solid rgba(201,168,106,.55);background:rgba(28,62,51,.92);color:#e9dcbd;box-shadow:0 6px 16px rgba(0,0,0,.35);cursor:pointer}
.phh-music:hover{background:#244c3f;border-color:rgba(201,168,106,.9)}
.phh-music svg{width:24px;height:24px;overflow:visible}
.phh-music:focus-visible{outline:2px solid #c9a86a;outline-offset:3px}
.phh-music-palace{position:relative;right:auto;top:auto;z-index:auto;width:auto;height:auto;display:flex;flex-direction:column;align-items:center;gap:5px;padding:4px 6px 2px;border:0;border-radius:6px;background:none;box-shadow:none;color:#e6cf9c;filter:drop-shadow(0 3px 6px rgba(4,12,9,.7))}
.phh-music-palace:hover{background:none}
.phh-music-palace svg{width:90px;height:81px}
.phh-music-cap{font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;line-height:1;white-space:nowrap;color:rgba(233,220,189,.8)}
.phh-music[aria-pressed="false"]{color:rgba(233,220,189,.5)}
.phh-music .pm-roof{fill:currentColor;fill-opacity:.28}
.phh-music .pm-lit{fill:#152d25;transition:fill .4s}
.phh-music[aria-pressed="true"] .pm-lit{fill:#f6d98a}
.phh-music .pm-deco{display:none}
.phh-music-palace .pm-deco{display:inline;stroke-width:1.2;opacity:.6}
.phh-music-palace .pm-moon{fill:currentColor;fill-opacity:.07;stroke-width:.8;opacity:.55}
.phh-music .pm-note{fill:currentColor;stroke:none;opacity:0}
@media (max-width:639px){.phh-music:not(.phh-music-palace){top:5px;width:32px;height:32px}}
@media (min-width:640px){.phh-music-palace svg{width:112px;height:101px}.phh-music-cap{font-size:10px}}
@media (prefers-reduced-motion:no-preference){
.phh-music[aria-pressed="true"] .pm-lit{animation:phhLamp 2.6s ease-in-out infinite}
.phh-music[aria-pressed="true"] .pm-note{animation:phhNote 2.8s ease-out infinite}
.phh-music[aria-pressed="true"] .pm-note-2{animation-delay:1.4s}
}
@media (prefers-reduced-motion:reduce){.phh-music[aria-pressed="true"] .pm-note{opacity:.9}}
@keyframes phhLamp{0%,100%{fill:#f6d98a}50%{fill:#d9a94e}}
@keyframes phhNote{0%{opacity:0;translate:0 4px}25%{opacity:1}100%{opacity:0;translate:3px -9px}}
`;

function readPref(): boolean {
  try {
    return localStorage.getItem(PREF_KEY) !== "off";
  } catch {
    return true;
  }
}

function writePref(on: boolean) {
  try {
    localStorage.setItem(PREF_KEY, on ? "on" : "off");
  } catch {
    // Storage refused: the choice simply lasts for this page only.
  }
}

// With slotId the button is drawn as a palace inside that element of the page markup (the home
// page puts one beside its title); without it, as a small round button in the top right corner.
export function MusicToggle({ slotId }: { slotId?: string }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (slotId) setSlot(document.getElementById(slotId));
  }, [slotId]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = VOLUME;
    audio.preload = "none";
    audio.src = musicAsset.url;
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const onMeta = () => {
      try {
        const saved = Number(sessionStorage.getItem(TIME_KEY));
        if (saved > 0 && saved < audio.duration) audio.currentTime = saved;
      } catch {
        // No saved position: start from the beginning.
      }
    };
    audio.addEventListener("loadedmetadata", onMeta, { once: true });

    const savePosition = () => {
      try {
        sessionStorage.setItem(TIME_KEY, String(audio.currentTime));
      } catch {
        // Ignored: the song restarts on the next page.
      }
    };
    window.addEventListener("pagehide", savePosition);

    // First interaction anywhere but on the button itself, whose own handler decides.
    const unlock = (event: Event) => {
      if (event.target instanceof Node && buttonRef.current?.contains(event.target)) return;
      removeUnlock();
      if (readPref() && audio.paused) audio.play().catch(() => {});
    };
    const removeUnlock = () => {
      document.removeEventListener("click", unlock, true);
      document.removeEventListener("keydown", unlock, true);
    };

    if (readPref()) {
      audio.play().catch(() => {
        document.addEventListener("click", unlock, true);
        document.addEventListener("keydown", unlock, true);
      });
    }

    return () => {
      removeUnlock();
      window.removeEventListener("pagehide", savePosition);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      writePref(true);
      audio.play().catch(() => {});
    } else {
      writePref(false);
      audio.pause();
    }
  };

  const label = playing ? "Tắt nhạc nền" : "Bật nhạc nền";
  const button = (
    <button
      ref={buttonRef}
      type="button"
      className={slotId ? "phh-music phh-music-palace" : "phh-music"}
      onClick={toggle}
      aria-pressed={playing}
      aria-label={label}
      title={label}
    >
      <svg
        viewBox={slotId ? "-8 -8 80 72" : "0 0 64 64"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Two-tiered palace hall with upturned eaves; its door and windows light up with the music. */}
        {/* Decoration for the large version: a moon behind the hall and clouds at its foot. */}
        <circle className="pm-deco pm-moon" cx="32" cy="24" r="27" />
        <path className="pm-deco" d="M-7 62H4a3.5 3.5 0 1 0-3.5-3.5M-3 55.5h5a2.5 2.5 0 1 0-2.5-2.5" />
        <path className="pm-deco" d="M71 62H60a3.5 3.5 0 1 1 3.5-3.5M67 55.5h-5a2.5 2.5 0 1 1 2.5-2.5" />
        <path d="M32 5v6" />
        <path className="pm-roof" d="M13 21q7-1 11-10h16q4 9 11 10-4 3-9 3H22q-5 0-9-3z" />
        <path d="M23 24v8M41 24v8" />
        <rect className="pm-lit" x="28" y="26" width="8" height="4" strokeWidth="1.4" />
        <path className="pm-roof" d="M5 42q9-2 14-11h26q5 9 14 11-5 3-10 3H15q-5 0-10-3z" />
        <path d="M15 45v12M49 45v12M10 57h44M5 61h54" />
        <path className="pm-lit" d="M28 57v-6a4 4 0 0 1 8 0v6z" strokeWidth="1.4" />
        <rect className="pm-lit" x="19" y="48" width="5" height="5" strokeWidth="1.4" />
        <rect className="pm-lit" x="40" y="48" width="5" height="5" strokeWidth="1.4" />
        <path className="pm-note" d="M53 14V6l6-1.5v7.3a2.4 2.4 0 1 1-1.4-2.2V6.4l-3.2.8v7.6a2.4 2.4 0 1 1-1.4-2.2z" />
        <path className="pm-note pm-note-2" d="M6 17v-6.5l1.4-.4V17a2.3 2.3 0 1 1-1.4-2.1z" />
      </svg>
      {slotId ? <span className="phh-music-cap">{playing ? "Nhạc · bật" : "Nhạc · tắt"}</span> : null}
    </button>
  );

  return (
    <>
      <style>{CSS}</style>
      {slotId ? (slot ? createPortal(button, slot) : null) : button}
    </>
  );
}
