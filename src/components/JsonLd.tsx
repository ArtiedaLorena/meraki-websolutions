import { faqs, plans, projects, seo, services, site } from "@/lib/site";

const logoUrl = `${site.url}/brand/logo-meraki.jpg`;
const businessId = `${site.url}/#negocio`;
const websiteId = `${site.url}/#sitio`;
const webpageId = `${site.url}/#pagina`;

export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": businessId,
        name: site.name,
        alternateName: ["Meraki", "Meraki desarrollo web Zona Sur"],
        url: site.url,
        image: [logoUrl, ...projects.map((project) => `${site.url}${project.image}`)],
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          caption: site.name,
        },
        description: site.description,
        inLanguage: site.language,
        telephone: `+${site.whatsapp}`,
        priceRange: "ARS 150000-520000",
        currenciesAccepted: "ARS",
        paymentAccepted: "Transferencia bancaria, pesos argentinos",
        availableLanguage: ["Spanish"],
        sameAs: [site.instagramUrl, `https://wa.me/${site.whatsapp}`],
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressRegion: site.location.region,
          addressCountry: site.location.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: seo.latitude,
          longitude: seo.longitude,
        },
        areaServed: [
          site.location.city,
          site.location.area,
          site.location.region,
          site.location.country,
          ...site.location.nearby,
        ].map((name) => ({ "@type": "AdministrativeArea", name })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: `+${site.whatsapp}`,
            url: `https://wa.me/${site.whatsapp}`,
            availableLanguage: ["Spanish"],
            areaServed: "AR",
          },
        ],
        knowsAbout: [...seo.keywords],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Planes de desarrollo web",
          itemListElement: plans.map((plan) => ({
            "@type": "Offer",
            name: plan.name,
            url: `${site.url}/#precios`,
            priceCurrency: "ARS",
            price: Number(plan.price.replaceAll(".", "")),
            description: `${plan.note}. ${plan.items.join(", ")}`,
            availability: "https://schema.org/InStock",
            itemOffered: {
              "@type": "Service",
              name: plan.name,
              serviceType: "Desarrollo web",
              provider: { "@id": businessId },
              areaServed: `${site.location.city}, ${site.location.region}`,
            },
          })),
        },
        makesOffer: plans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          url: `${site.url}/#precios`,
          priceCurrency: "ARS",
          price: Number(plan.price.replaceAll(".", "")),
          description: plan.note,
        })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        alternateName: site.shortName,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${site.url}${projects[0]?.image ?? "/brand/logo-meraki.jpg"}`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#servicios`,
        name: "Servicios de desarrollo web",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            provider: { "@id": businessId },
            url: `${site.url}/#servicios`,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#trabajos`,
        name: "Trabajos de desarrollo web",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: project.href,
          name: project.title,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: project.href,
            image: `${site.url}${project.image}`,
            creator: { "@id": businessId },
            inLanguage: site.language,
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        isPartOf: { "@id": webpageId },
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${site.url}/#migas`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: site.name,
            item: site.url,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
