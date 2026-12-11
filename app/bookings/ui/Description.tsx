"use client";

import { useState } from "react";

export default function Description({ text, more }: { text: string; more: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="text-sm leading-[1.6] text-[#6b747b] md:text-[15px]">
      <p>{text}</p>
      {expanded && <p className="mt-3">{more}</p>}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="mt-6 h-12 rounded-full bg-[#e6e7e8] px-6 text-sm text-[#1d2125] md:mt-8 md:h-[53px]"
      >
        {expanded ? "See less" : "See more"}
      </button>
    </div>
  );
}
