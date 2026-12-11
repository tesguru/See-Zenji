"use client";
import { useEffect, useRef } from "react";

export function Dialog({ title, onClose, footer, children }: {
  title: string; onClose: () => void; footer: React.ReactNode; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <dialog ref={ref} className="s-dialog" aria-label={title} onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="s-dialog-head"><h2>{title}</h2><button type="button" aria-label="Close" onClick={onClose}>✕</button></div>
      <div className="s-dialog-body">{children}</div>
      <div className="s-dialog-foot">{footer}</div>
    </dialog>
  );
}
