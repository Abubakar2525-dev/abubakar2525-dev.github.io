import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsDownload } from "react-icons/bs";

import ParticlesContainer from "../components/ParticlesContainer";
import Avatar from "../components/Avatar";
import { topLinkedPages } from "../data/site";
import { workData } from "../data/work";

import { fadeIn } from "../variants";

const skills = ["WordPress", "WooCommerce", "Elementor", "React", "Next.js"];

const stats = [
  { value: "50+", label: "Projects" },
  { value: "20+", label: "Clients" },
  { value: "4+", label: "Years" },
  { value: "95+", label: "PageSpeed" },
];

// Latest client projects, straight from the work data
const recentClients = workData.slice(0, 3);

const reveal = (delay) => ({
  variants: fadeIn("down", delay),
  initial: "hidden",
  animate: "show",
  exit: "hidden",
});

const Home = () => {
  return (
    <div className="bg-primary/60 h-screen flex items-center overflow-hidden">
      {/* text */}
      <div className="w-full h-full bg-gradient-to-r from-primary/80 via-primary/40 to-transparent flex items-center relative z-10">
        <div className="text-center flex flex-col justify-center pt-[90px] pb-[96px] xl:pb-0 xl:text-left h-full container mx-auto">
          {/* availability */}
          <motion.div {...reveal(0.1)} className="mb-5 xl:mb-6 flex justify-center xl:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for new projects
            </span>
          </motion.div>

          {/* title */}
          <motion.h1
            {...reveal(0.2)}
            className="text-[34px] leading-[1.15] md:text-[56px] xl:text-[60px] md:leading-[1.15] font-semibold mb-5 xl:mb-6"
          >
            Turning Vision Into <br />
            <span className="text-accent">Clean, Functional Code</span>
          </motion.h1>

          {/* intro */}
          <motion.div {...reveal(0.3)} className="max-w-md xl:max-w-[560px] mx-auto xl:mx-0 mb-6 xl:mb-8">
            <p className="text-white/70 text-[15px] xl:text-lg leading-relaxed mb-4">
              I&apos;m Abu Bakar, a WordPress Developer &amp; Frontend Specialist helping
              businesses launch fast, beautiful and conversion-ready websites.
            </p>
            <ul className="flex flex-wrap justify-center xl:justify-start gap-2" aria-label="Main skills">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...reveal(0.4)}
            className="flex flex-wrap items-center gap-3 xl:gap-4 justify-center xl:justify-start mb-8 xl:mb-10"
          >
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors duration-300 hover:bg-accent/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Hire me
              <BsArrowRight aria-hidden />
            </Link>
            <Link
              href="/work"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              View projects
            </Link>
            <a
              href="/Abubakar_CV.pdf"
              download="Abubakar_CV.pdf"
              className="inline-flex h-12 items-center gap-2 px-2 text-sm font-medium text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <BsDownload aria-hidden />
              Download CV
            </a>
          </motion.div>

          {/* stats */}
          <motion.dl
            {...reveal(0.5)}
            className="grid grid-cols-4 max-w-md xl:max-w-[520px] mx-auto xl:mx-0 border-t border-white/10 pt-5 xl:pt-6"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse text-center xl:text-left ${i > 0 ? "border-l border-white/10 xl:pl-6" : ""}`}
              >
                <dt className="text-[10px] xl:text-xs uppercase tracking-normal xl:tracking-wider text-white/45">
                  {stat.label}
                </dt>
                <dd className="text-xl xl:text-3xl font-semibold text-white leading-tight tabular-nums">
                  {stat.value.replace("+", "")}
                  <span className="text-accent">+</span>
                </dd>
              </div>
            ))}
          </motion.dl>

          {/* recent clients (desktop) */}
          <motion.div
            {...reveal(0.6)}
            className="hidden xl:flex items-center gap-4 mt-8 text-sm text-white/40"
          >
            <span className="shrink-0">Recent work:</span>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {recentClients.map((project, i) => (
                <li key={project.slug} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-white/25" />}
                  <Link
                    href={`/work/${project.slug}`}
                    className="font-medium text-white/65 transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <nav aria-label="Top linked portfolio pages" className="sr-only">
            {topLinkedPages
              .filter((page) => page.path !== "/")
              .map((page) => (
                <Link key={page.path} href={page.path}>
                  {page.text}
                </Link>
              ))}
          </nav>
        </div>
      </div>

      {/* image */}
      <div className="w-[1280px] h-full absolute right-0 bottom-0 pointer-events-none">
        {/* bg img */}
        <div
          role="img"
          className="bg-none xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat w-full h-full absolute mix-blend-color-dodge translate-z-0"
          aria-hidden
        />

        {/* particles */}
        <ParticlesContainer />

        {/* avatar */}
        <motion.div
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute bottom-0 right-[0px] xl:right-[10%]"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
