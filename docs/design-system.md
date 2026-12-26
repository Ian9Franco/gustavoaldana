# Design System — Gustavo Aldana Propiedades

## Dirección Visual: Minimalismo Arquitectónico & Vidrio Ahumado
Inspirado en el lenguaje visual de `fluid.glass` (Exo Ape), el sistema combina fotografía arquitectónica protagonista con superficies de vidrio ahumado y esmerilado por CSS, esquinas rectas de `0px` (excepto badges pill) y líneas divisorias de `1px`.

## 1. Paleta y Superficies (`app/globals.css` & `lib/tokens.ts`)

| Token | Valor | Uso |
|---|---|---|
| `--surface-canvas` | `#F3F1EC` | Lienzo principal (piedra caliza cálida) |
| `--surface-subtle` | `#EAE7E0` | Superficies secundarias y placeholders |
| `--surface-elevated` | `#FFFFFF` | Inputs y tarjetas elevadas |
| `--surface-inverse` | `#111111` | Bloques oscuros, footer, CTAs primarios |
| `--surface-smoked` | `rgba(17, 17, 17, 0.80)` + `blur(32px)` | Barra de navegación flotante inferior y overlay de menú |
| `--surface-frosted` | `linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.24))` + `blur(32px)` | CTAs y badges sobre fotografía/video |
| `--ink-primary` | `#111111` | Titulares y texto principal |
| `--ink-secondary` | `#54524C` | Descripciones y subtítulos |
| `--ink-muted` | `#827F77` | Metadatos y etiquetas secundarias |
| `--border-hairline` | `rgba(17, 17, 17, 0.14)` | Reglas arquitectónicas de `1px` |
| `--accent-bronze` | `#8C6A4A` | Acento sobrio reservado para estados especiales |
| `--accent-whatsapp` | `#25D366` | Indicador sutil en botones de WhatsApp |

## 2. Tipografía (`next/font/google`)
- **Display & UI Sans (`Plus Jakarta Sans`)**: pesos `300`, `400`, `500`, `600`, tracking ajustado (`-0.03em`) en titulares grandes (`display-xl`, `display-lg`, `display-md`).
- **Monospace Técnico (`IBM Plex Mono`)**: usado siempre en mayúsculas (`mono-label`, `11px`, tracking `0.09em`) para:
  - Eyebrows con prefijo `+` (`+ PROPIEDADES DESTACADAS`)
  - Botones y enlaces de acción con prefijo `↳` o `→` (`↳ AGENDAR VISITA`, `→ VER FICHA`)
  - Códigos de referencia CRM, badges y metadatos numéricos (`tabular-nums`).

## 3. Geometría y Profundidad
- **Esquinas**: `0px` (`rounded-none`) en botones, cards, inputs, drawers y navegación flotante.
- **Excepción intencional**: `9999px` (`rounded-full`) exclusivamente en `Badge` (etiquetas de operación y características).
- **Sin sombras pesadas**: la jerarquía se logra mediante contraste claro/oscuro, reglas `1px` y desenfoque `backdrop-filter: blur(32px)`.

## 4. Sistema de Movimiento (`lib/motion.ts`)
- **Curvas**: `architectural` (`[0.16, 1, 0.3, 1]`) y `dramatic` (`[0.76, 0, 0.24, 1]`).
- **Tiempos**: `fast` (`180ms`), `base` (`360ms`), `editorial` (`720ms`), `drawer` (`520ms`).
- **Accesibilidad**: soporte estricto de `prefers-reduced-motion` en CSS, Motion y GSAP ScrollTrigger.
