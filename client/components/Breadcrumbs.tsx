import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  url: string;
}

const getBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Inicio", url: "/" },
  ];

  if (pathname === "/menu") {
    breadcrumbs.push({ name: "Menú", url: "/menu" });
  } else if (pathname === "/carrito") {
    breadcrumbs.push({ name: "Carrito", url: "/carrito" });
  }

  return breadcrumbs;
};

export const Breadcrumbs = () => {
  const location = useLocation();

  useEffect(() => {
    const breadcrumbs = getBreadcrumbs(location.pathname);

    const schema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `https://fuegosazon.com${item.url}`,
      })),
    };

    let script = document.querySelector('script#breadcrumb-schema') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      (script as HTMLScriptElement).id = "breadcrumb-schema";
      (script as HTMLScriptElement).type = "application/ld+json";
      document.head.appendChild(script);
    }
    (script as HTMLScriptElement).textContent = JSON.stringify(schema);
  }, [location.pathname]);

  return null;
};
