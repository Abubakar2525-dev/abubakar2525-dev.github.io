import { motion } from "framer-motion";
import Link from "next/link";

import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import WorkGrid from "../../components/WorkGrid";
import { fadeIn } from "../../variants";

const Work = () => {
  return (
    <div className="min-h-screen bg-primary/30 pt-[140px] pb-32 xl:pb-20 flex flex-col items-center">
      <Circles />
      <div className="container mx-auto xl:max-w-[1100px]">
        <div className="flex flex-col gap-y-12">
          {/* text */}
          <div className="text-center flex flex-col items-center">
            <motion.span
              variants={fadeIn("up", 0.1)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent"
            >
              Selected projects
            </motion.span>
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2"
            >
              My work <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.4)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="max-w-[620px] mx-auto text-white/60"
            >
              Real websites and web apps built for businesses across healthcare, e-commerce, B2B services and AI. Each one combines clean design, solid development and a focus on results.
            </motion.p>
            <motion.div
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="sr-only"
            >
              <Link
                href="/services"
                className="btn rounded-[10px] border border-white/30 px-5 py-2 text-sm hover:border-accent hover:text-accent transition-all"
              >
                Explore Services
              </Link>
              <Link
                href="/contact"
                className="btn rounded-[10px] bg-accent border border-accent px-5 py-2 text-sm hover:bg-accent/80 transition-all"
              >
                Discuss Your Website
              </Link>
            </motion.div>
          </div>

          {/* grid */}
          <motion.section
            aria-label="Projects"
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="relative z-20 w-full"
          >
            <WorkGrid />
          </motion.section>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
