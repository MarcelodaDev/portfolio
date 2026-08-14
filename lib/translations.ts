export type Lang = "es" | "en";

export interface ProjectDetails {
  phases: string[];
  challenges: string[];
  solutions: string[];
  result: string;
}

export interface ProjectItem {
  name: string;
  stack: string;
  demoLink?: string;
  githubLink?: string;
  description: string;
  details: ProjectDetails;
}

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
    viewCode: string;
    moreInfo: string;
    close: string;
    comingSoon: string;
    detailLabels: {
      phases: string;
      challenges: string;
      solutions: string;
      result: string;
    };
    items: ProjectItem[];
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
        "Como desarrollador junior, estoy en búsqueda de mi primera experiencia profesional para seguir creciendo. Además, soy un entusiasta de la inteligencia artificial y su aplicación en el desarrollo de software.",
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
      viewCode: "CÓDIGO",
      moreInfo: "MÁS INFORMACIÓN",
      close: "CERRAR",
      comingSoon: "DEMO PRÓXIMAMENTE",
      detailLabels: {
        phases: "Fases del proyecto",
        challenges: "Retos",
        solutions: "Soluciones",
        result: "Resultado",
      },
      items: [
        {
          name: "SEEM Sierra Centro",
          stack: "React + Vite + TypeScript + Express + MySQL",
          demoLink: "https://seemsierracentro.ec",
          description:
            "Sitio web institucional para la Sociedad Ecuatoriana de Endocrinología y Metabolismo. En producción con dominio propio.",
          details: {
            phases: [
              "Levantamiento de requerimientos con la directiva de la sociedad",
              "Diseño de la arquitectura frontend/backend y modelo de datos",
              "Desarrollo de sitio institucional y panel de gestión de contenido",
              "Despliegue en producción con dominio propio",
            ],
            challenges: [
              "Estructurar contenido institucional variado (noticias, eventos, directiva) de forma escalable",
              "Dar autonomía a personal no técnico para actualizar el sitio",
            ],
            solutions: [
              "Componentes React reutilizables por tipo de contenido",
              "API en Express con endpoints simples orientados a un panel de administración",
              "Base de datos MySQL con modelo normalizado para noticias y eventos",
            ],
            result:
              "Sitio institucional en producción, con dominio propio, utilizado activamente por la sociedad para publicar información y eventos.",
          },
        },
        {
          name: "StockFlow",
          stack: "React + TypeScript + Express + SQLite + JWT + Recharts + Docker",
          githubLink: "https://github.com/MarcelodaDev/stockflow",
          description:
            "Sistema de gestión de inventario, ventas y finanzas para pequeñas empresas, con control de acceso por roles y dashboard analítico. Construido para un emprendimiento real.",
          details: {
            phases: [
              "Análisis con un emprendimiento real (Andes Supplements): modelo de datos para inventario, ventas, clientes y compras a crédito.",
              "API REST en Express con SQLite, autenticación JWT y control de acceso por roles (administrador, vendedor y solo lectura).",
              "Panel en React + TypeScript con React Router, dashboard con gráficas, reportes exportables a PDF/Excel y búsqueda con paginación.",
              "Auditoría de seguridad, batería de pruebas automatizadas y despliegue en Docker como servicio único.",
            ],
            challenges: [
              "El código tenía un secreto JWT por defecto embebido y un endpoint que volcaba la base completa —incluidos los hashes de contraseñas— sin autenticación.",
              "La integración de WhatsApp arrancaba Chrome vía Puppeteer al importar el módulo, así que cualquier servidor Linux moría al arrancar.",
              "Distinguir un 403 por rol insuficiente de un 401 por sesión inválida: tratarlos igual expulsaba al usuario de demostración al primer clic.",
              "El cálculo de ganancia omitía el costo variable por unidad en los formularios de venta, mostrando un margen mayor que el real.",
            ],
            solutions: [
              "Configuración con validación estricta: la aplicación no arranca sin JWT_SECRET. El volcado de base se reemplazó por reportes filtrados por fecha y por rol.",
              "Middlewares requireRole y requireAccess que convierten server.js en una matriz de permisos auditable de un vistazo.",
              "Migración de MySQL a SQLite para que el proyecto se clone y ejecute sin configurar nada, con un adaptador que preservó la firma de las consultas existentes.",
              "PDF y Excel generados en el cliente con import dinámico, manteniéndolos fuera del bundle inicial.",
            ],
            result:
              "Aplicación completa y desplegable con tres roles de usuario, dashboard con gráficas, reportes exportables y 17 pruebas automatizadas sobre la capa de acceso y la base de datos.",
          },
        },
        {
          name: "Webapp Dra. Tatiana Martínez",
          stack: "Next.js + React + Framer Motion",
          demoLink: "https://dratatianamartinez.ec/",
          githubLink: "https://github.com/MarcelodaDev/web-doc",
          description:
            "Landing page profesional para médico especialista con animaciones avanzadas.",
          details: {
            phases: [
              "Traducción de la identidad de marca a un diseño web",
              "Construcción del sitio con Next.js",
              "Implementación de animaciones con Framer Motion",
              "Despliegue en producción bajo dominio propio",
            ],
            challenges: [
              "Mantener buen rendimiento con animaciones elaboradas",
              "Lograr un diseño responsive consistente en todos los dispositivos",
            ],
            solutions: [
              "Variantes de animación optimizadas y carga diferida de secciones",
              "Diseño mobile-first con Tailwind CSS",
              "Configuración de metadatos y SEO propios de Next.js",
            ],
            result:
              "Sitio profesional en producción en dratatianamartinez.ec, usado para atraer e informar a pacientes.",
          },
        },
        {
          name: "AIRON TechFest Data Platform",
          stack: "FastAPI + Streamlit + Pandas + Plotly + scikit-learn",
          githubLink: "https://github.com/MarcelodaDev/airon-techfest-data-platform",
          description:
            "Plataforma de análisis de datos con ML para hackathon. Dashboard interactivo + API de predicción.",
          details: {
            phases: [
              "Limpieza y preparación de datos con Pandas",
              "Análisis exploratorio y visualización con Plotly",
              "Entrenamiento de modelo de predicción con scikit-learn",
              "Construcción de dashboard interactivo en Streamlit y API en FastAPI",
            ],
            challenges: [
              "Tiempo limitado de hackathon para llevar el proyecto de datos crudos a demo funcional",
              "Dataset con inconsistencias que requerían limpieza previa al modelado",
            ],
            solutions: [
              "Pipeline de limpieza reproducible con Pandas",
              "Modelo baseline con scikit-learn priorizando velocidad de entrega",
              "Endpoint de predicción en FastAPI consumido en vivo desde el dashboard",
            ],
            result:
              "Plataforma funcional de extremo a extremo presentada en el hackathon, combinando analítica y predicción en tiempo real.",
          },
        },
        {
          name: "Lactogestion",
          stack: "React + Vite + Tremor + Framer Motion",
          githubLink: "https://github.com/MarcelodaDev/LactoGestion-Sistema",
          description:
            "Dashboard de gestión para el sector lácteo con visualización de datos productivos y gráficos interactivos.",
          details: {
            phases: [
              "Levantamiento de requerimientos del sector lácteo",
              "Diseño del modelo de datos productivos",
              "Construcción del dashboard con componentes Tremor",
              "Pulido de interacciones y animaciones con Framer Motion",
            ],
            challenges: [
              "Representar de forma clara indicadores de producción propios del sector lácteo",
              "Elegir el tipo de gráfico adecuado para cada métrica productiva",
            ],
            solutions: [
              "Componentes Tremor para una visualización de datos consistente",
              "Configuración de gráficos a medida según cada KPI",
              "Arquitectura modular en React + Vite orientada al rendimiento",
            ],
            result:
              "Dashboard de gestión funcional que da visibilidad sobre la producción del sector lácteo mediante gráficos interactivos.",
          },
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
        "As a junior developer, I'm looking for my first professional experience to keep growing. I'm also an AI enthusiast, keen on applying it to software development.",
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
      viewCode: "CODE",
      moreInfo: "MORE INFO",
      close: "CLOSE",
      comingSoon: "DEMO COMING SOON",
      detailLabels: {
        phases: "Project phases",
        challenges: "Challenges",
        solutions: "Solutions",
        result: "Result",
      },
      items: [
        {
          name: "SEEM Sierra Centro",
          stack: "React + Vite + TypeScript + Express + MySQL",
          demoLink: "https://seemsierracentro.ec",
          description:
            "Institutional website for the Ecuadorian Society of Endocrinology and Metabolism. In production with its own domain.",
          details: {
            phases: [
              "Requirements gathering with the society's board",
              "Frontend/backend architecture and data model design",
              "Development of the institutional site and content management panel",
              "Production deployment with its own domain",
            ],
            challenges: [
              "Structuring varied institutional content (news, events, board) in a scalable way",
              "Giving non-technical staff autonomy to update the site",
            ],
            solutions: [
              "Reusable React components by content type",
              "Express API with simple endpoints geared toward an admin panel",
              "Normalized MySQL data model for news and events",
            ],
            result:
              "Institutional site live in production, on its own domain, actively used by the society to publish information and events.",
          },
        },
        {
          name: "StockFlow",
          stack: "React + TypeScript + Express + SQLite + JWT + Recharts + Docker",
          githubLink: "https://github.com/MarcelodaDev/stockflow",
          description:
            "Inventory, sales and finance management system for small businesses, with role-based access control and an analytics dashboard. Built for a real business.",
          details: {
            phases: [
              "Analysis with a real business (Andes Supplements): data model for inventory, sales, clients and credit-card purchases.",
              "REST API in Express with SQLite, JWT authentication and role-based access control (admin, salesperson and read-only).",
              "React + TypeScript panel with React Router, a charts dashboard, PDF/Excel report exports, and search with pagination.",
              "Security audit, automated test suite, and Docker deployment as a single service.",
            ],
            challenges: [
              "The codebase shipped a hardcoded fallback JWT secret and an endpoint that dumped the entire database — including password hashes — with no authentication.",
              "The WhatsApp integration launched Chrome via Puppeteer at module import, so any Linux server died on startup.",
              "Telling a 403 (insufficient role) apart from a 401 (invalid session): treating them alike kicked the demo user out on their first click.",
              "The profit calculation omitted the per-unit variable cost in the sale forms, showing a higher margin than the real one.",
            ],
            solutions: [
              "Strictly validated config: the app refuses to boot without JWT_SECRET. The database dump was replaced by reports scoped by date and role.",
              "requireRole and requireAccess middlewares that turn server.js into a permission matrix auditable at a glance.",
              "Migrated MySQL to SQLite so the project clones and runs with zero configuration, using an adapter that preserved the existing query signature.",
              "PDF and Excel generated client-side via dynamic import, keeping them out of the initial bundle.",
            ],
            result:
              "A complete, deployable application with three user roles, a charts dashboard, exportable reports and 17 automated tests covering the access layer and the database.",
          },
        },
        {
          name: "Webapp Dra. Tatiana Martínez",
          stack: "Next.js + React + Framer Motion",
          demoLink: "https://dratatianamartinez.ec/",
          githubLink: "https://github.com/MarcelodaDev/web-doc",
          description:
            "Professional landing page for a medical specialist with advanced animations.",
          details: {
            phases: [
              "Translating the brand identity into a web design",
              "Building the site with Next.js",
              "Implementing animations with Framer Motion",
              "Production deployment on its own domain",
            ],
            challenges: [
              "Keeping good performance with elaborate animations",
              "Achieving a consistent responsive design across devices",
            ],
            solutions: [
              "Optimized animation variants and lazy-loaded sections",
              "Mobile-first design with Tailwind CSS",
              "Next.js metadata and SEO configuration",
            ],
            result:
              "Professional site live at dratatianamartinez.ec, used to attract and inform patients.",
          },
        },
        {
          name: "AIRON TechFest Data Platform",
          stack: "FastAPI + Streamlit + Pandas + Plotly + scikit-learn",
          githubLink: "https://github.com/MarcelodaDev/airon-techfest-data-platform",
          description:
            "Data analytics platform with ML for a hackathon. Interactive dashboard + prediction API.",
          details: {
            phases: [
              "Data cleaning and preparation with Pandas",
              "Exploratory analysis and visualization with Plotly",
              "Training a prediction model with scikit-learn",
              "Building an interactive Streamlit dashboard and a FastAPI endpoint",
            ],
            challenges: [
              "Limited hackathon time to go from raw data to a working demo",
              "Dataset inconsistencies requiring cleanup before modeling",
            ],
            solutions: [
              "Reproducible cleaning pipeline with Pandas",
              "Baseline scikit-learn model prioritizing delivery speed",
              "FastAPI prediction endpoint consumed live from the dashboard",
            ],
            result:
              "Fully working end-to-end platform presented at the hackathon, combining analytics and real-time prediction.",
          },
        },
        {
          name: "Lactogestion",
          stack: "React + Vite + Tremor + Framer Motion",
          githubLink: "https://github.com/MarcelodaDev/LactoGestion-Sistema",
          description:
            "Management dashboard for the dairy sector with productive data visualization and interactive charts.",
          details: {
            phases: [
              "Requirements gathering for the dairy sector",
              "Production data model design",
              "Dashboard build with Tremor components",
              "Interaction and animation polish with Framer Motion",
            ],
            challenges: [
              "Clearly representing production indicators specific to the dairy sector",
              "Choosing the right chart type for each production metric",
            ],
            solutions: [
              "Tremor components for consistent data visualization",
              "Custom chart configuration per KPI",
              "Modular React + Vite architecture focused on performance",
            ],
            result:
              "Working management dashboard giving visibility into dairy sector production through interactive charts.",
          },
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
