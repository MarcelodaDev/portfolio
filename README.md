# Marcelo Orozco — Portfolio

Portafolio personal de **Marcelo David Orozco Hernández**, Software Engineer / Fullstack Developer de Riobamba, Ecuador.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Características

- Diseño minimalista en negro (`#0a0a0a`) con acento verde (`#22c55e`), inspirado en [abrahambankole.dev](https://www.abrahambankole.dev/).
- Secciones numeradas: Hero, About, Skills, Projects, Contact.
- Toggle de idioma **ES / EN** mediante `LanguageContext` (`context/LanguageContext.tsx`) y diccionario en `lib/translations.ts`.
- Animaciones de entrada con Framer Motion.
- Indicador "AVAILABLE FOR WORK" en el nav.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Foto de perfil

La sección About espera una imagen en `public/images/foto.jpg` (ver `public/images/README.md`). Si no existe, se muestra un placeholder automáticamente — no es necesario agregarla para que el sitio funcione.

## Estructura

```
app/            # Rutas y layout (App Router)
components/     # Nav, Hero, About, Skills, Projects, Contact, etc.
context/        # LanguageContext (toggle ES/EN)
lib/            # Diccionario de traducciones
public/images/  # Foto de perfil (foto.jpg)
```

## Deploy

Listo para desplegar en [Vercel](https://vercel.com/new): importa el repositorio y Vercel detecta Next.js automáticamente, sin configuración adicional.
