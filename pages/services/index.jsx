import { motion } from "framer-motion";
import Link from "next/link";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import ServiceGrid from "../../components/ServiceGrid";
import { processSteps } from "../../data/services";
import { fadeIn } from "../../variants";

const Services = () => {
  return (
    <div className="min-h-screen bg-primary/30 pt-[140px] pb-32 xl:pb-20 flex flex-col items-center">
      <Circles />
      <div className="container mx-auto xl:max-w-[1100px]">
        <div className="flex flex-col gap-y-16">
          {/* text */}
          <div className="text-center flex flex-col items-center">
            <motion.span
              variants={fadeIn("up", 0.1)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent"
            >
              What I do
            </motion.span>
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2"
            >
              My services <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[620px] mx-auto text-white/60"
            >
              End-to-end web solutions that help businesses grow online. From design and development to SEO and speed, I build websites that look great, load fast and turn visitors into customers.
            </motion.p>
            <motion.div
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="sr-only"
            >
              <Link
                href="/work"
                className="btn rounded-[10px] border border-white/30 px-5 py-2 text-sm hover:border-accent hover:text-accent transition-all"
              >
                View Related Work
              </Link>
              <Link
                href="/contact"
                className="btn rounded-[10px] bg-accent border border-accent px-5 py-2 text-sm hover:bg-accent/80 transition-all"
              >
                Start a Project
              </Link>
            </motion.div>
          </div>

          {/* services */}
          <motion.section
            aria-label="Services"
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <ServiceGrid />
          </motion.section>

          {/* process */}
          <motion.section
            aria-labelledby="process-heading"
            variants={fadeIn("up", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="relative z-20"
          >
            <div className="text-center mb-10">
              <h3 id="process-heading" className="text-2xl xl:text-3xl font-semibold mb-3">
                How I work <span className="text-accent">.</span>
              </h3>
              <p className="max-w-[520px] mx-auto text-white/60">
                A simple, transparent process that keeps every project on time and on target.
              </p>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <span className="mb-4 flex items-center justify-center w-10 h-10 rounded-full border border-accent/50 text-accent text-sm font-semibold tabular-nums">
                    {index + 1}
                  </span>
                  <h4 className="text-lg font-semibold mb-2">{step.title}</h4>
                  <p className="text-sm leading-relaxed text-white/55">{step.description}</p>
                </li>
              ))}
            </ol>
          </motion.section>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Services;
