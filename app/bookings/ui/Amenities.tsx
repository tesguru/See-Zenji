"use client";

import { useState } from "react";
// Takes the slug rather than the list: icon components can't be passed from a server page.
import { findVilla, type VillaDetail } from "./data";
import Modal from "./Modal";

export default function Amenities({ slug }: { slug: VillaDetail["slug"] }) {
  const [showAll, setShowAll] = useState(false);
  const villa = findVilla(slug);
  if (!villa) return null;

  const list = (className: string) => (
    <ul className={className}>
      {villa.amenities.map(({ label, Icon }) => (
        <li key={label} className="flex items-center gap-3 text-[13px] md:text-sm">
          <span className="grid size-[30px] shrink-0 place-items-center rounded-[10px] border border-[#e3e7ea]">
            <Icon aria-hidden="true" className="size-4" />
          </span>
          {label}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="amenities-heading">
      <h2 id="amenities-heading" className="text-base font-semibold md:text-lg">
        Amenities
      </h2>
      {list("mt-6 grid grid-cols-2 gap-x-4 gap-y-4 md:mt-9 md:grid-cols-3 md:gap-y-5")}
      <button
        type="button"
        onClick={() => setShowAll(true)}
        className="mt-6 h-12 rounded-full bg-[#e6e7e8] px-6 text-sm md:mt-8 md:h-[53px]"
      >
        See all {villa.amenityCount} amenities
      </button>
      <Modal title="Amenities" open={showAll} onClose={() => setShowAll(false)}>
        {list("grid gap-4 sm:grid-cols-2")}
      </Modal>
    </section>
  );
}
