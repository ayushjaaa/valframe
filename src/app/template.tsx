import type { ReactNode } from "react";

/**
 * Re-mounts on every navigation, so the red curtain lifts each time a page
 * opens — a branded page transition without any JS.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="page-curtain pointer-events-none fixed inset-0 z-[55] flex items-center justify-center bg-brand">
        <span className="font-display text-[min(30vw,280px)] leading-none text-white uppercase">Valframe</span>
      </div>
      {children}
    </>
  );
}
