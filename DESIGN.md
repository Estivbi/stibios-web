# DESIGN.md — stibios-web

Fuente de verdad visual. El agente `frontend` la lee antes de tocar interfaz. Nada de valores a mano fuera de estos tokens.

Se rellenó en diciembre de 2026 con el rediseño "portfolio + servicios": recoge los tokens que la web ya usaba (no es una dirección nueva) y añade los dos tonos de texto que faltaban para cumplir contraste AA.

## Dirección

- **Una frase:** el taller de una programadora: oscuro, técnico y ordenado, donde los proyectos reales son la prueba y cada uno lleva a un servicio.
- **Referencia principal:** la propia web de Stibios (terminal oscura, mono para etiquetas, cian + morado). Sin referencias externas mezcladas.
- **Intensidad de estilo:** MEDIA. Es la marca propia, pero su trabajo es vender servicios: las capturas de los proyectos son las protagonistas, no los efectos.

## Tokens

Definidos en `src/styles/global.css` (`@theme`). En Tailwind se usan como `bg-stibios-bg`, `text-stibios-accent`, etc.

### Color
| Rol | Token | Valor | Uso |
|---|---|---|---|
| Fondo | `--color-stibios-bg` | `#1D1F27` | Fondo de página |
| Superficie | `--color-stibios-surface` | `#2C2F3F` | Tarjetas, navbar |
| Borde | `--color-stibios-border` | `#3A3D52` | Bordes y separadores |
| Texto | `--color-stibios-text` | `#F8FAFC` | Texto principal (y `text-white`) |
| Texto secundario | `--color-stibios-dim` | `#A8B5C5` | Párrafos y metadatos |
| Acento | `--color-stibios-accent` | `#0891B2` | Fondos de botón, bordes, iconos, texto grande |
| Acento para texto | `--color-stibios-accent-text` | `#06B6D4` | Texto pequeño en cian sobre el fondo (AA) |
| Secundario | `--color-stibios-purple` | `#7C3AED` | Productos propios, IA: bordes, fondos, iconos |
| Secundario para texto | `--color-stibios-purple-text` | `#A78BFA` | Texto pequeño en morado sobre el fondo (AA) |
| Éxito ("live") | `emerald-400` de Tailwind | — | Solo el punto y la etiqueta de estado |
| Aviso ("beta", "en desarrollo") | `amber-300` de Tailwind | — | Solo etiquetas de estado |

Contraste sobre `--color-stibios-bg`: `accent` 4,4:1 (vale para texto ≥ 18 px o negrita ≥ 14 px, no para texto pequeño); `accent-text` 6,8:1; `purple` 2,9:1 (nunca para texto); `purple-text` 6,0:1; `dim` 8,6:1.

### Tipografía
- Títulos: `--font-sans` (Inter / sistema), negrita, `tracking-tighter`.
- Cuerpo: `--font-sans`, 16–18 px, `leading-relaxed`.
- Mono: `--font-mono` (JetBrains Mono): etiquetas, estados, stack, rutas tipo `/servicios`.
- Escala: h1 `text-4xl md:text-7xl`, h2 `text-3xl md:text-5xl`, h3 `text-xl`, etiquetas `text-xs` mono en mayúsculas con `tracking-widest`.

### Espaciado, radios y elevación
- Escala de espaciado: la de Tailwind. Secciones `py-20 md:py-28`, contenedor `max-w-6xl px-4` (lectura: `max-w-3xl`).
- Radios: tarjetas `rounded-2xl`, botones `rounded-lg`, píldoras `rounded-full`.
- Sombras / bordes: borde `border-stibios-border` siempre; al pasar el ratón, borde del color de la sección (`accent` o `purple`) con opacidad 50 %. Sin sombras de neón.

### Movimiento
- Duraciones y curvas: `transition-all duration-300`; zoom de captura `scale-[1.03]` en hover.
- Respeta `prefers-reduced-motion` (`motion-safe:` en animaciones decorativas).

## Componentes base
- **Botón primario:** fondo `stibios-accent`, texto `stibios-bg` en negrita, `rounded-lg`, hover a `white`. Foco: `focus-visible:outline-2 outline-stibios-accent-text outline-offset-2`.
- **Botón secundario:** transparente, borde `stibios-border`, texto blanco; hover con borde `accent`.
- **Tarjeta de proyecto (`ProjectCard`):** captura 16:10 arriba, estado + etiqueta mono, nombre, una frase, stack y dos acciones: "Ver proyecto" y "¿Quieres algo así?" (lleva al servicio que encaja).
- **Etiqueta de estado:** Live (emerald), Beta / En desarrollo (amber), Próximamente (dim).
- **Navegación:** píldora fija en escritorio, menú a pantalla completa en móvil.

## Hacer / No hacer
- Hacer: enseñar capturas reales; decir el estado real de cada proyecto; enlazar cada proyecto con un servicio; hablar en primera persona del singular.
- No hacer: cifras, clientes, testimonios o "casos de éxito" inventados; dashboards o logs simulados que parezcan reales; el plural "hacemos/creamos"; morado para texto pequeño.

## Responsive y accesibilidad
- Puntos de corte: móvil (375), tablet (768, `md`), escritorio (1280, `xl`).
- Contraste mínimo AA, foco visible, objetivos táctiles de al menos 44 px.
- Toda captura lleva `alt` que describe qué se ve; las decorativas, `alt=""`.
