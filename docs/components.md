# Catálogo de Componentes y Rutas — Gustavo Aldana Propiedades

## Capa de Datos Propi CRM (`lib/crm/` & `lib/types/`)
- `lib/types/property.ts`: contrato alineado con `D:\.CodeProjects\propi` (`venta`, `alquiler`, `temporario`; `casa`, `departamento`, `ph`, `terreno`, `local`, `oficina`, `cochera`, `quinta`).
- `lib/crm/propi-provider.ts`: cliente HTTP para `GET /api/public/[slug]/propiedades` y `GET /api/public/[slug]/propiedades/[propiedadId]`, con resolución automática de fotos (`/uploads/...`).
- `lib/crm/mock-provider.ts`: catálogo de ejemplo local para desarrollo inmediato sin CRM levantado.
- `lib/crm/index.ts`: selector automático (`PropiPropertyRepository` si existen `PROPI_API_URL` y `PROPI_AGENCY_SLUG`; fallback a mock).
- `app/api/consultas/route.ts`: proxy server-side hacia `POST /api/public/[slug]/consultas` en Propi CRM para alta de leads.
- `lib/whatsapp.ts`: generador de enlaces `wa.me` con mensajes contextualizados por propiedad y código CRM.

## Componentes Base (`components/ui/`)
- `Container`, `Eyebrow`, `Divider`, `Button`, `Badge`, `Card`, `Input`/`Select`/`Textarea`, `ChipToggleGroup`, `Tabs`, `PropertyCard`, `SlideOver`, `Modal`.

## Primitivos de Movimiento (`components/motion/`)
- `Reveal`, `StaggerGroup`/`StaggerItem`, `TextSplit`, `ParallaxMedia` (GSAP ScrollTrigger), `Magnetic`.

## Secciones y Páginas (`components/sections/` & `app/`)
- **Globales**: `SiteShell` (TopBar minimalista, barra flotante inferior en vidrio ahumado + menú expandido, Footer editorial, contexto `useVisitDrawer`), `VisitDrawer` (SlideOver conectado a `/api/consultas` + WhatsApp).
- **Home (`/`)**: `HomePreviewClient` — Hero full-bleed con buscador rápido en vidrio ahumado, declaración editorial + parallax, grilla destacada, banda oscura de visitas/WhatsApp, índice interactivo `PropertyIndexList` con hover preview y bloque final de tasaciones.
- **Catálogo (`/propiedades`)**: `CatalogClient` — tabs animados por operación (`Motion layoutId`), filtros por tipo, ambientes, búsqueda libre y ordenamiento, toggle vista Grilla / Índice y búsqueda asistida por WhatsApp.
- **Ficha (`/propiedades/[slug]`)**: `PropertyDetailClient` — galería inmersiva con lightbox full-screen (navegación por teclado), ficha técnica en grilla hairline, amenities, card sticky de consulta/visita + WhatsApp y propiedades similares.
- **Tasaciones (`/tasaciones`)**: `AppraisalClient` — proceso en 3 etapas + formulario de solicitud de tasación conectado a `/api/consultas` + WhatsApp.
- **Nosotros (`/nosotros`)**: `AboutClient` — historia, pilares del estudio y acceso directo a visitas/WhatsApp.
- **Contacto (`/contacto`)**: `ContactClient` — formulario directo conectado a `/api/consultas`, WhatsApp inmediato y horarios.
- **Styleguide (`/styleguide`)**: `StyleguideClient` — documentación viva de tokens, superficies de vidrio, componentes UI y primitivos de movimiento.
