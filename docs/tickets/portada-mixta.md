# Ticket: portada mixta

## Qué se hizo

- Nueva portada en `src/pages/index.astro`, con secciones en línea y sin componentes nuevos. Reutiliza `ProyectosHome`, `FaqAccordion`, `StarsBackground` y `Footer`.
- FAQPage en JSON-LD, generado desde el mismo array `faqs` que pinta el acordeón, para que no se desincronicen.
- Borrados `QueHacemos`, `ComoTrabajo`, `IaSinMagia` y `TerminalHero` (solo los usaba la portada). Ya no queda ninguna isla de React en la portada.

## Cómo se decidió

1. Comparación con una referencia de producto: una promesa, pruebas reales, problema, antes y después, y preguntas frecuentes.
2. Primera maqueta centrada solo en agentes de IA: descartada, porque Carol no quiere centrarlo todo en la IA.
3. Segunda maqueta mixta con "Más clientes y menos tareas a mano": descartada por prometer resultados.
4. Versión final: "Webs a medida y automatización con IA", y la oficina virtual como prueba en lugar de un vídeo del agente de leads.

## Cómo comprobarlo

```bash
npm run build
npm run preview
```

Abrir `/` en 390, 768 y 1440 px y repasar los criterios de `docs/specs/portada-mixta.md`.

## Aprendido

- Si una cifra no sale de datos comprobables (el catálogo de `src/lib/proyectos.ts`), no se pone.
- Para un negocio sin clientes, una captura real de una herramienta propia es mejor prueba que una demo montada.
