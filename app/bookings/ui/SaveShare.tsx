"use client";

import { useState } from "react";
import { LuHeart, LuShare } from "react-icons/lu";

/** `overlay`: round buttons on the mobile photo. Otherwise text buttons beside the title. */
export default function SaveShare({ saved, onToggleSave, title, overlay = false }: {
  saved: boolean;
  onToggleSave: () => void;
  title: string;
  overlay?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: location.href });
      } else {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // The visitor closed the share sheet, or sharing is blocked.
    }
  };

  const button = overlay
    ? "grid size-9 place-items-center rounded-full bg-white/90"
    : "flex items-center gap-1.5 text-sm hover:underline";
  const heart = <LuHeart aria-hidden="true" className={saved ? "fill-rose-500 text-rose-500" : ""} />;

  const saveButton = (
    <button type="button" onClick={onToggleSave} aria-pressed={saved} aria-label="Save villa" className={button}>
      {heart}
      {!overlay && (saved ? "Saved" : "Save")}
    </button>
  );
  const shareButton = (
    <button type="button" onClick={share} aria-label="Share villa" className={button}>
      <LuShare aria-hidden="true" />
      {!overlay && (copied ? "Link copied" : "Share")}
    </button>
  );

  return (
    <div className={`flex ${overlay ? "gap-3" : "gap-6"}`}>
      {overlay ? saveButton : shareButton}
      {overlay ? shareButton : saveButton}
    </div>
  );
}
