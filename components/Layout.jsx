import { Sora } from "next/font/google";
import Head from "next/head";

import Header from "../components/Header";
import Nav from "../components/Nav";
import TopLeftImg from "../components/TopLeftImg";
import WhatsAppButton from "../components/WhatsAppButton";
import { getCanonicalUrl, pageMetadata, siteUrl, topLinkedPages, topLinkingSites } from "../data/site";

import { useRouter } from "next/router";

// setup font
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const Layout = ({ children }) => {
  const router = useRouter();
  const isFixedPage = router.pathname === "/";
  const canonicalUrl = getCanonicalUrl(router.asPath);
  const metadata = pageMetadata[router.pathname] || pageMetadata["/"];
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AbuBakar.Dev",
    url: siteUrl,
    inLanguage: "en",
  };
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abu Bakar Saddique",
    url: siteUrl,
    jobTitle: "WordPress Developer and Frontend Specialist",
    sameAs: topLinkingSites.map((site) => site.url),
  };
  const linkedPagesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top linked pages",
    itemListElement: topLinkedPages.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: page.text,
      url: getCanonicalUrl(page.path),
    })),
  };

  return (
    <main
      className={`page text-white ${sora.variable} font-sora relative ${isFixedPage ? "h-screen overflow-hidden" : ""
        }`}
    >
      {/* fixed background */}
      <div className="bg-site bg-cover bg-no-repeat bg-fixed fixed inset-0 z-[-1]" aria-hidden="true" />

      {/* metadata */}
      <Head>
        <title key="title">{metadata.title}</title>
        <meta
          key="description"
          name="description"
          content={metadata.description}
        />
        <meta
          name="keywords"
          content="WordPress Developer Pakistan, Elementor Expert, Frontend Developer Pakistan, WooCommerce Developer, Website Speed Optimization, React Developer, Custom WordPress Theme, Figma to HTML, Abu Bakar Developer, WordPress Freelancer, WordPress Customization"
        />
        <meta name="author" content="Abu Bakar Saddique" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#f13024" />
        <meta property="og:site_name" content="AbuBakar.Dev" />
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:url" property="og:url" content={canonicalUrl} />
        <meta key="og:title" property="og:title" content={metadata.title} />
        <meta
          key="og:description"
          property="og:description"
          content={metadata.description}
        />
        <meta key="og:image" property="og:image" content={`${siteUrl}/avatar.png`} />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" name="twitter:title" content={metadata.title} />
        <meta key="twitter:description" name="twitter:description" content={metadata.description} />
        <meta key="twitter:image" name="twitter:image" content={`${siteUrl}/avatar.png`} />
        <link key="canonical" rel="canonical" href={canonicalUrl} />
        <link rel="icon" href="/favicon.svg?v=2" />
        <meta name="google-site-verification" content="Xu8tJkv72SE7cfVcSWyFbBL40LUsS8lFvGLf1Uf7awk" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(linkedPagesSchema) }}
        />
      </Head>

      <TopLeftImg />
      <Nav />
      <Header />

      {/* main content */}
      {children}

      <WhatsAppButton />
    </main>
  );
};

export default Layout;
