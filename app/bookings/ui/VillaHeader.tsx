"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LuArrowLeft, LuBath, LuBedDouble, LuLayoutGrid, LuUsers } from "react-icons/lu";
import Modal from "./Modal";
import SaveShare from "./SaveShare";

type Props = {
  title: string;
  photos: string[];
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
};

const tints = ["bg-[#d8d3ca]", "bg-[#c9c6bf]", "bg-[#bfbcb5]", "bg-[#d3cec4]", "bg-[#c4beb2]"];

function Photo({ src, alt, sizes, priority }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  if (!src) return null;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
}

/** Photo gallery, title and quick facts. */
export default function VillaHeader({ title, photos, guests, bedrooms, beds, bathrooms }: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [index, setIndex] = useState(0);
  const toggleSave = () => setSaved((v) => !v);

  const facts = [
    { Icon: LuUsers, text: `${guests} guests` },
    { Icon: LuBedDouble, text: `${bedrooms} Bedrooms, ${beds} Beds` },
    { Icon: LuBath, text: `${bathrooms} Bathrooms` },
  ];

  return (
    <>
      {/* Mobile: swipeable photos with floating controls */}
      <div className="relative -mx-4 md:hidden">
        <div
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex aspect-[390/356] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((src, i) => (
            <div key={i} className={`relative w-full shrink-0 snap-center ${tints[i % tints.length]}`}>
              <Photo src={src} alt={`${title}, photo ${i + 1}`} sizes="100vw" priority={i === 0} />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-4 top-4 flex justify-between">
          <button
            type="button"
            aria-label="Go back"
            onClick={() => (history.length > 1 ? router.back() : router.push("/"))}
            className="grid size-9 place-items-center rounded-full bg-white/90"
          >
            <LuArrowLeft aria-hidden="true" />
          </button>
          <SaveShare overlay saved={saved} onToggleSave={toggleSave} title={title} />
        </div>
        <span className="absolute right-4 bottom-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
          {index + 1}/{photos.length}
        </span>
      </div>

      {/* Tablet and desktop: five-photo grid */}
      <div className="relative hidden h-[360px] grid-cols-4 grid-rows-2 gap-1.5 overflow-hidden rounded-[28px] md:grid lg:h-[446px]">
        {photos.slice(0, 5).map((src, i) => (
          <div key={i} className={`relative ${tints[i]} ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <Photo src={src} alt={`${title}, photo ${i + 1}`} sizes={i === 0 ? "552px" : "276px"} priority={i === 0} />
          </div>
        ))}
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="absolute right-9 bottom-7 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-medium"
        >
          <LuLayoutGrid aria-hidden="true" />
          View all photos
        </button>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6 md:mt-6">
        <div>
          <h1 className="text-[22px] font-semibold md:text-4xl">{title}</h1>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] md:text-sm">
            {facts.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="text-[#6b747b]" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden md:block">
          <SaveShare saved={saved} onToggleSave={toggleSave} title={title} />
        </div>
      </div>

      <Modal title={`All ${photos.length} photos`} open={showAll} onClose={() => setShowAll(false)}>
        <div className="grid gap-3 sm:grid-cols-2">
          {photos.map((src, i) => (
            <div key={i} className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${tints[i % tints.length]}`}>
              <Photo src={src} alt={`${title}, photo ${i + 1}`} sizes="440px" />
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
