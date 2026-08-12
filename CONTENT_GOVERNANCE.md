# Gobierno de contenido — Startup HQ

## Objetivo

Mantener la aplicación clara para personas no técnicas y evitar que sus recomendaciones sobre proveedores, límites o costos envejezcan.

## Regla editorial

Todo contenido debe responder, en este orden:

1. **Para qué sirve** en palabras cotidianas.
2. **Cuándo lo necesitas** con un ejemplo real.
3. **Qué puedes hacer primero** sin requerir conocimiento técnico.
4. **Qué debes vigilar** y cómo prevenirlo.

Al introducir un término técnico, se explica primero en lenguaje cotidiano y el término aparece entre paréntesis: “dirección en internet (dominio)”. No se usa jerga sin definición contextual.

## Revisión trimestral

Al inicio de cada trimestre, revisar:

- Precios y límites que alimentan `src/routes/simulador/CostosPaso.tsx`.
- Condiciones de planes iniciales, pausas por inactividad y alertas de gasto de los proveedores mencionados en `src/data/areas.ts`.
- Que el mes mostrado en la interfaz de costos coincida con la revisión.

La revisión se hace contra las páginas oficiales de cada proveedor. Si no se puede confirmar un dato, reemplazarlo por una advertencia cualitativa; nunca presentar una condición cambiante como garantía.

## Prueba con audiencia

Antes de una sesión, pide a dos personas no técnicas que completen el diagnóstico y expliquen, con sus propias palabras, qué necesitan y cuál es su siguiente paso. Si no pueden hacerlo sin ayuda, simplifica el texto antes de añadir más contenido.
