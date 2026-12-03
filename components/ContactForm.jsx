import { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

import { serviceData } from "../data/services";
import { contactEmail } from "../data/site";

const label = "mb-2 block text-sm font-medium text-white/80";

const ContactForm = () => {
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const isSending = status.type === "sending";

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    setStatus({ type: "sending", text: "" });
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      // FormSubmit can answer 200 and still report a failure in the body
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);

      form.reset();
      setStatus({ type: "success", text: "Thank you! Your message has been sent. I'll reply by email." });
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: `Your message wasn't sent. Please try again, or email me at ${contactEmail}.`,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input type="hidden" name="_subject" value="New message from your portfolio" />
      <input type="hidden" name="_template" value="table" />
      {/* Hidden from people; FormSubmit drops messages from bots that fill it in */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>Name</label>
          <input id="contact-name" name="name" required autoComplete="name" className="input" />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>Email</label>
          <input id="contact-email" type="email" name="email" required autoComplete="email" className="input" />
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className={label}>What do you need?</label>
        <div className="relative">
          <select
            id="contact-service"
            name="service"
            required
            defaultValue=""
            className="input cursor-pointer appearance-none pr-12 invalid:text-white/50 [&>option]:bg-primary [&>option]:text-white"
          >
            <option value="" disabled>Select a service</option>
            {serviceData.map(({ title }) => (
              <option key={title}>{title}</option>
            ))}
            <option>Something else</option>
          </select>
          <HiChevronDown aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-white/60" />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={label}>Project details</label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Your goals, timeline and budget, if you have them"
          className="textarea"
        />
      </div>

      <button
        type="submit"
        disabled={isSending}
        className="h-12 w-full rounded-full bg-accent px-8 text-sm font-semibold text-white transition-colors hover:bg-accent/85 disabled:opacity-60 sm:w-auto"
      >
        {isSending ? "Sending…" : "Send message"}
      </button>
      <p
        role="status"
        className={`break-words text-sm font-medium empty:hidden ${status.type === "error" ? "!text-red-400" : "!text-emerald-400"}`}
      >
        {status.text}
      </p>
    </form>
  );
};

export default ContactForm;
