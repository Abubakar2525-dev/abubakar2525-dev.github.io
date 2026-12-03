import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CountUp from "react-countup";
import {
  FaBootstrap,
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaPhp,
  FaReact,
  FaShoppingCart,
  FaWordpress,
} from "react-icons/fa";
import { RxCheck } from "react-icons/rx";
import {
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiAdobexd,
  SiCanva,
  SiElementor,
  SiFramer,
  SiJquery,
  SiNextdotjs,
} from "react-icons/si";

import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";

// Keep in step with the stats on the home page
const stats = [
  { value: 4, label: "Years of experience" },
  { value: 20, label: "Clients" },
  { value: 50, label: "Projects" },
  { value: 95, label: "PageSpeed score" },
];

// Keep in step with public/Abubakar_CV.pdf
const experience = [
  {
    role: "WordPress & Front-End Developer",
    company: "Backendz",
    period: "July 2022 – Present",
    text: "Building fast, responsive websites with Elementor, adding payment gateways and e-commerce features, and turning Figma and PSD designs into pixel-perfect pages.",
  },
  {
    role: "Senior WordPress Developer",
    company: "Top Remotely",
    period: "January 2025",
    text: "Leading end-to-end WordPress and WooCommerce development for international clients, with a focus on performance and clean, documented code.",
  },
  {
    role: "Frontend & WordPress Developer",
    company: "Appointment Setter",
    period: "August 2024",
    text: "Developing and optimizing WooCommerce websites, and customizing themes and plugins around each client's business needs.",
  },
];

const skillGroups = [
  {
    title: "WordPress & e-commerce",
    skills: [
      { name: "WordPress", Icon: FaWordpress },
      { name: "WooCommerce", Icon: FaShoppingCart },
      { name: "Elementor", Icon: SiElementor },
      { name: "PHP", Icon: FaPhp },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", Icon: FaHtml5 },
      { name: "CSS3", Icon: FaCss3 },
      { name: "JavaScript", Icon: FaJs },
      { name: "React", Icon: FaReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Bootstrap", Icon: FaBootstrap },
      { name: "jQuery", Icon: SiJquery },
      { name: "Framer Motion", Icon: SiFramer },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Figma", Icon: FaFigma },
      { name: "Adobe XD", Icon: SiAdobexd },
      { name: "Photoshop", Icon: SiAdobephotoshop },
      { name: "Illustrator", Icon: SiAdobeillustrator },
      { name: "Canva", Icon: SiCanva },
    ],
  },
];

const reasons = [
  "Fast communication and on-time delivery",
  "Clean, maintainable and scalable code",
  "Mobile-first responsive design",
  "SEO-friendly websites by default",
  "Post-launch support included",
  "International client experience",
];

const reveal = (delay) => ({
  variants: fadeIn("up", delay),
  initial: "hidden",
  animate: "show",
  exit: "hidden",
});

const SectionHeading = ({ id, children }) => (
  <h2 id={id} className="mb-8 text-2xl xl:text-3xl font-semibold">
    {children} <span className="text-accent">.</span>
  </h2>
);

const About = () => {
  return (
    <div className="min-h-screen bg-primary/30 pt-[120px] xl:pt-[140px] pb-32 xl:pb-24">
      <Circles />

      <div className="container relative z-20 mx-auto xl:max-w-[1100px]">
        {/* intro */}
        <div className="mb-16 grid items-center gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          <motion.div
            {...reveal(0.2)}
            className="relative mx-auto aspect-[4/5] w-full max-w-[300px] lg:max-w-none overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-accent/25"
          >
            <Image
              src="/avatar.png"
              alt="Abu Bakar Saddique"
              fill
              priority
              sizes="360px"
              className="object-cover object-bottom"
            />
          </motion.div>

          <motion.div {...reveal(0.3)} className="text-center lg:text-left">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              About me
            </span>
            <h1 className="mb-6 text-[32px] xl:text-[46px] font-semibold leading-[1.15]">
              Full Stack Developer <span className="text-accent">&amp;</span> WordPress Specialist
            </h1>
            <div className="space-y-4">
              <p>
                I&apos;m Abu Bakar Saddique, a developer based in Islamabad, Pakistan. For over 4 years
                I&apos;ve been building custom websites and online stores for clients worldwide, mostly
                with WordPress, WooCommerce and modern frontend tools.
              </p>
              <p>
                I care about the details that make a website work: fast loading, clean code and a
                layout that feels easy on every screen. My goal is a site that looks great and brings
                you real results.
              </p>
            </div>
            <div className="sr-only">
              <Link href="/services">View WordPress Services</Link>
              <Link href="/work">See Portfolio Projects</Link>
            </div>
          </motion.div>
        </div>

        {/* stats */}
        <motion.dl
          {...reveal(0.4)}
          className="mb-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end bg-primary p-6 text-center">
              <dt className="text-sm text-white/55">{stat.label}</dt>
              <dd className="mb-1 text-3xl xl:text-4xl font-semibold tabular-nums">
                <CountUp start={0} end={stat.value} duration={2} />
                <span className="text-accent">+</span>
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* experience */}
        <motion.section {...reveal(0.5)} aria-labelledby="experience-heading" className="mb-20">
          <SectionHeading id="experience-heading">Experience</SectionHeading>
          <ol className="border-t border-white/10">
            {experience.map((job) => (
              <li
                key={job.company}
                className="grid gap-2 border-b border-white/10 py-7 md:grid-cols-[200px_1fr] md:gap-8"
              >
                <span className="text-sm text-white/50 md:pt-1">{job.period}</span>
                <div>
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <span className="mb-3 block text-sm font-medium text-accent">{job.company}</span>
                  <p className="text-[15px]">{job.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.section>

        {/* skills */}
        <motion.section {...reveal(0.6)} aria-labelledby="skills-heading" className="mb-20">
          <SectionHeading id="skills-heading">Skills</SectionHeading>
          <div className="space-y-8">
            {skillGroups.map((group) => (
              <div key={group.title} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-8">
                <h3 className="text-sm text-white/50 md:pt-2.5">{group.title}</h3>
                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map(({ name, Icon }) => (
                    <li
                      key={name}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/80"
                    >
                      <Icon aria-hidden className="text-lg text-accent" />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* why work with me */}
        <motion.section {...reveal(0.7)} aria-labelledby="reasons-heading">
          <SectionHeading id="reasons-heading">Why work with me</SectionHeading>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 text-[15px] text-white/75">
                <RxCheck aria-hidden className="mt-1 shrink-0 text-lg text-accent" />
                {reason}
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
