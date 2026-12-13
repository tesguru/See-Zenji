import Reveal from "./Reveal";

// Doodle strip: put the file in /public and set the path, e.g. "/doodle.svg".
// It repeats sideways and scales to the strip height.
const DOODLE_SRC = "/images/landing/doodle.png";

const FEATURES = [
  {
    title: "Visited in person",
    text: "Our team inspects every villa before it goes live, and again over time.",
  },
  {
    title: "Photos you can trust",
    text: "What you see is what you’ll find. No wide-angle surprises.",
  },
  {
    title: "Cared for locally",
    text: "A professional host on the island, from first message to checkout.",
  },
  {
    title: "Protected payment",
    text: "Pay once through SeeZenji. We release it to your host for you.",
  },
];

export default function TrustSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="mx-auto max-w-[1440px] px-[18px] py-12 md:px-10 md:py-20 lg:px-[67px]"
    >
      <Reveal as="h2" className="mx-auto max-w-[900px] text-center text-2xl leading-[1.3] font-medium text-[#5b6165] md:text-4xl md:leading-[1.25]">
        <span id="trust-heading">
          We visit every villa before it’s listed so you can book with total <em>confidence</em>
        </span>
      </Reveal>

      <div className="mt-8 overflow-hidden rounded-[28px] border border-line bg-white md:mt-[50px] md:rounded-[32px]">
        <ol className="grid gap-10 px-4 pt-6 pb-10 md:grid-cols-2 md:px-0 md:pt-9 lg:grid-cols-4 lg:gap-0">
          {FEATURES.map((feature, i) => (
            <Reveal
              as="li"
              key={feature.title}
              delay={i * 100}
              className="flex gap-3.5 md:block md:px-9 lg:border-l lg:border-line lg:first:border-l-0"
            >
              <span
                aria-hidden="true"
                className="grid h-10 w-[35px] shrink-0 place-items-center rounded-t-full rounded-b-[3px] border border-line text-[15px] font-medium text-navy"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-semibold md:mt-5 md:text-lg md:font-medium">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-muted">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div
          aria-hidden="true"
          className="h-12 bg-[#f0e4d1] bg-[length:auto_100%] bg-repeat-x md:h-9"
          style={DOODLE_SRC ? { backgroundImage: `url(${DOODLE_SRC})`, backgroundColor: "transparent" } : undefined}
        />
      </div>
    </section>
  );
}
