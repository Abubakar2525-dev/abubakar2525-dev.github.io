import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RxArrowRight, RxExternalLink } from "react-icons/rx";
import { workData } from "../data/work";

const ALL = "All projects";

// Build filter list from the data so new categories show up automatically
const categories = [
    { name: ALL, count: workData.length },
    ...[...new Set(workData.map((project) => project.category))].map((name) => ({
        name,
        count: workData.filter((project) => project.category === name).length,
    })),
];

const hasLiveLink = (project) => project.link && project.link !== "#";

const WorkGrid = () => {
    const [activeCategory, setActiveCategory] = useState(ALL);

    const filteredProjects = activeCategory === ALL
        ? workData
        : workData.filter((project) => project.category === activeCategory);

    return (
        <div className="w-full">
            {/* Category filter */}
            <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap justify-center gap-2 mb-12"
            >
                {categories.map(({ name, count }) => {
                    const isActive = activeCategory === name;
                    return (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setActiveCategory(name)}
                            className={`${isActive
                                ? "bg-accent border-accent text-white"
                                : "bg-white/[0.03] border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                                } flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
                        >
                            {name}
                            <span className={`text-xs tabular-nums ${isActive ? "text-white/80" : "text-white/35"}`}>
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Project grid */}
            <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => {
                        const industry = project.industry?.split(" / ")[0];

                        return (
                            <motion.li
                                key={project.slug || project.title}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="group flex flex-col h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-colors duration-300 hover:border-accent/40"
                            >
                                {/* image */}
                                <div className="relative aspect-video overflow-hidden shrink-0 bg-white/5">
                                    <Image
                                        src={project.path}
                                        alt={`${project.title} website preview`}
                                        fill
                                        sizes="(min-width: 960px) 33vw, (min-width: 768px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                                    <span className="absolute top-4 left-4 rounded-full bg-primary/80 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/80">
                                        {project.category}
                                    </span>
                                </div>

                                {/* content */}
                                <div className="flex flex-col flex-grow p-6">
                                    <div className="flex items-center gap-2 mb-2 text-xs text-white/40">
                                        {industry && <span>{industry}</span>}
                                        {industry && project.year && <span aria-hidden>•</span>}
                                        {project.year && <span className="tabular-nums">{project.year}</span>}
                                    </div>

                                    <h3 className="text-xl font-semibold text-white mb-3">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-white/60 mb-5 line-clamp-3">
                                        {project.description}
                                    </p>

                                    {project.tech?.length > 0 && (
                                        <ul className="flex flex-wrap gap-2 mb-6" aria-label={`Built with`}>
                                            {project.tech.slice(0, 3).map((tech) => (
                                                <li
                                                    key={tech}
                                                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50"
                                                >
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {/* actions */}
                                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                                        {project.slug ? (
                                            <Link
                                                href={`/work/${project.slug}`}
                                                className="flex items-center gap-2 text-sm font-semibold text-accent group/link"
                                            >
                                                View case study
                                                <RxArrowRight aria-hidden className="transition-transform duration-300 group-hover/link:translate-x-1" />
                                            </Link>
                                        ) : (
                                            <span className="text-sm text-white/30">Private project</span>
                                        )}

                                        {hasLiveLink(project) && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors"
                                            >
                                                Live site
                                                <RxExternalLink aria-hidden />
                                                <span className="sr-only">(opens in a new tab)</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.li>
                        );
                    })}
                </AnimatePresence>
            </motion.ul>
        </div>
    );
};

export default WorkGrid;
