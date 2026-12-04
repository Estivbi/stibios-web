# Posts comerciales: imágenes y enlaces a landings pendientes

Tres posts preparados para captar clientes, todavía en `draft: true` (publicar es decisión de Carol):

| Post | Intención de búsqueda | Servicio al que empuja |
|---|---|---|
| `/blog/web-para-peluquerias-y-clinicas-que-necesitas-de-verdad/` | "página web para peluquería", "web para clínica", "qué debe tener la web de una clínica" | `/servicios/web-para-negocios/` |
| `/blog/web-a-medida-o-plantilla-como-decidir/` | "web a medida o plantilla", "desarrollo web a medida" | `/servicios/producto-a-medida/` y `/servicios/web-para-negocios/` |
| `/blog/mantenimiento-web-que-incluye-y-cuanto-deberias-pagar/` | "precio mantenimiento web", "cuánto cuesta mantener una web" | `/servicios/mantenimiento-soporte/` |

Para no canibalizar: los posts son informativos ("qué debe tener", "cómo decidir", "cuánto cuesta"); las landings de `/servicios/` son las que deben llevar la intención transaccional ("diseño web para peluquerías en X"). `cuanto-cuesta-una-web-para-tu-negocio` se queda con "precio de una web"; el de mantenimiento solo habla del coste mensual.

## Imágenes (las genera Antigravity)

Formato para las tres:

- WebP, **1200 × 630 px** (lo que declara `og:image` en `Layout.astro`), menos de 150 KB.
- Ruta: `public/img/<nombre>.webp`, nombre en minúsculas, sin tildes ni ñ.
- Estilo de las imágenes actuales del blog: foto realista, luz cálida, mesa de madera, móvil o portátil en primer plano.
- **Sin texto dentro de la imagen** (la IA lo deforma) y **sin la marca de agua de Gemini** (la estrella de la esquina inferior derecha que tienen algunas imágenes actuales).
- Al añadirla, descomentar la línea `image:` del frontmatter del post (ya tiene la ruta puesta).

| Post | Archivo | Qué debe mostrar |
|---|---|---|
| Peluquerías y clínicas | `public/img/web-peluqueria-clinica.webp` | Mano sosteniendo un móvil con una web de peluquería y un botón grande de "Pedir cita"; al fondo, desenfocado, el interior de una peluquería luminosa (sillón, espejo). |
| Web a medida o plantilla | `public/img/web-a-medida-o-plantilla.webp` | Mesa de trabajo vista desde arriba: a un lado, un portátil con una cuadrícula de plantillas web idénticas; al otro, bocetos a mano de una web (wireframes en papel) y un lápiz. |
| Mantenimiento web | `public/img/mantenimiento-web.webp` | Portátil con un panel de monitorización (gráficas de tiempo de actividad en verde, iconos de copia de seguridad y candado), taza de café al lado, ambiente tranquilo de oficina. |

Texto alternativo sugerido (cuando `BlogPost.astro` admita un `alt` propio; ahora usa el título):

- "Móvil con la web de una peluquería y el botón de pedir cita"
- "Comparación entre plantillas web y bocetos de una web a medida"
- "Panel de mantenimiento web con monitorización y copias de seguridad"

## Dónde enlazar las landings locales cuando existan

Antigravity está creando landings en `/servicios/`. Cuando estén publicadas, añadir estos enlaces (URL con barra final):

1. **Peluquerías y clínicas**
   - Sección "Si tienes una peluquería o un centro de estética", al final: "Si quieres verlo aplicado, mira cómo trabajo el [diseño web para peluquerías](/servicios/<landing-peluquerias>/)."
   - Sección "Si tienes una clínica o una consulta", al final: lo mismo con la landing de clínicas.
   - Si las landings son por ciudad, enlazarlas desde la frase "Alguien busca 'peluquería [tu barrio]'…" del primer apartado.
2. **Web a medida o plantilla**
   - Sección "Tres ejemplos de negocios reales": cada viñeta (peluquería, despacho, clínica) enlaza a su landing de nicho.
3. **Mantenimiento web**
   - Sección "Si tu web maneja datos de clientes": enlazar las landings de clínicas y despachos ("si tienes una clínica…").
   - Si hay landing local de mantenimiento, en la tabla de precios o justo debajo.

Y al revés: cada landing debería enlazar al post de su nicho como contenido de apoyo (por ejemplo, la de peluquerías → post de peluquerías y clínicas).

## Antes de publicar (checklist para Carol)

- Revisar los rangos de precio del mantenimiento (30-80 €, 80-150 €, desde 150 €): los dos últimos son nuevos.
- Cambiar `date` al día de publicación.
- Subir la imagen y descomentar `image:`.
- `draft: false`.
