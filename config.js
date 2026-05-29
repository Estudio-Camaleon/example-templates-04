// config.js
const SITE_CONFIG = {
  brandName: "ÁLTERA.",
  hero: {
    title: "Creamos impacto visual a través del caos ordenado.",
    subtitle: "Estudio de diseño independiente & dirección de arte digital.",
  },
  dynamicBackground: {
    colors: ["#1a1a1a", "#0d0d0d", "#1f122b"], // Paleta oscura y elegante
  },
  projectsGrid: [
    {
      id: 1,
      title: "Neo-Brutalism Identity",
      category: "Branding / 2026",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      size: "md:col-span-7", // Asimetría: Más ancho
    },
    {
      id: 2,
      title: "Ethereal Motion",
      category: "3D Art / 2025",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      size: "md:col-span-5", // Asimetría: Más angosto
    },
    {
      id: 3,
      title: "Tactile Interfaces",
      category: "UX/UI Design",
      image:
        "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80",
      size: "md:col-span-5", // Inversión visual en la siguiente fila
    },
    {
      id: 4,
      title: "Chronos Editorial",
      category: "Print / Creative",
      image:
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80",
      size: "md:col-span-7",
    },
  ],
  videoSection: {
    title: "Reel de Dirección de Arte",
    description:
      "Una muestra de proyectos comerciales y experimentales desarrollados bajo una estética disruptiva.",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-42013-large.mp4", // Video en loop estético
    poster:
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80",
  },
  footer: {
    text: "© 2026 Áltera Studio. Todos los derechos reservados.",
    links: ["Behance", "Instagram", "LinkedIn"],
  },
};
