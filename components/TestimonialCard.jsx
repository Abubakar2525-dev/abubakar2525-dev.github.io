import Link from "next/link";
import { FaQuoteLeft } from "react-icons/fa";
import { HiArrowUpRight, HiCheck } from "react-icons/hi2";

import Stars from "./Stars";

// Shows the client's quote, or factual project highlights when there is no quote
const TestimonialCard = ({ item }) => (
  <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#1b1c2e] p-6 shadow-lg shadow-black/20 transition duration-300 hover:border-white/25 hover:shadow-xl hover:shadow-black/30 motion-safe:hover:-translate-y-1 sm:p-7">
    <div className="mb-7 flex items-center justify-between gap-4">
      <div
        className={`flex h-14 min-w-[56px] items-center justify-center rounded-xl px-2 ${
          item.logo && !item.logoOnDark ? "bg-white" : "border border-white/10 bg-primary"
        }`}
      >
        {item.logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- small pre-optimized logo
          <img src={item.logo} alt="" decoding="async" className="max-h-11 max-w-[150px] object-contain" />
        ) : (
          <span aria-hidden className="text-lg font-semibold">{item.company[0]}</span>
        )}
      </div>
      {item.quote && <FaQuoteLeft aria-hidden className="shrink-0 text-2xl text-accent" />}
    </div>

    {item.rating && (
      <div className="mb-4">
        <Stars rating={item.rating} />
      </div>
    )}

    {item.quote ? (
      <blockquote className="flex-1 text-[15px] leading-relaxed text-white/80">{item.quote}</blockquote>
    ) : (
      <div className="flex-1">
        <div className="mb-3 text-sm text-white/55">Project highlights</div>
        <ul className="space-y-3 text-[15px] leading-relaxed text-white/80">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <HiCheck aria-hidden className="mt-1 shrink-0 text-accent" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    )}

    <div className="mt-7 border-t border-white/10 pt-5">
      <h2 className="font-semibold leading-snug">{item.company}</h2>
      <div className="mt-0.5 text-sm text-white/55">{item.category}</div>
      <div className="mt-3 flex flex-wrap gap-x-5 text-sm">
        <Link
          href={`/work/${item.project}`}
          aria-label={`${item.company} case study`}
          className="py-1.5 text-white/80 transition-colors hover:text-white hover:underline"
        >
          Case study
        </Link>
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.company} live website (opens in a new tab)`}
            className="inline-flex items-center gap-1 py-1.5 text-white/80 transition-colors hover:text-white hover:underline"
          >
            Live website <HiArrowUpRight aria-hidden />
          </a>
        )}
      </div>
    </div>
  </article>
);

export default TestimonialCard;
