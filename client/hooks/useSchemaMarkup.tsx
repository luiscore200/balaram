import { useEffect } from "react";

export const useSchemaMarkup = () => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Fuego & Sazón",
      description:
        "Restaurante especializado en hamburguesas, perros calientes, salchipapas y picadas con auténtico sabor a la brasa",
      url: "https://fuegosazon.com",
      telephone: "+573234379181",
      email: "info@fuegosazon.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle 33 # 75C-80",
        addressLocality: "Laureles",
        addressRegion: "Antioquia",
        addressCountry: "CO",
      },
      priceRange: "$$",
      cuisineType: ["Colombian", "Hamburger", "Hot Dogs"],
      servesCuisine: ["Colombian", "Hamburger", "Hot Dogs"],
      image: "https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fc989bda297974855b1f4f701209a6f0c?format=webp&width=800&height=1200",
      sameAs: ["https://www.instagram.com/fuegosazon", "https://www.facebook.com/fuegosazon"],
      menu: "https://fuegosazon.com/menu",
    };

    let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      (script as HTMLScriptElement).type = "application/ld+json";
      document.head.appendChild(script);
    }
    (script as HTMLScriptElement).textContent = JSON.stringify(schema);
  }, []);
};

export const useProductSchema = (product: {
  name: string;
  description: string;
  price: number;
  image: string;
}) => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      image: product.image,
      offers: {
        "@type": "Offer",
        price: (product.price / 1000).toString(),
        priceCurrency: "COP",
        availability: "https://schema.org/InStock",
      },
    };

    const id = `product-schema-${product.name.replace(/\s+/g, "-").toLowerCase()}`;
    let script = document.querySelector(`script#${id}`) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      (script as HTMLScriptElement).id = id;
      (script as HTMLScriptElement).type = "application/ld+json";
      document.head.appendChild(script);
    }
    (script as HTMLScriptElement).textContent = JSON.stringify(schema);
  }, [product]);
};
