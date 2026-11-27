import { allServices } from "./serviceCatalog";

const portable = import.meta.env.VITE_PORTABLE_ASSETS === "true";
export const assets = {
  logo: portable
    ? "/assets/finelybd-mark.png"
    : "/manus-storage/finelybd-logo_ef08cf3e.png",
  hero: portable
    ? "/assets/hero-network.png"
    : "/manus-storage/hero-city_9104a891.webp",
  humanity: portable
    ? "/assets/humanity-abstract.png"
    : "/manus-storage/humanity-city_b4d2787d.webp",
  solutions: portable
    ? "/assets/solutions-abstract.png"
    : "/manus-storage/solutions-city_baa340b3.webp",
};

// Shared shape consumed by the contact form and shared components.
export const services = allServices.map(service => ({
  id: service.id,
  number: service.number,
  icon: service.icon,
  color: service.color,
  title: service.title,
  label: service.label,
  description: service.tagline,
  detail: service.description,
  capabilities: service.capabilities,
}));

export const leaders: Array<{
  name: string;
  role: string;
  initials: string;
  bio?: string;
}> = [
  {
    name: "Jannatul Nawim",
    role: "Chairman",
    initials: "JN",
  },
  {
    name: "S M Mohidul Islam",
    role: "MD & CEO",
    initials: "SM",
  },
  {
    name: "Md Asaduzzaman Khan",
    role: "Director and Company Secretary",
    initials: "AK",
  },
  {
    name: "Abdul Kader Khan",
    role: "Director",
    initials: "AK",
  },
  {
    name: "Umme Mazrin Nabiha",
    role: "Director",
    initials: "UN",
  },
];
