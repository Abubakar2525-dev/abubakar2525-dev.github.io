import { motion } from "framer-motion";
import { serviceData } from "../data/services";

const ServiceGrid = () => {
    return (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
            {serviceData.map((item, index) => (
                <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
                    className="group relative flex flex-col h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.05]"
                >
                    <div className="flex items-start justify-between mb-6">
                        <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent text-2xl transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                            <item.Icon aria-hidden />
                        </span>
                        <span className="text-sm font-medium text-white/25 tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                    </div>

                    <h3 className="text-lg xl:text-xl font-semibold text-white mb-3">
                        {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-white/60 mb-6 flex-grow">
                        {item.description}
                    </p>

                    <ul className="flex flex-wrap gap-2" aria-label={`${item.title} includes`}>
                        {item.tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                </motion.li>
            ))}
        </ul>
    );
};

export default ServiceGrid;
