import { useState } from "react";
import { FaStar } from "react-icons/fa";

import { addReview } from "../data/reviews";

const PHOTO_SIZE = 160;

// Crop the photo to a small square so it can be saved together with the review
const toThumbnail = async (file) => {
  const image = await createImageBitmap(file);
  const side = Math.min(image.width, image.height);
  const canvas = document.createElement("canvas");
  canvas.width = PHOTO_SIZE;
  canvas.height = PHOTO_SIZE;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
  context.drawImage(
    image,
    (image.width - side) / 2,
    (image.height - side) / 2,
    side,
    side,
    0,
    0,
    PHOTO_SIZE,
    PHOTO_SIZE
  );
  return canvas.toDataURL("image/jpeg", 0.8);
};

const ReviewForm = ({ projectSlug = "", onAdded }) => {
  const [rating, setRating] = useState(5);
  const [photo, setPhoto] = useState("");
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const isSending = status.type === "sending";

  const handlePhoto = async (event) => {
    const file = event.target.files[0];
    setPhoto("");
    setStatus({ type: "idle", text: "" });
    if (!file) return;
    try {
      setPhoto(await toThumbnail(file));
    } catch {
      event.target.value = "";
      setStatus({ type: "error", text: "That photo couldn't be opened. Please choose a JPG or PNG." });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const [name, role, message] = ["name", "role", "message"].map((key) => data.get(key).trim());
    if (!name || !role || !message) {
      setStatus({ type: "error", text: "Please fill in your review, name and designation." });
      return;
    }

    setStatus({ type: "sending", text: "" });
    try {
      const review = await addReview({ name, role, message, rating, photo, project: projectSlug });
      onAdded?.(review);
      form.reset();
      setRating(5);
      setPhoto("");
      setStatus({ type: "success", text: "Thank you! Your review is now live on the Testimonials page." });
    } catch {
      setStatus({ type: "error", text: "Your review wasn't sent. Please check your connection and try again." });
    }
  };

  const label = "mb-2 block text-sm font-medium text-white/80";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="review-message" className={label}>Your review</label>
        <textarea id="review-message" name="message" required maxLength={600} className="textarea" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="review-name" className={label}>Name</label>
          <input id="review-name" name="name" required maxLength={60} autoComplete="name" className="input" />
        </div>
        <div>
          <label htmlFor="review-role" className={label}>Designation and company</label>
          <input id="review-role" name="role" required maxLength={80} className="input" />
        </div>
      </div>

      <div>
        <label htmlFor="review-photo" className={label}>Photo (optional)</label>
        <div className="flex items-center gap-4">
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element -- photo is an inline data URL
            <img src={photo} alt="Your photo preview" className="h-14 w-14 shrink-0 rounded-full" />
          )}
          <input
            id="review-photo"
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            className="w-full min-w-0 text-sm text-white/60 file:mr-4 file:h-11 file:cursor-pointer file:rounded-full file:border-0 file:bg-white/10 file:px-5 file:text-sm file:font-medium file:text-white hover:file:bg-white/20"
          />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Rating</legend>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} className="cursor-pointer rounded p-1.5 text-3xl first:pl-0 focus-within:outline focus-within:outline-2 focus-within:outline-accent">
              <input
                type="radio"
                name="rating"
                value={star}
                checked={rating === star}
                onChange={() => setRating(star)}
                className="sr-only"
              />
              <span className="sr-only">{star} out of 5</span>
              <FaStar aria-hidden className={star <= rating ? "text-amber-400" : "text-white/20"} />
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={isSending}
        className="h-12 w-full rounded-full bg-accent px-8 text-sm font-semibold text-white transition-colors hover:bg-accent/85 disabled:opacity-60 sm:w-auto"
      >
        {isSending ? "Submitting…" : "Submit review"}
      </button>
      <p className="text-sm">Your review, name and photo will be visible to everyone on the Testimonials page.</p>
      <p role="status" className={`text-sm font-medium ${status.type === "error" ? "!text-red-400" : "!text-emerald-400"}`}>
        {status.text}
      </p>
    </form>
  );
};

export default ReviewForm;
