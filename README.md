# BDatia - Landing Page

Landing page premium para BDatia – Data Analytics Consulting, construida con Next.js 14, TypeScript y TailwindCSS.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** para type safety
- **TailwindCSS** con tema personalizado
- Diseño responsive y accesible
- Formulario de contacto con validación
- API Route para manejo de formularios
- SEO optimizado con metadata

## 🛠️ Tecnologías

- Next.js 14
- TypeScript
- TailwindCSS
- Zod (validación de formularios)

## 📁 Estructura del proyecto

```
bdatia-web/
├── app/
│   ├── api/contact/route.ts    # API para formulario de contacto
│   ├── globals.css             # Estilos globales
│   ├── layout.tsx              # Layout principal
│   └── page.tsx                # Página principal
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Header con navegación
│   │   └── Footer.tsx          # Footer
│   ├── sections/
│   │   ├── Hero.tsx            # Sección hero
│   │   ├── Problems.tsx        # Problemas que resolvemos
│   │   ├── Services.tsx        # Servicios
│   │   ├── Method.tsx          # Metodología
│   │   ├── Cases.tsx           # Casos de éxito
│   │   ├── About.tsx           # Quién soy
│   │   └── Contact.tsx         # Formulario de contacto
│   └── ui/
│       ├── Button.tsx          # Componente botón reutilizable
│       ├── Card.tsx            # Componentes de tarjeta
│       ├── Input.tsx           # Input con validación
│       ├── Textarea.tsx        # Textarea con validación
│       └── Container.tsx       # Contenedor responsive
├── lib/
│   ├── site.ts                 # Configuración del sitio
│   └── utils.ts                # Utilidades
└── public/                     # Assets estáticos
```

## 🚀 Cómo ejecutar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en navegador:**
   Visita [http://localhost:3000](http://localhost:3000)

## 📝 Cómo editar contenido

El sitio está en **español** (`/`), **inglés** (`/en`) y **portugués** (`/pt`). Cada texto tiene sus tres versiones en el mismo archivo: si cambiás uno, cambialo en los tres bloques.

| Qué querés cambiar | Archivo |
| --- | --- |
| WhatsApp, link de agenda, email, zona, foto | `lib/site.ts` |
| Textos de la portada, menú, formularios, pie | `lib/content/ui.ts` |
| Páginas Pymes, Empresas y Privacidad (incluye precios de paquetes) | `lib/content/pages.ts` |
| Servicios (portada + páginas `/servicios/...`) | `lib/services.ts` |
| Bio, experiencia, habilidades y publicaciones de LinkedIn | `lib/linkedin.ts` |
| Preguntas frecuentes | `lib/faqs.ts` |
| Módulos del curso gratuito | `components/sections/Courses.tsx` + PDFs en `public/cursos/` |

Idiomas: `lib/i18n.ts` (lista de idiomas y rutas) y `middleware.ts` (español sin prefijo, sugerencia de idioma según el navegador en la primera visita). Las páginas viven en `app/[lang]/`.
SEO: `app/sitemap.ts` (con hreflang), `app/robots.ts`, `app/[lang]/opengraph-image.tsx`, `app/icon.svg` y datos estructurados JSON-LD en `app/[lang]/layout.tsx`.

## 📧 Formularios y Zoho

- `/api/contact` (formulario de contacto) y `/api/download` (curso gratuito) envían un aviso por Zoho Mail SMTP.
- Si se cargan las variables `ZOHO_CAMPAIGNS_*`, además suman el contacto a listas de Zoho Campaigns
  (el formulario de contacto solo si la persona marcó la casilla de newsletter).
- Variables: ver `.env.example`. Cargarlas también en Vercel → Settings → Environment Variables.

## 🚀 Despliegue

### Vercel (recomendado)
1. Conectar repositorio a Vercel
2. Configurar variables de entorno si es necesario
3. Desplegar automáticamente

### Cloudflare Pages
1. Conectar repositorio
2. Configurar build command: `npm run build`
3. Configurar output directory: `.next`

### Otro proveedor
```bash
npm run build
npm start
```

## 📄 Licencia

Proyecto privado para BDatia.
