import Link from "next/link";

import Stars from "./Stars";
import { workData } from "../data/work";

const getInitials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const ReviewCard = ({ review }) => {
  const project = workData.find(({ slug }) => slug === review.project);

  return (
    <li className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7">
      <blockquote className="mb-8 flex-1 whitespace-pre-line break-words text-[15px] leading-relaxed text-white/80">
        {review.message}
      </blockquote>

      <div className="mb-5 flex items-center gap-4 border-t border-white/10 pt-6">
        {review.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- photo is an inline data URL
          <img src={review.photo} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover" />
        ) : (
          <span
            aria-hidden
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/20 font-semibold text-white"
          >
            {getInitials(review.name)}
          </span>
        )}
        <div className="min-w-0 break-words">
          <div className="font-semibold leading-snug">{review.name}</div>
          <div className="mt-0.5 text-sm leading-snug text-white/55">{review.role}</div>
          {project && (
            <Link href={`/work/${project.slug}`} className="mt-1 inline-block text-sm text-accent hover:underline">
              {project.title} project
            </Link>
          )}
        </div>
      </div>

      <Stars rating={review.rating} />
    </li>
  );
};

export default ReviewCard;
