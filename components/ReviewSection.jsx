import { FaWhatsapp } from "react-icons/fa";

import ReviewForm from "./ReviewForm";
import { firebaseProjectId } from "../data/reviews";
import { getWhatsAppUrl } from "../data/site";

// Pass a project to collect a review for that project
const ReviewSection = ({ project, onAdded }) => (
  <section
    id="review"
    aria-labelledby="review-heading"
    className="mx-auto max-w-[720px] scroll-mt-28 rounded-2xl border border-white/10 bg-primary/60 p-6 sm:p-10"
  >
    <h2 id="review-heading" className="mb-2 text-2xl font-semibold">Leave a review</h2>
    <p className="mb-8">
      {project
        ? `Were you part of the ${project.title} project? Tell others how it went.`
        : "Have we worked together? Tell others how it went."}
    </p>
    {firebaseProjectId ? (
      <ReviewForm projectSlug={project?.slug} onAdded={onAdded} />
    ) : (
      <a
        href={getWhatsAppUrl(`Hi Abu Bakar, I'd like to leave a review about ${project ? project.title : "our project"}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
      >
        <FaWhatsapp aria-hidden className="text-lg" />
        Send on WhatsApp
      </a>
    )}
  </section>
);

export default ReviewSection;
