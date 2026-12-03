import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";

import Circles from "../../components/Circles";
import ReviewCard from "../../components/ReviewCard";
import ReviewSection from "../../components/ReviewSection";
import TestimonialCarousel from "../../components/TestimonialCarousel";
import { firebaseProjectId, getReviews } from "../../data/reviews";
import { testimonials } from "../../data/testimonials";
import { workData } from "../../data/work";
import { fadeIn } from "../../variants";

const reveal = (delay) => ({
  variants: fadeIn("up", delay),
  initial: "hidden",
  animate: "show",
  exit: "hidden",
});

const revealOnScroll = {
  variants: fadeIn("up", 0.1),
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.1 },
};

const Testimonials = ({ items }) => {
  const [reviews, setReviews] = useState([]);
  const hasQuotes = items.some(({ quote }) => quote);

  useEffect(() => {
    if (!firebaseProjectId) return;
    // The page is complete without visitor reviews, so a failed request only hides them
    getReviews().then(setReviews).catch(console.error);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-primary/30 pt-[120px] xl:pt-[140px] pb-48 xl:pb-24">
        <Circles />

        <div className="container relative z-20 mx-auto xl:max-w-[1100px]">
          <motion.div {...reveal(0.2)} className="mx-auto mb-12 max-w-[720px] text-center">
            <h1 className="mb-4 text-[34px] xl:text-[54px] font-semibold leading-[1.15]">
              Trusted by Businesses <span className="text-accent">Worldwide</span>
            </h1>
            <p className="mx-auto max-w-[560px] [text-wrap:balance]">
              {hasQuotes
                ? "Feedback from businesses and teams I've worked with to bring their digital ideas to life."
                : "A closer look at the websites and products I've built to bring digital ideas to life."}
            </p>
          </motion.div>

          <motion.div {...reveal(0.3)} className="mb-24">
            <TestimonialCarousel items={items} label={hasQuotes ? "Client testimonials" : "Project highlights"} />
          </motion.div>

          {reviews.length > 0 && (
            <section aria-labelledby="reviews-heading" className="mb-24">
              <h2 id="reviews-heading" className="mb-8 text-center text-2xl font-semibold">Client reviews</h2>
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </ul>
            </section>
          )}

          <motion.div {...revealOnScroll}>
            <ReviewSection onAdded={(review) => setReviews((current) => [review, ...current])} />
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
};

export const getStaticProps = () => {
  const isPreview = process.env.NODE_ENV === "development";

  const items = testimonials.map(({ quote, rating, highlights, status, ...testimonial }) => {
    const { title, link } = workData.find(({ slug }) => slug === testimonial.project);
    const showQuote = status === "approved" || isPreview;

    return {
      ...testimonial,
      company: title,
      link: link.startsWith("http") ? link : null,
      // Unapproved quotes and ratings are left out of the production build entirely
      ...(showQuote ? { quote, rating } : { highlights }),
    };
  });

  return { props: { items } };
};

export default Testimonials;
