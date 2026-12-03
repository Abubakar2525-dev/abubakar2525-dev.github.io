import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { RxArrowLeft, RxArrowRight, RxCheck, RxExternalLink } from "react-icons/rx";
import { workData } from "../../data/work";
import { getCanonicalUrl, siteUrl } from "../../data/site";
import { fadeIn } from "../../variants";
import Circles from "../../components/Circles";
import ReviewSection from "../../components/ReviewSection";

const hasLiveLink = (project) => project.link && project.link !== "#";

const getDomain = (url) => {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return "";
    }
};

const reveal = (delay) => ({
    variants: fadeIn("up", delay),
    initial: "hidden",
    animate: "show",
    exit: "hidden",
});

const SectionLabel = ({ children }) => (
    <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-accent">
        {children}
    </span>
);

const ProjectDetail = ({ project, prevProject, nextProject }) => {
    if (!project) return null;

    const canonical = getCanonicalUrl(`/work/${project.slug}`);
    const seoTitle = project.seoTitle || `${project.title} | Portfolio`;
    const seoDescription = project.seoDescription || project.description;
    const imageUrl = `${siteUrl}${project.path}`;
    const live = hasLiveLink(project);
    const domain = live ? getDomain(project.link) : "";

    const overviewParagraphs = project.overview
        ? project.overview.split("\n\n")
        : [project.description];

    const meta = [
        { label: "Client", value: project.client },
        { label: "Industry", value: project.industry },
        { label: "Year", value: project.year },
        { label: "Category", value: project.category },
    ].filter((item) => item.value);

    const story = [
        { title: "The challenge", text: project.challenge },
        { title: "The solution", text: project.solution },
        { title: "The result", text: project.result },
    ].filter((item) => item.text);

    return (
        <>
            <Head>
                <title>{seoTitle}</title>
                <meta name="description" content={seoDescription} />
                <meta property="og:title" content={seoTitle} />
                <meta property="og:description" content={seoDescription} />
                <meta property="og:image" content={imageUrl} />
                <meta property="og:url" content={canonical} />
                <meta property="og:type" content="article" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={seoTitle} />
                <meta name="twitter:description" content={seoDescription} />
                <meta name="twitter:image" content={imageUrl} />
                {project.tags && <meta name="keywords" content={project.tags.join(", ")} />}
                <link rel="canonical" href={canonical} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "CreativeWork",
                            name: project.title,
                            description: seoDescription,
                            image: imageUrl,
                            url: canonical,
                            dateCreated: project.year,
                            creator: { "@type": "Person", name: "Abu Bakar Saddique" },
                            keywords: project.tags?.join(", "),
                        }),
                    }}
                />
            </Head>

            <div className="min-h-screen bg-primary/30 pt-[120px] xl:pt-[140px] pb-48 xl:pb-24">
                <Circles />

                <div className="container mx-auto xl:max-w-[1100px] relative z-20">
                    {/* back link */}
                    <motion.div {...reveal(0.1)} className="mb-10">
                        <Link
                            href="/work"
                            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-accent transition-colors"
                        >
                            <RxArrowLeft aria-hidden />
                            All projects
                        </Link>
                    </motion.div>

                    {/* header */}
                    <motion.header {...reveal(0.2)} className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div className="max-w-[680px]">
                            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                                <span>{project.category}</span>
                                {project.year && (
                                    <>
                                        <span aria-hidden className="text-white/25">•</span>
                                        <span className="tabular-nums text-white/50">{project.year}</span>
                                    </>
                                )}
                            </div>
                            <h1 className="mb-5 text-4xl xl:text-[56px] font-semibold leading-[1.1] text-white">
                                {project.title}
                                <span className="text-accent">.</span>
                            </h1>
                            <p className="text-base xl:text-lg leading-relaxed text-white/60">
                                {project.description}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {live && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Visit live site
                                    <RxExternalLink aria-hidden />
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                            )}
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-accent hover:text-accent"
                            >
                                Start a similar project
                            </Link>
                        </div>
                    </motion.header>

                    {/* screenshot in a browser frame */}
                    <motion.figure {...reveal(0.3)} className="mb-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/40">
                        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3">
                            <div className="flex gap-1.5" aria-hidden>
                                <span className="h-3 w-3 rounded-full bg-white/15" />
                                <span className="h-3 w-3 rounded-full bg-white/15" />
                                <span className="h-3 w-3 rounded-full bg-white/15" />
                            </div>
                            <div className="mx-auto w-full max-w-[420px] truncate rounded-md bg-white/[0.06] px-3 py-1 text-center text-xs text-white/45">
                                {domain || project.title}
                            </div>
                            <span className="w-[42px]" aria-hidden />
                        </div>
                        <div className="relative aspect-video">
                            <Image
                                src={project.path}
                                alt={`${project.title} website homepage`}
                                fill
                                priority
                                sizes="(min-width: 1200px) 1100px, 100vw"
                                className="object-cover object-top"
                            />
                        </div>
                    </motion.figure>

                    {/* meta strip */}
                    <motion.dl
                        {...reveal(0.35)}
                        className="mb-20 grid grid-cols-2 md:grid-cols-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                    >
                        {meta.map((item, i) => (
                            <div
                                key={item.label}
                                className={`p-5 xl:p-6 border-white/10 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
                            >
                                <dt className="mb-1.5 text-xs uppercase tracking-wider text-white/40">{item.label}</dt>
                                <dd className="text-sm font-medium leading-snug text-white">{item.value}</dd>
                            </div>
                        ))}
                    </motion.dl>

                    {/* main content + sidebar */}
                    <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
                        <div className="min-w-0">
                            {/* overview */}
                            <motion.section {...reveal(0.4)} aria-labelledby="overview-heading" className="mb-16">
                                <SectionLabel>Overview</SectionLabel>
                                <h2 id="overview-heading" className="mb-6 text-2xl xl:text-3xl font-semibold text-white">
                                    About the project
                                </h2>
                                <div className="space-y-5">
                                    {overviewParagraphs.map((para, i) => (
                                        <p key={i} className="text-[15px] xl:text-base leading-relaxed text-white/65">
                                            {para}
                                        </p>
                                    ))}
                                </div>
                            </motion.section>

                            {/* challenge / solution / result */}
                            {story.length > 0 && (
                                <motion.section {...reveal(0.45)} aria-labelledby="case-heading" className="mb-16">
                                    <SectionLabel>Case study</SectionLabel>
                                    <h2 id="case-heading" className="mb-8 text-2xl xl:text-3xl font-semibold text-white">
                                        From brief to launch
                                    </h2>
                                    <ol className="space-y-4">
                                        {story.map((item, i) => (
                                            <li
                                                key={item.title}
                                                className="grid grid-cols-[auto_1fr] gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 xl:p-7"
                                            >
                                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/50 text-sm font-semibold tabular-nums text-accent">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                                <div>
                                                    <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
                                                    <p className="text-[15px] leading-relaxed text-white/60">{item.text}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                </motion.section>
                            )}

                            {/* features */}
                            {project.features?.length > 0 && (
                                <motion.section {...reveal(0.5)} aria-labelledby="features-heading" className="mb-16 lg:mb-0">
                                    <SectionLabel>What was delivered</SectionLabel>
                                    <h2 id="features-heading" className="mb-8 text-2xl xl:text-3xl font-semibold text-white">
                                        Key features
                                    </h2>
                                    <ul className="grid gap-3 sm:grid-cols-2">
                                        {project.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-white/70"
                                            >
                                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                                                    <RxCheck aria-hidden />
                                                </span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.section>
                            )}
                        </div>

                        {/* sidebar */}
                        <motion.aside {...reveal(0.5)} className="lg:sticky lg:top-28 h-fit space-y-6">
                            {project.tech?.length > 0 && (
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                    <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                                        Tech stack
                                    </h2>
                                    <ul className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <li
                                                key={tech}
                                                className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent"
                                            >
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {project.tags?.length > 0 && (
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                    <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                                        Topics
                                    </h2>
                                    <ul className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <li
                                                key={tag}
                                                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50"
                                            >
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {live && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-accent/40"
                                >
                                    <span>
                                        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-1">
                                            Live website
                                        </span>
                                        <span className="text-sm font-medium text-white">{domain}</span>
                                    </span>
                                    <RxExternalLink aria-hidden className="text-white/50 transition-colors group-hover:text-accent" />
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                            )}
                        </motion.aside>
                    </div>

                    {/* CTA */}
                    <motion.section
                        {...reveal(0.55)}
                        aria-labelledby="cta-heading"
                        className="mt-20 rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/15 via-white/[0.03] to-transparent p-8 xl:p-12 text-center"
                    >
                        <h2 id="cta-heading" className="mb-3 text-2xl xl:text-3xl font-semibold text-white">
                            Have a similar project in mind?
                        </h2>
                        <p className="mx-auto mb-7 max-w-[520px] text-white/60">
                            Tell me about your business and goals, and I&apos;ll help you plan a website that looks great and gets results.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/85"
                        >
                            Let&apos;s talk
                            <RxArrowRight aria-hidden />
                        </Link>
                    </motion.section>

                    {/* prev / next */}
                    <nav aria-label="More projects" className="mt-10 grid gap-4 sm:grid-cols-2">
                        {prevProject ? (
                            <Link
                                href={`/work/${prevProject.slug}`}
                                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-accent/40"
                            >
                                <span className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wider text-white/40">
                                    <RxArrowLeft aria-hidden className="transition-transform group-hover:-translate-x-1" />
                                    Previous project
                                </span>
                                <span className="text-lg font-semibold text-white">{prevProject.title}</span>
                            </Link>
                        ) : <span className="hidden sm:block" />}
                        {nextProject && (
                            <Link
                                href={`/work/${nextProject.slug}`}
                                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-right transition-colors hover:border-accent/40"
                            >
                                <span className="mb-1 flex items-center justify-end gap-2 text-xs uppercase tracking-wider text-white/40">
                                    Next project
                                    <RxArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
                                </span>
                                <span className="text-lg font-semibold text-white">{nextProject.title}</span>
                            </Link>
                        )}
                    </nav>

                    {/* review: keyed so a half-written review never carries over to the next project */}
                    <div className="mt-16">
                        <ReviewSection key={project.slug} project={project} />
                    </div>
                </div>
            </div>
        </>
    );
};

export async function getStaticPaths() {
    const paths = workData
        .filter((project) => project.slug)
        .map((project) => ({ params: { slug: project.slug } }));

    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    const projects = workData.filter((p) => p.slug);
    const index = projects.findIndex((p) => p.slug === params.slug);
    const pick = (p) => (p ? { slug: p.slug, title: p.title } : null);

    return {
        props: {
            project: projects[index] || null,
            prevProject: pick(projects[index - 1]),
            nextProject: pick(projects[index + 1]),
        },
    };
}

export default ProjectDetail;
