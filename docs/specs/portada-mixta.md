# Spec: portada mixta (webs a medida y automatización con IA)

## Contexto

Tras el rediseño de la PR 92, la portada seguía hablando como un porfolio ("Mira lo que construyo. Pídeme el tuyo") y no decía con claridad qué ofrece Stibios. Se compararon referencias de producto (una promesa clara y pruebas reales) y Carol decidió, el 17 de diciembre de 2026:

- Poner el negocio en el centro, sin centrar la web solo en la IA.
- Dos pilares con el mismo peso: webs a medida y automatización con IA.
- No prometer resultados ("más clientes", "traen contactos").
- Usar como prueba de la IA la oficina virtual de Stibios Agents, no un vídeo del agente de leads.

## Alcance

- Reescribir `src/pages/index.astro` con estas secciones, en este orden: hero, "Dos cosas que hago", "Un lunes cualquiera", "Antes y después", proyectos (`ProyectosHome`), "Tus agentes, a la vista", "De la idea a algo que funciona", preguntas frecuentes y llamada a la acción final.
- Añadir FAQPage en JSON-LD con las mismas preguntas que se ven en la página.
- Borrar los componentes que dejan de usarse: `QueHacemos`, `ComoTrabajo`, `IaSinMagia` y `TerminalHero`. La serie "IA sin magia" sigue en `/agentes-ia/`.

## Fuera de alcance

- Las páginas de `/servicios/` y `/agentes-ia/`, aunque alguna conserva frases como "pensadas para captar clientes".
- El aviso legal, la página de datos y subprocesadores y el botón de WhatsApp (son otros pasos del plan).
- Cambios de tokens en `DESIGN.md`.

## Criterios de aceptación

1. **Dado** que entro en `/`, **cuando** carga, **entonces** el h1 dice "Webs a medida y automatización con IA. De principio a fin, con la misma persona." y no aparecen las palabras "más clientes", "traen clientes" ni "contactos" como promesa.
2. **Dado** el hero, **cuando** lo leo, **entonces** las cifras son el número de proyectos publicados y el de webs "hecho para", calculados desde `src/lib/proyectos.ts`, más "1 persona de principio a fin". No hay ninguna cifra escrita a mano entre corchetes.
3. **Dado** "Dos cosas que hago", **cuando** pulso cada tarjeta, **entonces** "Webs a medida" lleva a `/servicios/web-para-negocios/` y "Automatización con IA" lleva a `/agentes-ia/`.
4. **Dado** "Tus agentes, a la vista", **cuando** carga, **entonces** muestra la captura real de la oficina 3D (`src/assets/proyectos/stibios-agents.jpg`) con un `alt` descriptivo, y el texto deja claro que es la oficina que usa Carol.
5. **Dado** el código fuente de `/`, **cuando** lo inspecciono, **entonces** hay un bloque FAQPage cuyas preguntas coinciden con las del acordeón.
6. **Dado** `npm run build`, **cuando** termina, **entonces** no hay errores y no queda ninguna referencia a los componentes borrados.
7. **Dado** un móvil (390 px), una tablet (768 px) y un escritorio (1440 px), **cuando** cargo `/`, **entonces** no hay desbordamiento horizontal y los botones miden al menos 44 px de alto.
