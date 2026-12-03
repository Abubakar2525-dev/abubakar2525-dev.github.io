import { useEffect, useRef, useState } from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";

import TestimonialCard from "./TestimonialCard";

const arrowClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-lg transition-colors hover:border-accent hover:bg-accent disabled:pointer-events-none disabled:opacity-30";

// One page is the visible width plus the gap to the next card
const getPageWidth = (track) => track.clientWidth + parseFloat(getComputedStyle(track).columnGap);

// Native scroll-snap carousel: swipe, trackpad and arrow keys work without extra code
const TestimonialCarousel = ({ items, label }) => {
  const trackRef = useRef(null);
  const [{ page, pages }, setPosition] = useState({ page: 0, pages: 1 });

  useEffect(() => {
    const track = trackRef.current;

    const updatePosition = () => {
      const pageWidth = getPageWidth(track);
      const pages = Math.ceil((track.scrollWidth - 2) / pageWidth);
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const page = atEnd ? pages - 1 : Math.min(Math.round(track.scrollLeft / pageWidth), pages - 1);
      setPosition((current) => (current.page === page && current.pages === pages ? current : { page, pages }));
    };

    const observer = new ResizeObserver(updatePosition);
    observer.observe(track);
    track.addEventListener("scroll", updatePosition, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updatePosition);
    };
  }, []);

  const goTo = (target) => {
    const track = trackRef.current;
    track.scrollTo({ left: target * getPageWidth(track) });
  };

  return (
    <section aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={label}
        className="-my-4 flex snap-x snap-mandatory gap-6 overflow-x-auto rounded-2xl py-4 [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li
            key={item.project}
            className="shrink-0 basis-full snap-start md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
          >
            <TestimonialCard item={item} />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <button type="button" aria-label="Previous" disabled={page === 0} onClick={() => goTo(page - 1)} className={arrowClass}>
          <HiArrowLeft aria-hidden />
        </button>
        <div className="order-first flex w-full justify-center sm:order-none sm:w-auto">
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1} of ${pages}`}
              aria-current={index === page ? "true" : undefined}
              onClick={() => goTo(index)}
              className="group flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === page ? "bg-accent" : "bg-white/30 group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next" disabled={page >= pages - 1} onClick={() => goTo(page + 1)} className={arrowClass}>
          <HiArrowRight aria-hidden />
        </button>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
