import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
}

export const useSEO = ({
  title,
  description,
  canonical,
  ogImage,
  ogType = "website",
}: SEOProps) => {
  useEffect(() => {
    // Actualizar title
    document.title = `${title} | Fuego & Sazón`;

    // Actualizar meta description
    let metaDescription = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement;
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;

    // Actualizar og:title
    let ogTitle = document.querySelector(
      'meta[property="og:title"]'
    ) as HTMLMetaElement;
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.content = `${title} | Fuego & Sazón`;

    // Actualizar og:description
    let ogDescription = document.querySelector(
      'meta[property="og:description"]'
    ) as HTMLMetaElement;
    if (!ogDescription) {
      ogDescription = document.createElement("meta");
      ogDescription.setAttribute("property", "og:description");
      document.head.appendChild(ogDescription);
    }
    ogDescription.content = description;

    // Actualizar og:type
    let ogTypeElement = document.querySelector(
      'meta[property="og:type"]'
    ) as HTMLMetaElement;
    if (ogTypeElement) {
      ogTypeElement.content = ogType;
    }

    // Actualizar og:image
    if (ogImage) {
      let ogImageElement = document.querySelector(
        'meta[property="og:image"]'
      ) as HTMLMetaElement;
      if (!ogImageElement) {
        ogImageElement = document.createElement("meta");
        ogImageElement.setAttribute("property", "og:image");
        document.head.appendChild(ogImageElement);
      }
      ogImageElement.content = ogImage;
    }

    // Actualizar canonical
    if (canonical) {
      let canonicalLink = document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement;
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.rel = "canonical";
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.href = canonical;
    }
  }, [title, description, canonical, ogImage, ogType]);
};
