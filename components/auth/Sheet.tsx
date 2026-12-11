"use client";
import { useEffect, useRef } from "react";

// Centered modal on desktop, bottom sheet on mobile (see auth.css).
export function Sheet({ label, onClose, children, className = "" }: { label: string; onClose: () => void; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className={`a-dialog ${className}`} aria-label={label} onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <span className="a-handle" aria-hidden />
      {children}
    </dialog>
  );
}
