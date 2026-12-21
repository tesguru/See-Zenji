"use client";

import { useEffect, useRef } from "react";
import { LuX } from "react-icons/lu";

export default function Modal({ title, open, onClose, widthClass = "w-[min(900px,calc(100vw-24px))]", children }: {
  title: string;
  open: boolean;
  onClose: () => void;
  widthClass?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-auto max-h-[90dvh] ${widthClass} max-w-none overflow-y-auto rounded-3xl p-0 text-[#1d2125] backdrop:bg-black/60`}
    >
      <div className="p-5 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full bg-[#e6e7e8]">
            <LuX aria-hidden="true" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </dialog>
  );
}
