import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : ""} ${className}`.trim()}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-palm">{eyebrow}</p>
      ) : null}
      <h2 className={`font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl ${eyebrow ? "mt-3" : ""}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-lg leading-8 text-ink-muted ${center ? "mx-auto" : "max-w-2xl"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
