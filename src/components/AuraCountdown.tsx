"use client";

import { useEffect, useState } from "react";

const START_SECONDS = 2 * 24 * 60 * 60 + 14 * 60 * 60 + 32 * 60 + 9; // 2d 14h 32m 09s

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function AuraCountdown() {
  const [left, setLeft] = useState(START_SECONDS);

  useEffect(() => {
    const id = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : START_SECONDS)), 1000);
    return () => clearInterval(id);
  }, []);

  const days = Math.floor(left / 86400);
  const hours = Math.floor((left % 86400) / 3600);
  const minutes = Math.floor((left % 3600) / 60);
  const seconds = left % 60;
  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="absolute top-[50px] left-1/2 z-10 flex -translate-x-1/2 items-center gap-[10px] text-center">
      {units.map((u, i) => (
        <span key={u.label} className="flex items-center gap-[10px]">
          <span className="flex flex-col items-center">
            <span className="tabular-nums text-[32px] font-bold sm:text-[40px]">{pad(u.value)}</span>
            <span className="text-[14px] text-black/50">{u.label}</span>
          </span>
          {i < units.length - 1 && <span className="text-[32px] font-bold sm:text-[40px]">:</span>}
        </span>
      ))}
    </div>
  );
}
