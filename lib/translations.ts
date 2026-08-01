export type Lang = "es" | "en";

export interface Translations {
  nav: {
    links: { label: string; href: string }[];
    available: string;
  };
  hero: {
    role: string;
    subtitle: string;
    scroll: string;
  };
  about: {
    index: string;
    title: string;
    paragraphs: string[];
    photoAlt: string;
  };
  skills: {
    index: string;
    title: string;
    groups: { title: string; items: string[] }[];
  };
  projects: {
    index: string;
    title: string;
    viewProject: string;
    items: {
      name: string;
      stack: string;
      link: string;
      description: string;
    }[];
  };
  contact: {
    index: string;
    title: string;
    message: string;
    cta: string;
    footer: string;
  };
}

export const translations: Record<Lang, Translations> = {
  es: {
    nav: {
      links: [
        { label: "SOBRE MÍ", href: "#about" },
        { label: "SKILLS", href: "#skills" },
        { label: "PROYECTOS", href: "#projects" },
        { label: "CONTACTO", href: "#contact" },
      ],
      available: "DISPONIBLE PARA TRABAJAR",
    },
    hero: {
      role: "INGENIERO DE SOFTWARE",
      subtitle: "Desarrollador Fullstack — Ecuador",
      scroll: "SCROLL",
    },
    about: {
      index: "02 / SOBRE MÍ",
      title: "SOBRE MÍ",
      paragraphs: [
        "Desarrollador fullstack de Riobamba, Ecuador. Estudiante de Ingeniería en Software en la ESPOCH.",
        "Especializado en React, Next.js, FastAPI, Express y Python. Me apasiona construir productos reales que resuelven problemas concretos.",
      ],
      photoAlt: "Foto de Marcelo David Orozco Hernández",
    },
    skills: {
      index: "03 / SKILLS",
      title: "SKILLS",
      groups: [
        {
          title: "FRONTEND & UI",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Vite",
            "HTML/CSS",
          ],
        },
        {
          title: "BACKEND & DATA",
          items: [
            "FastAPI",
            "Express.js",
            "Node.js",
            "Python",
            "MySQL",
            "SQLite",
            "PostgreSQL",
            "JWT Auth",
          ],
        },
        {
          title: "TOOLS & ENV",
          items: ["Git", "GitHub", "VS Code", "Postman", "Docker (básico)", "Vercel"],
        },
        {
          title: "DATA & BI",
          items: ["Pandas", "Streamlit", "Plotly", "Power BI", "Pentaho Kettle"],
        },
      ],
    },
    projects: {
      index: "04 / PROYECTOS",
      title: "PROYECTOS",
      viewProject: "VER PROYECTO",
      items: [
        {
          name: "SEEM Sierra Centro",
          stack: "React + Vite + TypeScript + Express + MySQL",
          link: "https://seemsierracentro.ec",
          description:
            "Sitio web institucional para la Sociedad Ecuatoriana de Endocrinología y Metabolismo. En producción con dominio propio.",
        },
        {
          name: "AndesSupplements",
          stack: "React + Vite + Express + MySQL + WhatsApp API",
          link: "https://github.com/MarcelodaDev",
          description:
            "E-commerce fullstack con integración de WhatsApp para notificaciones de pedidos.",
        },
        {
          name: "Webapp Dra. Tatiana Martínez",
          stack: "Next.js + React + Framer Motion",
          link: "https://github.com/MarcelodaDev/web-doc",
          description:
            "Landing page profesional para médico especialista con animaciones avanzadas.",
        },
        {
          name: "AIRON TechFest Data Platform",
          stack: "FastAPI + Streamlit + Pandas + Plotly + scikit-learn",
          link: "https://github.com/MarcelodaDev/airon-techfest-data-platform",
          description:
            "Plataforma de análisis de datos con ML para hackathon. Dashboard interactivo + API de predicción.",
        },
        {
          name: "Estación Nostalgia",
          stack: "React + Flask + PyInstaller",
          link: "https://github.com/MarcelodaDev",
          description:
            "App de escritorio multiplataforma empaquetada con PyInstaller.",
        },
      ],
    },
    contact: {
      index: "05 / CONTACTO",
      title: "CONTACTO",
      message: "Construyamos algo juntos.",
      cta: "ENVIAR EMAIL",
      footer: "Diseñado y desarrollado por Marcelo Orozco.",
    },
  },
  en: {
    nav: {
      links: [
        { label: "ABOUT", href: "#about" },
        { label: "SKILLS", href: "#skills" },
        { label: "PROJECTS", href: "#projects" },
        { label: "CONTACT", href: "#contact" },
      ],
      available: "AVAILABLE FOR WORK",
    },
    hero: {
      role: "SOFTWARE ENGINEER",
      subtitle: "Fullstack Developer — Ecuador",
      scroll: "SCROLL",
    },
    about: {
      index: "02 / ABOUT",
      title: "ABOUT",
      paragraphs: [
        "Fullstack developer from Riobamba, Ecuador. Software Engineering student at ESPOCH.",
        "Specialized in React, Next.js, FastAPI, Express and Python. I'm passionate about building real products that solve concrete problems.",
      ],
      photoAlt: "Photo of Marcelo David Orozco Hernández",
    },
    skills: {
      index: "03 / SKILLS",
      title: "SKILLS",
      groups: [
        {
          title: "FRONTEND & UI",
          items: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Vite",
            "HTML/CSS",
          ],
        },
        {
          title: "BACKEND & DATA",
          items: [
            "FastAPI",
            "Express.js",
            "Node.js",
            "Python",
            "MySQL",
            "SQLite",
            "PostgreSQL",
            "JWT Auth",
          ],
        },
        {
          title: "TOOLS & ENV",
          items: ["Git", "GitHub", "VS Code", "Postman", "Docker (basic)", "Vercel"],
        },
        {
          title: "DATA & BI",
          items: ["Pandas", "Streamlit", "Plotly", "Power BI", "Pentaho Kettle"],
        },
      ],
    },
    projects: {
      index: "04 / PROJECTS",
      title: "PROJECTS",
      viewProject: "VIEW PROJECT",
      items: [
        {
          name: "SEEM Sierra Centro",
          stack: "React + Vite + TypeScript + Express + MySQL",
          link: "https://seemsierracentro.ec",
          description:
            "Institutional website for the Ecuadorian Society of Endocrinology and Metabolism. In production with its own domain.",
        },
        {
          name: "AndesSupplements",
          stack: "React + Vite + Express + MySQL + WhatsApp API",
          link: "https://github.com/MarcelodaDev",
          description:
            "Fullstack e-commerce with WhatsApp integration for order notifications.",
        },
        {
          name: "Webapp Dra. Tatiana Martínez",
          stack: "Next.js + React + Framer Motion",
          link: "https://github.com/MarcelodaDev/web-doc",
          description:
            "Professional landing page for a medical specialist with advanced animations.",
        },
        {
          name: "AIRON TechFest Data Platform",
          stack: "FastAPI + Streamlit + Pandas + Plotly + scikit-learn",
          link: "https://github.com/MarcelodaDev/airon-techfest-data-platform",
          description:
            "Data analytics platform with ML for a hackathon. Interactive dashboard + prediction API.",
        },
        {
          name: "Estación Nostalgia",
          stack: "React + Flask + PyInstaller",
          link: "https://github.com/MarcelodaDev",
          description: "Cross-platform desktop app packaged with PyInstaller.",
        },
      ],
    },
    contact: {
      index: "05 / CONTACT",
      title: "CONTACT",
      message: "Let's build something together.",
      cta: "SEND EMAIL",
      footer: "Designed and built by Marcelo Orozco.",
    },
  },
};
