import { useEffect } from "react";
import { SEO_CONFIG } from "@/utils/seoConfig";

export const LocalBusinessSchema = () => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://fuegosazon.com",
      name: SEO_CONFIG.site.name,
      image: SEO_CONFIG.site.image,
      description: SEO_CONFIG.site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: SEO_CONFIG.contact.address.street,
        addressLocality: SEO_CONFIG.contact.address.city,
        addressRegion: SEO_CONFIG.contact.address.state,
        addressCountry: SEO_CONFIG.contact.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "6.2518", // Laureles, Medellín
        longitude: "-75.5636",
      },
      telephone: SEO_CONFIG.contact.phone,
      email: SEO_CONFIG.contact.email,
      url: SEO_CONFIG.site.url,
      sameAs: [
        SEO_CONFIG.social.instagram,
        SEO_CONFIG.social.facebook,
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "12:00",
          closes: "22:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Friday", "Saturday"],
          opens: "12:00",
          closes: "23:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "11:00",
          closes: "21:00",
        },
      ],
      priceRange: "$$",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "128",
      },
    };

    let script = document.querySelector('script#local-business-schema');
    if (!script) {
      script = document.createElement("script");
      script.id = "local-business-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    (script as HTMLScriptElement).textContent = JSON.stringify(schema);
  }, []);

  return null;
};
