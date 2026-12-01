export type Lang = "es" | "en";

export interface ProjectDetails {
  phases?: string[];
  challenges?: string[];
  solutions?: string[];
  result: string;
}

export interface ProjectItem {
  name: string;
  stack: string;
  demoLink?: string;
  githubLink?: string;
  image?: string;
  featured?: boolean;
  description: string;
  details: ProjectDetails;
}

export interface Translations {
  nav: {
    links: { label: string; href: string }[];
    menu: string;
    skip: string;
    changeLang: string;
    available: string;
  };
  hero: {
    role: string;
    tagline: string;
    subtitle: string;
    scroll: string;
    cta: string;
    cv: string;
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
    others: string;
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
        { label: "PROYECTOS", href: "#projects" },
        { label: "SKILLS", href: "#skills" },
        { label: "CONTACTO", href: "#contact" },
      ],
      menu: "Menú",
      skip: "Saltar al contenido",
      changeLang: "cambiar idioma",
      available: "DISPONIBLE PARA TRABAJAR",
    },
    hero: {
      role: "DESARROLLADOR FULLSTACK JUNIOR",
      // BORRADOR: pendiente de confirmación
      tagline: "Construyo aplicaciones web completas, desde la base de datos hasta la interfaz, para resolver problemas concretos.",
      subtitle: "Riobamba, Ecuador",
      scroll: "SCROLL",
      cta: "VER PROYECTOS",
      cv: "DESCARGAR CV",
    },
    about: {
      index: "01",
      title: "SOBRE MÍ",
      paragraphs: [
        "Desarrollador fullstack de Riobamba, Ecuador. Estudiante de Ingeniería en Software en la ESPOCH.",
        "Especializado en React, Next.js, FastAPI, Express y Python. Me apasiona construir productos reales que resuelven problemas concretos.",
        "Como desarrollador junior, estoy en búsqueda de mi primera experiencia profesional para seguir creciendo. Además, soy un entusiasta de la inteligencia artificial y su aplicación en el desarrollo de software.",
      ],
      photoAlt: "Foto de Marcelo David Orozco Hernández",
    },
    skills: {
      index: "03",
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
      index: "02",
      title: "PROYECTOS",
      viewProject: "VER PROYECTO",
      viewCode: "CÓDIGO",
      moreInfo: "MÁS INFORMACIÓN",
      close: "CERRAR",
      comingSoon: "DEMO PRÓXIMAMENTE",
      others: "OTROS PROYECTOS",
      detailLabels: {
        phases: "Fases del proyecto",
        challenges: "Retos",
        solutions: "Soluciones",
        result: "Resultado",
      },
      items: [
        {
          name: "Settled",
          stack: "Node.js + Express + PayPal Invoicing API + Groq (tool calling) + AG Grid",
          demoLink: "https://settled-sise.onrender.com",
          githubLink: "https://github.com/MarcelodaDev/Settled",
          image: "/images/projects/settled.jpg",
          featured: true,
          description: "Asistente de cobros con IA sobre PayPal (sandbox): convierte una instrucción en español o inglés en una factura. Proyecto individual para la hackatón \"Build What's Next with PayPal and AI\".",
          details: {
            phases: ["Flujo de instrucción a factura, con confirmación del usuario", "Panel de estados con AG Grid, recordatorios y consultas", "Despliegue en Render, interfaz bilingüe y manejo de errores"],
            challenges: ["Evitar que la IA invente datos o calcule mal", "Evitar facturas duplicadas al confirmar dos veces", "Evitar que el modelo deforme el enlace de pago"],
            solutions: ["Tool calling forzado, validación en el servidor y cálculos hechos en código", "Número único por propuesta, que PayPal rechaza si se repite", "La IA escribe un marcador y el servidor lo sustituye por el enlace"],
            result: "Enviado a la hackatón con demo pública y video. La demo usa el sandbox de PayPal y puede tardar cerca de un minuto en despertar.",
          },
        },
        {
          name: "SEEM Sierra Centro",
          stack: "React + Vite + TypeScript + Express + MySQL",
          demoLink: "https://seemsierracentro.ec",
          image: "/images/projects/seem.jpg",
          featured: true,
          description: "Sitio web institucional para la Sociedad Ecuatoriana de Endocrinología y Metabolismo. En producción con dominio propio.",
          details: {
            challenges: ["Lograr una imagen profesional sin caer en las páginas cuadradas y aburridas habituales del sector", "Resolver la lógica y la programación tanto en el frontend como en el backend", "Implementar la API para las distintas acciones de la Sociedad", "Hacer correctamente mi primer despliegue"],
            result: "Mi primer proyecto grande: una aplicación web con sistema de administración, en producción con dominio propio.",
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
          image: "/images/projects/tatiana.jpg",
          featured: true,
          description: "Landing page profesional para médico especialista con animaciones avanzadas.",
          details: {
            phases: ["Definir el objetivo: que las personas conozcan a la doctora y la contacten", "Diseñar una landing con su información más relevante y sus datos de contacto", "Trabajar el SEO para acercarla a los primeros resultados de Google"],
            result: "Landing en producción en dratatianamartinez.ec, pensada para atraer pacientes.",
          },
        },
        {
          name: "Investigación: inyección de instrucciones en agentes de IA",
          stack: "Python + Groq (gpt-oss-20b)",
          githubLink: "https://github.com/MarcelodaDev/agent-injection-lab",
          description: "Investigación en curso sobre inyección indirecta de instrucciones en agentes con herramientas: cuánto protegen las defensas basadas en prompt frente a las de arquitectura.",
          details: {
            phases: ["Completado: agente propio con herramientas simuladas y línea base", "Completado: primeros ataques y medición de filtraciones", "Pendiente: catálogo de ataques, defensas, ataques adaptativos e informe"],
            result: "En curso. Los resultados preliminares usan una muestra pequeña y un solo modelo, y todavía no se evalúan defensas.",
          },
        },
        {
          name: "AIRON TechFest Data Platform",
          stack: "FastAPI + scikit-learn + Streamlit + Pandas + Plotly + Chart.js",
          githubLink: "https://github.com/MarcelodaDev/airon-techfest-data-platform",
          description: "Proyecto en equipo para un hackathon, donde me encargué de interpretar los datos y mostrarlos en una interfaz. Datos sintéticos de impacto social en Ecuador: dashboard de exploración, API de predicción y frontend web.",
          details: {
            phases: ["Generación de datasets sintéticos, limpios y con errores", "Dashboard en Streamlit para explorar y limpiar los datos", "Entrenamiento de modelos Random Forest de clasificación y regresión", "API en FastAPI y frontend en HTML, JavaScript y Chart.js"],
            result: "Flujo completo desde el entrenamiento hasta la web a través de la API. Al ser datos aleatorios, el objetivo fue demostrar el pipeline, no la precisión.",
          },
        },
        {
          name: "LactoGestión",
          stack: "React + TypeScript + Tremor + Framer Motion + Flask + SQLite",
          githubLink: "https://github.com/MarcelodaDev/LactoGestion-Sistema",
          description: "Proyecto individual. Sistema de escritorio para plantas de acopio de leche: recepción, control de calidad, inventario y despacho.",
          details: {
            phases: ["Gestión de productores con papelera de reciclaje", "Recepción de leche con parámetros de calidad: temperatura, densidad, alcohol y antibióticos", "Inventario calculado a partir de recepciones y despachos, e historial de rechazos", "Empaquetado como ejecutable de Windows con PyInstaller"],
            result: "Aplicación de escritorio con backend en Flask, base de datos SQLite e interfaz en React.",
          },
        },
      ],
    },
    contact: {
      index: "04 / CONTACTO",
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
        { label: "PROJECTS", href: "#projects" },
        { label: "SKILLS", href: "#skills" },
        { label: "CONTACT", href: "#contact" },
      ],
      menu: "Menu",
      skip: "Skip to content",
      changeLang: "change language",
      available: "AVAILABLE FOR WORK",
    },
    hero: {
      role: "JUNIOR FULLSTACK DEVELOPER",
      // DRAFT: pending confirmation
      tagline: "I build complete web apps, from the database to the interface, to solve concrete problems.",
      subtitle: "Riobamba, Ecuador",
      scroll: "SCROLL",
      cta: "VIEW PROJECTS",
      cv: "DOWNLOAD CV",
    },
    about: {
      index: "01",
      title: "ABOUT",
      paragraphs: [
        "Fullstack developer from Riobamba, Ecuador. Software Engineering student at ESPOCH.",
        "Specialized in React, Next.js, FastAPI, Express and Python. I'm passionate about building real products that solve concrete problems.",
        "As a junior developer, I'm looking for my first professional experience to keep growing. I'm also an AI enthusiast, keen on applying it to software development.",
      ],
      photoAlt: "Photo of Marcelo David Orozco Hernández",
    },
    skills: {
      index: "03",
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
      index: "02",
      title: "PROJECTS",
      viewProject: "VIEW PROJECT",
      viewCode: "CODE",
      moreInfo: "MORE INFO",
      close: "CLOSE",
      comingSoon: "DEMO COMING SOON",
      others: "MORE PROJECTS",
      detailLabels: {
        phases: "Project phases",
        challenges: "Challenges",
        solutions: "Solutions",
        result: "Result",
      },
      items: [
        {
          name: "Settled",
          stack: "Node.js + Express + PayPal Invoicing API + Groq (tool calling) + AG Grid",
          demoLink: "https://settled-sise.onrender.com",
          githubLink: "https://github.com/MarcelodaDev/Settled",
          image: "/images/projects/settled.jpg",
          featured: true,
          description: "AI collections assistant on PayPal (sandbox): turns an instruction in Spanish or English into an invoice. Solo project for the \"Build What's Next with PayPal and AI\" hackathon.",
          details: {
            phases: ["Instruction-to-invoice flow with user confirmation", "Status dashboard with AG Grid, reminders and queries", "Deployment on Render, bilingual interface and error handling"],
            challenges: ["Keeping the AI from making up data or miscalculating", "Avoiding duplicate invoices on double confirmation", "Keeping the model from mangling the payment link"],
            solutions: ["Forced tool calling, server-side validation and calculations done in code", "Unique number per proposal, which PayPal rejects if repeated", "The AI writes a placeholder and the server swaps in the link"],
            result: "Submitted to the hackathon with a public demo and video. The demo uses the PayPal sandbox and can take about a minute to wake up.",
          },
        },
        {
          name: "SEEM Sierra Centro",
          stack: "React + Vite + TypeScript + Express + MySQL",
          demoLink: "https://seemsierracentro.ec",
          image: "/images/projects/seem.jpg",
          featured: true,
          description: "Institutional website for the Ecuadorian Society of Endocrinology and Metabolism. In production with its own domain.",
          details: {
            challenges: ["Achieving a professional look while avoiding the boxy, dull pages common in the field", "Working out the logic and code on both the frontend and the backend", "Implementing the API for the Society's different actions", "Getting my first deployment right"],
            result: "My first large project: a web app with an admin system, live in production on its own domain.",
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
          image: "/images/projects/tatiana.jpg",
          featured: true,
          description: "Professional landing page for a medical specialist with advanced animations.",
          details: {
            phases: ["Defining the goal: let people get to know the doctor and contact her", "Designing a landing page with her key information and contact details", "Working on SEO to bring it closer to the top Google results"],
            result: "Landing page live at dratatianamartinez.ec, designed to attract patients.",
          },
        },
        {
          name: "Research: prompt injection in AI agents",
          stack: "Python + Groq (gpt-oss-20b)",
          githubLink: "https://github.com/MarcelodaDev/agent-injection-lab",
          description: "Ongoing research on indirect prompt injection in tool-using agents: how prompt-based defenses compare with architectural ones.",
          details: {
            phases: ["Done: custom agent with simulated tools and a baseline", "Done: first attacks and leak measurement", "Pending: attack catalogue, defenses, adaptive attacks and report"],
            result: "Ongoing. Preliminary results use a small sample and a single model, and no defenses have been evaluated yet.",
          },
        },
        {
          name: "AIRON TechFest Data Platform",
          stack: "FastAPI + scikit-learn + Streamlit + Pandas + Plotly + Chart.js",
          githubLink: "https://github.com/MarcelodaDev/airon-techfest-data-platform",
          description: "Team hackathon project where I was in charge of interpreting the data and presenting it in an interface. Synthetic social-impact data from Ecuador: exploration dashboard, prediction API and web frontend.",
          details: {
            phases: ["Synthetic datasets, both clean and with errors", "Streamlit dashboard to explore and clean the data", "Random Forest classification and regression models", "FastAPI API and an HTML, JavaScript and Chart.js frontend"],
            result: "Full flow from training to web client through the API. Since the data is random, the goal was to show the pipeline, not accuracy.",
          },
        },
        {
          name: "LactoGestión",
          stack: "React + TypeScript + Tremor + Framer Motion + Flask + SQLite",
          githubLink: "https://github.com/MarcelodaDev/LactoGestion-Sistema",
          description: "Solo project. Desktop system for milk collection plants: intake, quality control, inventory and dispatch.",
          details: {
            phases: ["Producer management with a recycle bin", "Milk intake with quality parameters: temperature, density, alcohol and antibiotics", "Inventory derived from intakes and dispatches, plus a rejection history", "Packaged as a Windows executable with PyInstaller"],
            result: "Desktop application with a Flask backend, SQLite database and React interface.",
          },
        },
      ],
    },
    contact: {
      index: "04 / CONTACT",
      title: "CONTACT",
      message: "Let's build something together.",
      cta: "SEND EMAIL",
      footer: "Designed and built by Marcelo Orozco.",
    },
  },
};
