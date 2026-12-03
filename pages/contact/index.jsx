import { MotionConfig, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import { RiLinkedinLine } from "react-icons/ri";

import Circles from "../../components/Circles";
import ContactForm from "../../components/ContactForm";
import { socialData } from "../../components/Socials";
import { contactEmail, getWhatsAppUrl } from "../../data/site";
import { fadeIn } from "../../variants";

const reveal = (delay) => ({
  variants: fadeIn("up", delay),
  initial: "hidden",
  animate: "show",
  exit: "hidden",
});

const contactMethods = [
  {
    name: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
    Icon: HiOutlineEnvelope,
  },
  {
    name: "WhatsApp",
    value: "+92 311 7577270",
    href: getWhatsAppUrl("Hi Abu Bakar, I'd like to discuss a project."),
    Icon: FaWhatsapp,
  },
  {
    name: "LinkedIn",
    value: "Abu Bakar Saddique",
    href: socialData.find(({ name }) => name === "LinkedIn").link,
    Icon: RiLinkedinLine,
  },
  {
    name: "Location",
    value: "Islamabad, Pakistan",
    Icon: HiOutlineMapPin,
  },
];

const ContactMethod = ({ name, value, href, Icon }) => {
  const content = (
    <>
      <span
        aria-hidden
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xl text-accent transition-colors group-hover:border-accent/60"
      >
        <Icon />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-white/55">{name}</span>
        <span className="block break-words font-medium group-hover:underline">{value}</span>
      </span>
    </>
  );

  if (!href) return <div className="flex items-center gap-4">{content}</div>;

  return (
    <a
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center gap-4"
    >
      {content}
    </a>
  );
};

const Contact = () => (
  <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-primary/30 pt-[120px] xl:pt-[140px] pb-48 xl:pb-24">
      <Circles />

      <div className="container relative z-20 mx-auto grid gap-12 lg:grid-cols-[2fr_3fr] xl:max-w-[1100px] xl:gap-20">
        <motion.div {...reveal(0.2)}>
          <h1 className="mb-5 text-[34px] xl:text-[54px] font-semibold leading-[1.15]">
            Let&apos;s <span className="text-accent">connect.</span>
          </h1>
          <p className="mb-10 max-w-[440px]">
            Have a website, online store or web app in mind? Send me the details, or reach me directly.
          </p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {contactMethods.map((method) => (
              <li key={method.name}>
                <ContactMethod {...method} />
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.section
          {...reveal(0.3)}
          aria-labelledby="contact-form-heading"
          className="rounded-2xl border border-white/10 bg-primary/60 p-6 sm:p-10"
        >
          <h2 id="contact-form-heading" className="mb-8 text-2xl font-semibold">Tell me about your project</h2>
          <ContactForm />
        </motion.section>
      </div>
    </div>
  </MotionConfig>
);

export default Contact;
