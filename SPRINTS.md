# Startup HQ — SPRINTS.md

Roadmap ejecutable. Complementa a `FOUNDATION.md` — no repite contenido, lo
referencia. Antes de tomar cualquier sprint, lee `FOUNDATION.md` completo.

## Cómo usar este documento

- Cada tarea es un checkbox. Un sprint no se da por cerrado hasta que su
  **Definición de Hecho** se cumple completa.
- Los **Gates de fase** son puntos de alto explícitos: nadie continúa al
  siguiente sprint sin que Diego revise y apruebe primero. No son
  formalidad — son donde se congela el contrato o se valida contenido antes
  de construir más encima.
- `[Claude Code]` / `[Codex]` marca a qué agente le corresponde el sprint,
  según la división de la sección 13.3 de `FOUNDATION.md`. Los sprints sin
  etiqueta son secuenciales, de un solo agente a la vez.

---

## Sprint 0 — Contrato y cimientos

**Responsable:** un solo agente, sesión enfocada. No es momento de paralelizar.
**Bloquea a:** todo lo demás.

- [x] Scaffold del proyecto: Vite + React + TypeScript + Tailwind, estructura
      de carpetas según `FOUNDATION.md` §13.2
- [x] `types/index.ts` — tipos `Area`, `PerfilDiagnostico`, `Conexion`,
      `NodoServidor`, según el esquema de `FOUNDATION.md` §4
- [x] `data/areas.ts` — las 5 áreas completas (Seguridad, Dominio, Frontend,
      Backend+DB, IA), contenido ya redactado en `FOUNDATION.md` §8. Copiar
      tal cual, no resumir ni parafrasear al portarlo
- [x] `styles/tokens.css` — paleta blueprint exacta, tomada de
      `prototipo-referencia/startup-hq-tour.html` (`--bg`, `--bg-deep`,
      `--line`, `--white`, `--amber`, `--glow`)
- [x] `lib/grafo.ts` — el grafo de conexiones correctas (`FOUNDATION.md`
      §7.2) + función `validarConexiones(conexionesUsuario, perfil)` que
      regresa correctas/faltantes/sobrantes con su explicación
- [x] `store/useSimuladorStore.ts` — esqueleto zustand: `perfil`,
      `conexiones`, `pisosVisitados`, con sus acciones básicas (sin lógica de
      negocio todavía, solo el shape del estado)
- [x] Routing skeleton (`react-router`): `/`, `/edificio`,
      `/simulador/diagnostico`, `/simulador/servidores`,
      `/simulador/costos` — rutas registradas, componentes placeholder
- [x] `Landing.tsx` — los dos botones reales, copy de `FOUNDATION.md` §5,
      navegando a `/edificio` y `/simulador/diagnostico`

**Definición de Hecho:** el proyecto compila sin errores de TypeScript, las
rutas navegan entre placeholders vacíos, y `areas.ts` + `types/index.ts` no
van a necesitar cambiarse de forma para lo que sigue.

- [x] Definición de Hecho verificada: el build de producción pasó sin errores.

**🔴 GATE — Congelar el contrato.** Diego revisa `data/areas.ts` y
`types/index.ts`. A partir de aquí, ningún agente los modifica sin acuerdo
explícito. Solo después de este gate se dividen Sprint 1A y 1B en paralelo.

---

## Sprint 1A — El Edificio `[Claude Code]`

**Depende de:** Sprint 0 congelado.
**Referencia de diseño:** `prototipo-referencia/startup-hq-tour.html` — leer
como comportamiento/matemática, no copiar código (`FOUNDATION.md` §13.6).

- [x] Escena base con `@react-three/fiber`: Canvas, luces (ambient +
      directional + fill), fog, grid de piso
- [x] Portar la matemática de layout del prototipo: alturas y posiciones
      acumuladas de los 5 pisos + slabs entre pisos
- [x] Componente `Piso3D`: mesh + edges, leyendo color/dimensiones desde
      `data/areas.ts` — nada de valores hardcodeados en el componente
      (dimensiones/color visuales viven en `pisosConfig.ts`, dentro de
      `routes/edificio/`, ya que `Area` del contrato congelado no incluye
      geometría 3D — solo contenido)
- [x] Estado visual del piso: blueprint fantasma (sin visitar) → sólido +
      iluminado (visitado), con la transición animada del prototipo
- [x] Animación de aparición escalonada al cargar (piso por piso, de abajo
      hacia arriba)
- [x] Controles de cámara orbital — se usó `OrbitControls` de
      `@react-three/drei` en vez de la implementación manual del prototipo,
      con un rig propio (`CamaraRig`) que anima el foco al seleccionar un
      piso y libera el control de zoom/orbit al usuario en cuanto termina
      la transición
- [x] `PanelPisoTabs`: las 5 pestañas (Resumen / Qué necesitas / Herramientas
      / Cuándo sí-no / Cuidado con...) leyendo contenido de `data/areas.ts`
      — ver estructura en `FOUNDATION.md` §6
- [x] `NavLateral`: lista de los 5 pisos como respaldo confiable al click en
      la geometría 3D (crítico para uso en vivo/proyectado)
- [x] `HUD`: título, contador de progreso ("X/5 pisos explorados"),
      title-block estilo plano arquitectónico
- [x] Medidor de costos exterior como **CTA hacia el Simulador**, no como
      panel completo (decisión 004 de `FOUNDATION.md` §9) — texto corto +
      botón que navega a `/simulador/diagnostico` (implementado con `Html`
      de drei, anclado junto al piso de Frontend)
- [x] Verificar la experiencia en pantalla completa / proyector (texto
      legible a distancia, contraste suficiente) — tipografías Space
      Grotesk / IBM Plex Mono del prototipo portadas a `index.css`

**Definición de Hecho:** los 5 pisos son clickeables desde la geometría 3D y
desde el nav lateral, cada uno abre su panel con las 5 pestañas pobladas
desde `areas.ts`, y el contador de progreso refleja lo explorado.

- [x] Definición de Hecho verificada en navegador: build de producción sin
      errores de TypeScript, los 5 pisos abren su panel desde click directo
      en la geometría 3D y desde el nav lateral, el contador de progreso
      avanza correctamente (0/5 → 1/5 → 2/5 → 3/5...), y el CTA de costos
      navega a `/simulador/diagnostico`.

---

## Sprint 1B — El Simulador `[Codex]`

**Depende de:** Sprint 0 congelado. Corre en paralelo a Sprint 1A.

### 1B.1 — Diagnóstico

- [x] Componente de preguntas (las 5 de `FOUNDATION.md` §7.1), una a la vez
      o todas visibles — decisión de UI abierta, usar buen juicio
- [x] Lógica que arma el objeto `PerfilDiagnostico` y lo guarda en
      `useSimuladorStore`
- [x] Transición explícita al cerrar el paso: mensaje tipo "ahora vas a
      conectar lo que dijiste que necesitas" (mitigación de riesgo,
      `FOUNDATION.md` §10)

### 1B.2 — Sala de Servidores

- [x] Renderizar solo los nodos que el `perfil` marcó como necesarios
      (Seguridad y Dominio siempre aparecen; Backend+DB, IA son condicionales)
- [x] Mecánica de cable físico: drag desde un puerto de nodo, con
      **snapping de radio amplio** alrededor del puerto correcto — no
      requiere precisión pixel-perfecta (mitigación de riesgo,
      `FOUNDATION.md` §10)
- [x] Botón "Verificar conexiones" → usa `lib/grafo.ts` para comparar contra
      el grafo correcto
- [x] Feedback visual: verde = correcto, rojo = falta o sobra, con una línea
      de explicación por cada error
- [x] Caso especial con manejo explícito: conexión directa Frontend↔IA debe
      marcarse como error con la explicación de seguridad de
      `FOUNDATION.md` §7.2 — este es el momento pedagógico más importante
      del simulador, no un detalle menor

### 1B.3 — Costo estimado

- [x] Cálculo derivado de `perfil` + `conexiones` ya guardadas en el store —
      no es un formulario nuevo, se arma solo
- [x] Desglose por pieza conectada + rango total ("$X–$Y MXN/mes aprox.")
- [x] Indicador de cuál free tier se rompe primero, según la escala de
      usuarios de la pregunta 5 del diagnóstico

**Definición de Hecho (los tres sub-sprints):** un usuario puede completar
Diagnóstico → Servidores → Costos de corrido, sin recargar datos que ya dio,
y el resultado final refleja fielmente sus respuestas y conexiones.

- [x] Definición de Hecho verificada: el flujo conserva el perfil y las conexiones entre sus tres pasos, y el build de producción pasó sin errores.

---

## Sprint 2 — Integración y ensayo

**Depende de:** Sprint 1A y 1B ambos completos.
**Responsable:** conjunto — este sprint sí requiere que ambos agentes
coordinen, o que Diego lo cierre directamente.

- [x] Landing conectado a las rutas reales (ya no placeholders)
- [x] Puente narrativo Edificio → Simulador funcionando de extremo a extremo
- [ ] Revisión de contenido y tono completa con Diego (pendiente ya señalado
      en `FOUNDATION.md` §12)
- [ ] Prueba en el dispositivo real de proyección — específicamente la
      mecánica de cables (mayor riesgo identificado, `FOUNDATION.md` §10)
- [x] Ensayo local completo de principio a fin: landing → diagnóstico → sala de
      servidores → costo estimado; perfil, conexiones y desglose preservados.
- [ ] Ajustes finales de contenido/UX según el ensayo

**🔴 GATE — Listo para sesión en vivo.** Diego da el visto bueno final.

---

## Notas para ambos agentes

- Si durante cualquier sprint necesitas algo que no está en `FOUNDATION.md`
  ni en este documento (un campo de dato, una decisión de UX no cubierta),
  **detente y pregúntale a Diego** — no lo resuelvas improvisando, sobre todo
  si toca algo del contrato congelado.
- Sprint 1A y 1B no deben tocar los archivos del otro. Si algo en
  `routes/edificio/` necesita cambiar algo en `routes/simulador/` (o
  viceversa), probablemente significa que ese código en realidad pertenece
  al contrato (`data/`, `types/`, `store/`, `lib/`) y no a la vista — súbelo
  ahí en vez de acoplar las dos vistas entre sí.
