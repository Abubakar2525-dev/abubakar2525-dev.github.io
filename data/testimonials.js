// Client testimonials, linked to a project in data/work.js by slug.
//
// status: "draft"    sample text. The live site shows the project highlights instead.
//         "approved" the client has confirmed the quote. The live site shows the quote.
//
// rating: set this to the stars the client actually gave before approving.
//
// Drafts and their ratings appear only on localhost.
// Import this file only inside getStaticProps, so drafts never reach visitors' browsers.
export const testimonials = [
  {
    project: "socialized-digital-marketplace",
    category: "Digital Marketplace",
    logo: "/logos/socialized.webp",
    status: "draft",
    rating: 5,
    quote: "AbuBakar understood our vision and translated it into a modern, clean website. The layout makes it easy to explore our digital products and development services. We appreciated his attention to detail.",
    highlights: [
      "Marketplace grouped into clear categories",
      "Availability status on every listing",
      "Quote requests by form, Telegram or WhatsApp",
    ],
  },
  {
    project: "pamacrafts-handpainted-ceramics-store",
    category: "E-commerce",
    logo: "/logos/pamacrafts.webp",
    status: "draft",
    rating: 5,
    quote: "We wanted an online store that reflected the beauty of our handmade products. AbuBakar created a beautiful website with an easy shopping experience and a great mobile-friendly design.",
    highlights: [
      "WooCommerce store with customer accounts",
      "Ceramics organised by shape and use",
      "Product search, quick view and wishlist",
    ],
  },
  {
    project: "noventracare-home-care-nursing",
    category: "Healthcare",
    logo: "/logos/noventracare.webp",
    status: "draft",
    rating: 5,
    quote: "AbuBakar helped us create a professional and welcoming website for our home care business. Our services are presented clearly, and families can easily find the information they need.",
    highlights: [
      "Custom React website built with Vite",
      "Separate nursing and personal care pages",
      "Practical guides and FAQs for families",
    ],
  },
  {
    project: "appointmentsetteronline-b2b-sales",
    category: "B2B Sales",
    logo: "/logos/appointmentsetter.webp",
    status: "draft",
    rating: 5,
    quote: "We needed a website that communicated our services clearly to potential clients. AbuBakar delivered a professional design with well-structured service pages and clear calls to action.",
    highlights: [
      "Dedicated page for each sales service",
      "Five-step onboarding walkthrough",
      "Three pricing tiers, side by side",
    ],
  },
  {
    project: "topcustomerservice-outsourcing-agency",
    category: "Customer Support",
    logo: "/logos/topcustomerservice.webp",
    status: "draft",
    rating: 5,
    quote: "AbuBakar understood our business requirements and developed a website that presents our customer support solutions professionally. The final design is clean, organized, and easy to navigate.",
    highlights: [
      "Multi-page WordPress website",
      "Service packages with a pricing breakdown",
      "Consultation request form",
    ],
  },
  {
    project: "agroscan-ai-plant-diagnosis",
    category: "AI & AgriTech",
    logo: "/logos/agroscan.svg",
    status: "draft",
    rating: 5,
    quote: "AbuBakar did a great job turning a complex technical concept into an easy-to-use web application. The interface is intuitive, and we appreciated his technical skills and problem-solving approach.",
    highlights: [
      "Plant disease diagnosis from a photo",
      "Image upload and camera capture",
      "Treatment suggestions for each diagnosis",
    ],
  },
  {
    project: "adex-ai-marketing-agency",
    category: "AI Automation",
    logo: "/logos/adex.svg",
    status: "draft",
    rating: 5,
    quote: "We wanted a modern website that matched our AI automation brand. AbuBakar delivered a visually engaging design with smooth animations and a professional layout.",
    highlights: [
      "Custom React single-page application",
      "Page transitions with Framer Motion",
      "AI automation service showcase",
    ],
  },
  {
    project: "primevitacare-healthcare-platform",
    category: "Healthcare",
    logo: null,
    status: "draft",
    rating: 5,
    quote: "AbuBakar developed a professional website that communicates our healthcare services effectively. He paid attention to detail and made the website simple to navigate.",
    highlights: [
      "Nine service packages with monthly pricing",
      "Four-step onboarding section",
      "Overview of supported practice types",
    ],
  },
  {
    project: "rosettet-hair-body-care",
    category: "Beauty & Personal Care",
    logo: "/logos/rosettet.webp",
    logoOnDark: true,
    status: "draft",
    rating: 5,
    quote: "AbuBakar understood the premium feel we wanted for our brand. The website showcases our products beautifully while keeping the shopping experience simple and user-friendly.",
    highlights: [
      "WooCommerce catalogue with size and scent options",
      "Bulk order enquiries through WhatsApp",
      "Mobile-first responsive design",
    ],
  },
];
