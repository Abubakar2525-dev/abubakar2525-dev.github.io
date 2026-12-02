import {
    RxCode,
    RxCrop,
    RxLightningBolt,
    RxMagnifyingGlass,
    RxMobile,
} from "react-icons/rx";
import {
    SiElementor,
    SiFigma,
    SiWoocommerce,
    SiWordpress,
} from "react-icons/si";

export const serviceData = [
    {
        Icon: SiWordpress,
        title: "WordPress Development",
        description: "Custom WordPress websites built with clean code, fast load times and an admin panel your team can manage on its own.",
        tags: ["Custom themes", "Plugin customization", "Bug fixing"],
    },
    {
        Icon: SiWoocommerce,
        title: "WooCommerce Stores",
        description: "Complete online stores, from product setup to a smooth checkout, built to turn visitors into paying customers.",
        tags: ["Product setup", "Checkout flow", "Payment gateways"],
    },
    {
        Icon: SiElementor,
        title: "Elementor Websites",
        description: "Pixel-perfect Elementor sites with modern layouts that look right on every screen and stay easy to edit.",
        tags: ["Landing pages", "Responsive layouts", "Easy editing"],
    },
    {
        Icon: RxCode,
        title: "Frontend & API Integration",
        description: "Responsive interfaces in HTML, CSS, JavaScript and React, connected to the APIs and databases behind them.",
        tags: ["React", "JavaScript", "REST APIs"],
    },
    {
        Icon: SiFigma,
        title: "Figma to HTML",
        description: "Figma or PSD designs turned into responsive, SEO-friendly code that matches the design down to the pixel.",
        tags: ["Figma / PSD", "Pixel-perfect", "Semantic markup"],
    },
    {
        Icon: RxMobile,
        title: "UI/UX & App Design",
        description: "Clean, user-friendly interfaces for websites and mobile apps, designed around how real people use them.",
        tags: ["Web UI", "Mobile apps", "Prototypes"],
    },
    {
        Icon: RxCrop,
        title: "Branding & Graphics",
        description: "Consistent visual identities, logos and marketing assets that make your brand look professional and memorable.",
        tags: ["Logos", "Brand identity", "Marketing assets"],
    },
    {
        Icon: RxMagnifyingGlass,
        title: "SEO & Content",
        description: "On-page SEO and clear, persuasive copy that improve rankings, bring organic traffic and speak to your audience.",
        tags: ["On-page SEO", "Copywriting", "Search Console"],
    },
    {
        Icon: RxLightningBolt,
        title: "Speed Optimization",
        description: "Faster loading pages for a better user experience, higher Core Web Vitals scores and stronger search results.",
        tags: ["Core Web Vitals", "Caching", "Image optimization"],
    },
];

export const processSteps = [
    {
        title: "Discover",
        description: "We talk through your goals, audience and scope, then agree on a clear plan and timeline.",
    },
    {
        title: "Design",
        description: "I shape the layout and visuals, and refine them with your feedback before any code is written.",
    },
    {
        title: "Build",
        description: "I develop a fast, responsive and SEO-ready site, sharing progress so there are no surprises.",
    },
    {
        title: "Launch & Support",
        description: "I test, launch and hand over the site, and stay available for updates and fixes afterwards.",
    },
];
