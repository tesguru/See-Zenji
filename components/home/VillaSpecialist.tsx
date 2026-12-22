"use client";

import Image from "next/image";
import { useState } from "react";

// Put the files in /public and set the paths, e.g. "/specialist.jpg" and "/wave.svg".
const PHOTO_SRC = "/images/landing/villa-specialist.png";
const WAVE_SRC = ""; // leave blank if the wave is already part of the photo

const field =
  "w-full rounded-2xl border border-line bg-white px-4 text-base text-ink placeholder:text-muted md:text-sm";

export default function VillaSpecialist() {
  const [notice, setNotice] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send new FormData(e.currentTarget) to your API.
    setNotice("This form isn’t connected yet, so nothing was sent.");
  };

  return (
    <section
      aria-labelledby="specialist-heading"
      className="mx-auto max-w-[1440px] px-[18px] py-10 md:px-10 md:py-[76px] lg:px-[67px]"
    >
      <div className="grid overflow-hidden rounded-3xl bg-[#f0e3d0] lg:grid-cols-[486px_1fr] lg:rounded-[32px]">
        <div className="relative h-[316px] bg-[#cdbba0] md:h-[420px] lg:h-auto lg:min-h-[495px]">
          {PHOTO_SRC && (
            <Image src={PHOTO_SRC} alt="" fill sizes="(min-width: 1024px) 486px, 100vw" className="object-cover object-top" />
          )}
          {WAVE_SRC && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={WAVE_SRC} alt="" className="absolute inset-x-0 bottom-6 w-full" />
          )}
        </div>

        <div className="px-[18px] py-6 md:p-10 lg:px-[50px] lg:py-7">
          <div className="max-w-[630px]">
            <h2 id="specialist-heading" className="md:scroll-mt-36 text-[22px] font-semibold md:text-4xl">
              Talk to a villa <em>specialist</em>
            </h2>
            <p className="mt-3 max-w-[430px] text-sm leading-[1.6] text-[#555b60] md:text-[15px]">
              Tell us about your trip and we’ll come back with villas that fit, usually within 24 hours
            </p>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-x-5 md:gap-y-4">
              <input name="name" aria-label="Name" placeholder="Name" autoComplete="name" required className={`${field} h-12`} />
              <input name="email" type="email" aria-label="Email" placeholder="Email" autoComplete="email" required className={`${field} h-12`} />
              {/* The design labels this second field "Name" as well */}
              <input name="secondName" aria-label="Second name field" placeholder="Name" className={`${field} h-12`} />
              <div className="relative">
                <select name="guests" aria-label="Guests" defaultValue="" className={`${field} h-12 appearance-none pr-10 invalid:text-muted`} required>
                  <option value="" disabled>
                    Guest
                  </option>
                  {Array.from({ length: 20 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i ? "guests" : "guest"}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 h-2 w-3 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="m1 1.5 5 5 5-5" />
                </svg>
              </div>
              <textarea
                name="message"
                aria-label="Anything else we should know"
                placeholder="Anything else we should know e.g celebrations, kid’s ages, a coast you love..."
                className={`${field} h-28 resize-none py-4 md:col-span-2`}
              />
              <button type="submit" className="mt-1.5 h-12 rounded-full bg-navy text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_24px_rgba(51,67,79,0.28)] active:translate-y-0 md:col-span-2">
                Start planning my stay
              </button>
              <p role="status" className="text-center text-sm text-[#555b60] empty:hidden md:col-span-2">
                {notice}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
