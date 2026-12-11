/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/track";

/**
 * Click-to-play demo video. Only the poster loads with the page; the video
 * file is fetched when someone presses play, so the hero stays fast.
 */
export default function DemoVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const play = () => {
    setPlaying(true);
    track("video_play", { video: "portal_demo" });
    // wait a frame for the <video> to mount, then start it
    requestAnimationFrame(() => {
      const v = ref.current;
      if (!v) return;
      v.play().catch(() => {});
      // phones: open fullscreen so the landscape video isn't tiny
      if (window.matchMedia("(max-width: 640px)").matches) {
        const el = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
        if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
        else el.webkitEnterFullscreen?.();
      }
    });
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[16px] bg-black shadow-[0_30px_70px_-30px_rgba(0,0,0,0.45)] md:rounded-[20px]">
      {playing && src ? (
        <video ref={ref} src={src} poster={poster || undefined} controls playsInline preload="auto" className="absolute inset-0 size-full object-cover" />
      ) : (
        <button
          type="button"
          onClick={src ? play : undefined}
          disabled={!src}
          aria-label={src ? `Play video: ${label}` : `${label} — coming soon`}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center disabled:cursor-default"
        >
          {poster ? (
            <img alt="" src={poster} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-enabled:group-hover:scale-105" />
          ) : (
            // no poster yet: a plain branded "browser window" so nothing off-message shows
            <span aria-hidden className="absolute inset-0 flex flex-col bg-[linear-gradient(135deg,#1a1a1a_0%,#2b1414_100%)]">
              <span className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-2.5 rounded-full bg-white/20" />
                ))}
                <span className="ml-3 h-4 w-40 rounded-full bg-white/10" />
              </span>
              <span className="grid flex-1 grid-cols-4 gap-3 p-5 opacity-60">
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} className="rounded-[8px] bg-white/[0.07]" />
                ))}
              </span>
            </span>
          )}
          <span className="absolute inset-0 bg-black/45" />
          <span className="relative flex flex-col items-center gap-3 text-white">
            <span className="flex size-16 items-center justify-center rounded-full bg-brand shadow-lg transition-transform duration-300 group-enabled:group-hover:scale-110 md:size-20">
              <svg viewBox="0 0 24 24" className="ml-1 size-7 fill-white md:size-8" aria-hidden>
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
            <span className="rounded-full bg-black/50 px-3 py-1.5 text-[13px] font-medium backdrop-blur md:text-[14px]">
              {src ? label : "Demo video coming soon"}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
