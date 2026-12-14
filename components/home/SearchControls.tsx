import type { ReactNode } from "react";

type SegmentProps = {
  label: string;
  open: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
};

export function Segment({ label, open, onClick, className = "", children }: SegmentProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className={`min-w-0 flex-1 rounded-full py-3 pl-4 text-left md:pl-[40px] ${className}`}
    >
      <span className="block text-[11px] font-semibold tracking-wide text-muted uppercase md:text-[12px]">{label}</span>
      <span className="mt-0.5 block truncate text-sm font-medium md:mt-1 md:text-[15px]">{children}</span>
    </button>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`h-10 w-px shrink-0 bg-line ${className}`} />;
}

/** Popover that hangs below the search bar. Add padding per panel. */
export function Panel({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className={`absolute top-full z-[80] mt-3 overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_rgb(0_0_0/0.14)] ring-1 ring-line ${className}`}>
      {children}
    </div>
  );
}
