import { FaStar } from "react-icons/fa";

const Stars = ({ rating }) => (
  <div role="img" aria-label={`Rated ${rating} out of 5`} className="flex gap-1 text-lg">
    {[1, 2, 3, 4, 5].map((star) => (
      <FaStar key={star} aria-hidden className={star <= rating ? "text-amber-400" : "text-white/15"} />
    ))}
  </div>
);

export default Stars;
