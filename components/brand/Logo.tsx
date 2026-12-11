import Image from "next/image";
import Link from "next/link";

type Props = {
  className?: string;
  priority?: boolean;
};

export default function Logo({ className = "w-[124px] md:w-[190px]", priority = false }: Props) {
  return (
    <Link href="/" className="inline-block shrink-0" aria-label="SeeZenji home">
      <Image
        src="/brand/seezenji-logo-color.png"
        alt="SeeZenji"
        width={800}
        height={220}
        priority={priority}
        sizes="205px"
        className={`h-auto ${className}`}
      />
    </Link>
  );
}
