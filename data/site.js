export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://abubakar2525-dev.github.io").replace(/\/$/, "");

export const contactEmail = "abubakarrana2525@gmail.com";

export const getWhatsAppUrl = (message) =>
  `https://wa.me/923117577270?text=${encodeURIComponent(message)}`;

export const pageMetadata = {
  "/": {
    title: "Abu Bakar Saddique | WordPress Developer & Frontend Specialist",
    description: "Abu Bakar Saddique is a WordPress Developer and Frontend Specialist from Pakistan building fast, SEO-friendly business websites.",
  },
  "/about": {
    title: "About Abu Bakar Saddique | Full Stack Developer",
    description: "Learn about Abu Bakar Saddique's full stack, WordPress, WooCommerce, React, and UI/UX development experience.",
  },
  "/services": {
    title: "Web Development Services | AbuBakar.Dev",
    description: "Explore WordPress, WooCommerce, frontend development, web design, SEO, and performance optimization services.",
  },
  "/work": {
    title: "Portfolio Projects & Case Studies | AbuBakar.Dev",
    description: "Explore web development, WordPress, React, and technology projects built by Abu Bakar Saddique.",
  },
  "/testimonials": {
    title: "Client Projects & Reviews | AbuBakar.Dev",
    description: "See the businesses Abu Bakar Saddique has built websites, online stores and web apps for, or leave a review of your own.",
  },
  "/contact": {
    title: "Contact Abu Bakar Saddique | Start a Project",
    description: "Contact Abu Bakar Saddique to discuss a WordPress, frontend, full stack, SEO, or web performance project.",
  },
};

export const getCanonicalUrl = (path = "/") => {
  if (!path || path === "/") {
    return `${siteUrl}/`;
  }

  const cleanPath = path.split("?")[0].split("#")[0].replace(/\/$/, "");
  return `${siteUrl}${cleanPath}/`;
};

export const topLinkedPages = [
  {
    title: "Home",
    path: "/",
    text: "WordPress Developer and Frontend Specialist",
  },
  {
    title: "About",
    path: "/about",
    text: "About Abu Bakar Saddique",
  },
  {
    title: "Services",
    path: "/services",
    text: "WordPress, WooCommerce, SEO, and frontend services",
  },
  {
    title: "Work",
    path: "/work",
    text: "Portfolio projects and case studies",
  },
  {
    title: "Contact",
    path: "/contact",
    text: "Hire Abu Bakar for a website project",
  },
];

export const topLinkingSites = [
  {
    name: "GitHub",
    url: "https://github.com/AbuBakar125-co",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/abu-bakar-saddique-059486252",
  },
];
