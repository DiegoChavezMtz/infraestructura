# Startup HQ — Sesión de Infraestructura Tecnológica

**FOUNDATION.md** · v1.0 · 11.08.2026
Facilitador: Diego Chávez · Dekids

---

## 1. Visión y objetivo

Una app-experiencia para una sesión sobre infraestructura tecnológica, dirigida a
fundadores no técnicos, muy asistidos por IA, que necesitan un mapa mental de qué
piezas necesita su startup y cuándo — no un curso de arquitectura de software.

**Principio rector:** no necesitas todo. La app enseña a diagnosticar qué SÍ
necesitas según tu proyecto específico, no a memorizar un stack completo.

## 2. Audiencia

- Fundadores en etapa temprana, sin formación técnica.
- Construyen con herramientas de IA (Bolt, v0, Lovable, Replit, Cursor).
- Ansiedad principal identificada: *"¿me van a cobrar sin avisar?"*
- Sesión guiada en vivo por el facilitador, proyectada desde un solo dispositivo.

## 3. Arquitectura de información

```
LANDING
 │
 ├── "Conoce Infraestructura" → EL EDIFICIO
 │     Modo: exploración libre, sin presión de tiempo.
 │     Objetivo: entender cada pieza por separado, a fondo.
 │
 └── "Simulador" → LA SALA DE SERVIDORES
       Modo: guiado, secuencial, con resultado al final.
       Objetivo: demostrar que entiendes cómo se conectan las piezas.

       Paso 1 → Diagnóstico       (preguntas sobre tu proyecto)
       Paso 2 → Sala de Servidores (conectar cables entre nodos)
       Paso 3 → Costo estimado     (se arma solo con el Paso 1 + Paso 2)
```

**Por qué dos metáforas y no una:** el edificio comunica bien *jerarquía de
dependencia* (esto necesita que lo de abajo exista primero). El cuarto de
servidores comunica bien *interdependencia funcional* (esto le habla a
esto otro). Son dos verdades distintas sobre la misma infraestructura — forzarlas
en una sola metáfora debilita a las dos. El edificio es para **aprender**; la sala
de servidores es para **demostrar que aprendiste**.

## 4. Modelo de datos — fuente única de verdad

Un solo archivo de datos (`areas.json` o similar) alimenta las cuatro vistas.
Se define cada área una sola vez; el edificio, el diagnóstico, la sala de
servidores y la calculadora leen de ahí.

```
Area {
  id: string                     // "seguridad" | "dominio" | "frontend" | "backend" | "ia"
  nombre: string
  ubicacion: string              // "SÓTANO", "PLANTA BAJA", "PISO 1"... (para el edificio)
  analogia: string
  resumen: string
  necesitas: string[]
  herramientas: {
    nombre: string
    cuandoConviene: string
    limitante: string            // el trade-off real, no solo el nombre
  }[]
  cuandoSi: string
  cuandoNo: string                // el error común: agregarlo "porque hay que tenerlo"
  cuidado: string                 // el caso real / la trampa
  dependeDe: string[]             // ids de las áreas de las que depende (grafo de conexión)
  costoTipo: "fijo" | "gratis-con-limite" | "por-uso"
  costoNota: string
}
```

## 5. Vista 1 — Landing

Dos botones, sin jerarquía forzada entre ellos (ambos caminos son válidos según
en qué momento de la sesión estés). Copy sugerido:

- **"Conoce Infraestructura"** — *"Recorre el edificio, pieza por pieza."*
- **"Simulador"** — *"Arma tu stack y descubre cuánto te cuesta."*

## 6. Vista 2 — El Edificio ("Conoce Infraestructura")

Ya existe una primera versión construida (blueprint 3D, Three.js). Ajuste
pendiente: expandir el panel lateral de cada piso a **pestañas** en vez de
bloque único:

| Pestaña | Contenido |
|---|---|
| Resumen | Analogía + qué es, en una frase |
| Qué necesitas | Checklist accionable |
| Herramientas | Comparativa (2-4 opciones + su trade-off real) |
| Cuándo sí / no | El error común de agregarlo sin necesitarlo |
| Cuidado con... | El caso real / la trampa |

**Pisos, de abajo hacia arriba:** Seguridad (sótano) → Dominio y DNS (planta
baja) → Frontend (piso 1) → Backend + Base de Datos (piso 2) → IA / LLM
(penthouse).

**El medidor exterior de costos** deja de ser una ficha completa (eso ahora
vive en el Simulador Paso 3) y se convierte en un teaser/CTA corto: *"¿Quieres
saber cuánto te cuesta armar esto? Ve al Simulador."* — es el puente narrativo
entre las dos vistas.

Backend + Base de Datos, al ser el piso más denso, no rompe el patrón de
pestañas — su pestaña de Herramientas simplemente trae dos bloques (Backend /
Base de datos) en vez de romper la estructura para ese piso.

## 7. Vista 3 — El Simulador

### 7.1 Paso 1 — Diagnóstico

Preguntas cortas, de opción múltiple, que arman un **perfil**:

1. ¿Qué vas a construir? → landing informativa / web app con cuentas / app con
   IA / app móvil
2. ¿Tu app necesita que la gente inicie sesión o guarde info entre visitas?
3. ¿Vas a cobrar o procesar pagos (ahora o después)?
4. ¿Tu producto necesita "entender" o "generar" algo con IA?
5. ¿Cuántos usuarios esperas el primer mes? (alimenta la calculadora)

Salida: un objeto perfil (`necesitaBackend`, `necesitaIA`, `escalaUsuarios`,
etc.) que determina qué nodos aparecen en el Paso 2.

### 7.2 Paso 2 — Sala de Servidores

**Mecánica confirmada: arrastrar cable físico entre nodos.** Es la opción con
más show, y su riesgo principal (precisión de mouse en vivo, sobre proyector)
se mitiga con **snapping generoso**: el cable no necesita conectar pixel-perfecto
al puerto, se "engancha" solo en cuanto el cursor entra en un radio amplio
alrededor del nodo correcto. Se siente físico, pero es indulgente.

Solo aparecen los nodos que el diagnóstico marcó como necesarios — si no
necesitas backend, ese servidor no está en la sala. Refuerza el principio
rector: no necesitas todo.

**Grafo de conexiones correctas** (esto es contenido real, no solo mecánica de
juego — cada conexión enseña algo):

| Conexión | Por qué existe |
|---|---|
| Dominio ↔ Frontend | Sin esto, nadie llega a tu página |
| Frontend ↔ Backend+DB | Solo si tu app guarda datos o tiene login |
| Backend+DB ↔ IA | El backend llama al LLM — nunca el frontend directo |
| Seguridad ↔ todos los nodos activos | Protección transversal, no es "un piso más" |

**La trampa deliberada:** si alguien conecta Frontend directo con IA (saltándose
Backend), el validador lo marca como error y explica por qué — ese es el
momento de enseñar que las llaves de API nunca deben vivir en el navegador del
usuario. Es la mejor oportunidad de toda la sesión para que el punto de
seguridad se sienta ganado, no solo dicho.

Botón "Verificar conexiones" al final: verde = correcto, rojo = falta o sobra
una conexión, con una línea de explicación por cada error.

### 7.3 Paso 3 — Costo estimado

Se arma solo con lo que ya se conectó en el Paso 2 + la escala de usuarios del
Paso 1. No es una calculadora que se vuelve a llenar desde cero.

Muestra:
- Rango total estimado ("$X–$Y MXN/mes aprox.")
- Desglose por pieza conectada
- **Cuál free tier se rompe primero** según la escala de usuarios — este es el
  dato que resuelve la ansiedad #1 identificada para esta audiencia

## 8. Contenido completo por área

### Seguridad — Sótano / Cimentación

- **Analogía:** los cimientos que no ves, pero que sostienen que todo el
  edificio de arriba no se caiga.
- **Resumen:** no es un piso que visitas una vez. Es la condición que hace que
  los demás pisos no se derrumben cuando alguien empuja.
- **Qué necesitas:**
  - Nunca subir llaves de API directo a tu código en GitHub — usa variables de
    entorno
  - Confirmar que tu hosting activa HTTPS (casi siempre automático)
  - Tener un respaldo de tu base de datos, aunque sea manual al inicio
- **Herramientas:**
  - Variables de entorno (`.env`) — conviene siempre; limitante: hay que
    recordar nunca subir ese archivo al repo (`.gitignore`)
  - HTTPS automático (Vercel/Netlify/Railway lo activan solos) — conviene
    siempre; limitante: ninguna real, es prácticamente gratis
- **Cuándo sí:** desde el día uno, aunque tu app tenga tres usuarios.
- **Cuándo no:** nunca es "no todavía" — es la única área sin excepción.
- **Cuidado con:** subir una API key de OpenAI a un repositorio público.
  Alguien más la encuentra en minutos y gasta tu presupuesto entero.

### Dominio y DNS — Planta baja / Acceso

- **Analogía:** la dirección de tu startup. Sin esto, nadie te encuentra, sin
  importar qué tan buena sea la app.
- **Resumen:** el dominio es el nombre. El hosting es dónde vive tu contenido.
  El DNS es lo que conecta ambos.
- **Qué necesitas:**
  - Comprar el dominio
  - Apuntarlo a tu hosting (registros A / CNAME)
  - Activar el certificado SSL (el candadito) — casi siempre automático
- **Herramientas:**
  - Namecheap — conviene para la mayoría; limitante: ninguna relevante para
    esta etapa
  - GoDaddy — conviene si ya lo usas; limitante: renovaciones más caras que la
    competencia
  - Cloudflare — conviene si luego quieres protección extra; limitante: una
    capa más que configurar, no es necesaria al inicio
- **Cuándo sí:** en cuanto quieras que alguien fuera de tu equipo vea tu
  proyecto con una dirección real.
- **Cuándo no:** no lo compres antes de tener claro el nombre final del
  proyecto — perder tiempo en el nombre "perfecto" retrasa todo lo demás.
- **Cuidado con:** presupuesta $150–350 MXN al año. Es de los pocos costos
  fijos garantizados que sí vas a tener.

### Frontend / Hosting — Piso 1 / Fachada

- **Analogía:** lo que el usuario ve y toca. Tu escaparate hacia la calle.
- **Resumen:** si generaste tu app con Bolt, v0, Lovable o Replit, aquí es
  donde "vive" para que alguien fuera de tu equipo la vea.
- **Qué necesitas:**
  - Elegir dónde hostear
  - Conectar tu repositorio de GitHub para deploys automáticos
  - Distinguir si necesitas solo archivos estáticos o un servidor corriendo
- **Herramientas:**
  - Vercel — conviene para Next.js y la mayoría de generadores con IA;
    limitante: los free tiers tienen límites de funciones de servidor
  - Netlify — conviene para sitios estáticos simples; limitante: menos
    integrado si tu stack usa funciones de servidor pesadas
  - GitHub Pages — conviene solo para landing pura sin backend; limitante:
    cero lógica de servidor, cero backend
- **Cuándo sí:** apenas tengas algo visual que mostrar, aunque sea un
  prototipo incompleto.
- **Cuándo no:** no necesitas la opción más cara/compleja si tu app es solo
  informativa — GitHub Pages puede bastar.
- **Cuidado con:** confundir "gratis" con "gratis para siempre" — el costo
  llega cuando hay tráfico real o funciones de servidor pesadas.

### Backend + Base de Datos — Piso 2 / Oficinas y Archivo

- **Analogía:** las tuberías detrás de la pared, y el clóset donde guardas
  todo lo que tu app necesita recordar.
- **Resumen:** ¿tu app necesita login, guardar información entre sesiones, o
  procesar pagos? Esa lógica no vive en el navegador del usuario — vive aquí.
- **Herramientas — Backend:**
  - Railway — conviene por su simplicidad de deploy; limitante: cobra por uso,
    no por "plan fijo"
  - Render — conviene como alternativa a Railway; limitante: los free tiers se
    "duermen" tras inactividad, primer request lento
  - Supabase Functions — conviene si ya usas Supabase para DB; limitante:
    pensado para funciones puntuales, no un backend completo complejo
- **Herramientas — Base de datos:**
  - Supabase — conviene para empezar sin saber SQL a fondo; limitante: pausa
    proyectos inactivos tras cierto tiempo sin uso
  - Firebase — conviene si prefieres NoSQL y el ecosistema de Google;
    limitante: la estructura de datos es menos intuitiva para migrar después
- **Cuándo sí:** solo si tu app guarda datos, tiene cuentas de usuario o cobra
  algo.
- **Cuándo no:** si tu app es solo informativa, no necesitas nada de esto —
  es el error más común de esta audiencia, agregarlo "por si acaso".
- **Cuidado con:** confiar el free tier para producción sin revisar sus
  límites primero — Supabase pausa proyectos inactivos, Railway cobra por
  consumo real, no por "plan".

### IA / LLM — Piso 3 / Penthouse

- **Analogía:** el cerebro que contratas. Puede vivir en tu casa (local) o
  venir de una agencia externa (nube).
- **Resumen:** conectar un LLM es, en el fondo, mandar un texto y recibir un
  texto de vuelta. Tú decides qué tanto peso le das a esa respuesta dentro de
  tu producto.
- **Herramientas:**
  - OpenAI / Anthropic / Google (nube) — conviene para casi cualquier MVP;
    limitante: cada llamada cuesta desde el primer día, sin free tier real
  - Ollama / LM Studio (local) — conviene si te preocupa privacidad o costo a
    escala; limitante: necesitas hardware propio y es más lento
- **Cuándo sí:** solo si tu producto necesita "entender" o "generar" algo.
- **Cuándo no:** no lo agregues porque está de moda — si tu app no necesita
  procesar lenguaje o generar contenido, no hay nada que conectar aquí.
- **Cuidado con:** un bug en un loop sin límites de gasto puede vaciar tu
  presupuesto en minutos — configura alertas de gasto desde el primer día.

## 9. Decisiones registradas

| # | Decisión | Razón |
|---|---|---|
| 001 | Edificio y Sala de Servidores son vistas separadas, no una sola metáfora | El edificio enseña jerarquía; los servidores enseñan interdependencia. Forzarlas juntas debilita a ambas |
| 002 | Paneles del edificio usan pestañas, no vistas nuevas por piso | Mantiene al usuario "dentro" del edificio; menos estados de navegación que mantener |
| 003 | Conexión de cables es drag físico con snapping generoso, no click-click | Prioriza el show sobre la precisión perfecta; el snapping absorbe el riesgo de fallar en vivo |
| 004 | El costo estimado vive solo en el Simulador Paso 3, no duplicado en el edificio | Un solo lugar de verdad; el edificio solo hace de puente/CTA hacia el Simulador |
| 005 | IA se conecta a Backend, nunca directo a Frontend, en el grafo correcto | Es contenido real (seguridad de API keys), no solo regla de juego — refuerza el piso de Seguridad |

## 10. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Drag de cables falla en vivo con proyector | Snapping de radio amplio alrededor de cada puerto, no requiere precisión pixel-perfecta |
| Contenido de 5 áreas × 5 pestañas es mucho texto para escribir/revisar | Ya está redactado en este documento — pendiente solo tu revisión de tono |
| El grafo de conexiones puede confundir si no se explica antes | El Paso 1 (Diagnóstico) debe cerrar con una transición explícita: "ahora vas a conectar lo que dijiste que necesitas" |

## 11. Roadmap de construcción

- **Fase 0 — Fundamentos** ✅ (este documento)
- **Fase 1 — Landing page**
- **Fase 2 — Edificio**: ajustar la versión ya construida a pestañas por piso
- **Fase 3 — Simulador Paso 1**: Diagnóstico
- **Fase 4 — Simulador Paso 2**: Sala de Servidores (cables físicos) — la fase
  de más riesgo/tiempo, dejarla con margen
- **Fase 5 — Simulador Paso 3**: Costo estimado
- **Fase 6 — Integración**: landing conectando todo + ensayo en vivo antes de
  la sesión real

## 12. Pendiente de tu revisión

- Tono del contenido por área (¿está al nivel correcto para tu audiencia
  específica?)
- Si el Paso 1 del Diagnóstico debe incluir alguna pregunta más específica de
  tu programa/cohorte
- Confirmar si quieres empezar la construcción por Fase 1 (Landing) o saltar
  directo a Fase 2 (Edificio, ya tiene base construida)

---

## 13. Arquitectura de desarrollo

Esta sección existe para que **Claude Code y Codex** puedan trabajar en el
mismo repo, en paralelo, sin pisarse. Léela completa antes de escribir código,
sin importar cuál de los dos seas.

### 13.1 Stack tecnológico

| Capa | Elección | Por qué |
|---|---|---|
| Framework | Vite + React 18 + TypeScript | App 100% client-side, sin necesidad de SSR ni API routes — Vite arranca más rápido y con menos configuración que Next.js para este caso |
| Estilos | Tailwind CSS + variables CSS propias | Tailwind para layout/spacing; los colores del blueprint viven como tokens CSS, no como clases sueltas |
| 3D | `@react-three/fiber` + `@react-three/drei` | El prototipo (13.6) usa three.js puro por una limitación del entorno de artifacts; en el repo real sí tenemos r3f/drei disponibles — mucho más mantenible que manejar la escena a mano |
| Animación 2D/UI | Framer Motion | Ya lo usas en Forge y en el workshop de landing pages — consistencia con tu stack conocido |
| Estado global | Zustand | Perfil del diagnóstico, progreso del edificio, conexiones del simulador — se comparte entre vistas sin prop-drilling |
| Routing | React Router | `/` (landing), `/edificio`, `/simulador/diagnostico`, `/simulador/servidores`, `/simulador/costos` |
| Deploy | Vercel (estático) | No hay backend real — nada de Supabase/Railway aquí, es una herramienta de una sola sesión en vivo |
| Paquetes | pnpm | Ajusta si tu equipo usa otro gestor por convención |

**Nota:** si prefieres mantener Next.js por consistencia con Forge/Restart en
vez de Vite, es un cambio válido — aquí es una decisión de conveniencia para
un proyecto sin backend, no una regla dura. Dilo antes de que alguno de los
dos agentes arranque.

### 13.2 Estructura del repo

```
startup-hq/
├── src/
│   ├── data/
│   │   └── areas.ts              ← FUENTE ÚNICA DE VERDAD — contrato congelado (ver 13.3)
│   ├── types/
│   │   └── index.ts              ← Area, PerfilDiagnostico, Conexion, etc.
│   ├── store/
│   │   └── useSimuladorStore.ts  ← zustand: perfil, conexiones, progreso
│   ├── lib/
│   │   └── grafo.ts              ← validación de conexiones correctas (compartido)
│   ├── styles/
│   │   └── tokens.css            ← paleta blueprint: --bg, --line, --glow, --amber...
│   ├── components/ui/            ← Chip, PanelBase, Button, Tabs — compartidos
│   ├── routes/
│   │   ├── Landing.tsx
│   │   ├── edificio/
│   │   │   ├── Edificio.tsx
│   │   │   └── components/       ← Piso3D, PanelPisoTabs, HUD, NavLateral, CamaraControls
│   │   └── simulador/
│   │       ├── Simulador.tsx     ← contenedor de los 3 pasos
│   │       ├── DiagnosticoPaso.tsx
│   │       ├── ServidoresPaso.tsx   ← cables físicos + snapping
│   │       └── CostosPaso.tsx
│   └── main.tsx
├── public/
├── FOUNDATION.md                 ← este documento
├── SPRINTS.md                    ← siguiente doc: roadmap ejecutable, pendiente de crear
└── prototipo-referencia/
    └── startup-hq-tour.html      ← prototipo vanilla three.js, NO es código final (ver 13.6)
```

### 13.3 El contrato congelado — la regla que hace posible trabajar en paralelo

`data/areas.ts` y `types/index.ts` son el contrato entre ambos agentes. Se
construyen **una sola vez, al inicio, por un solo agente**, se congelan, y de
ahí en adelante ambos solo leen — nunca modifican su forma sin coordinarlo
explícitamente contigo.

| Responsable | Área | Archivos |
|---|---|---|
| Uno solo, primero | Contrato: datos, tipos, store, tokens | `data/`, `types/`, `store/`, `styles/`, `lib/grafo.ts` |
| Claude Code | El Edificio (vista 3D de aprendizaje) | `routes/edificio/**` |
| Codex | El Simulador (diagnóstico + servidores + costos) | `routes/simulador/**` |

`lib/grafo.ts` (la lógica de validación de conexiones, sección 7.2) también es
parte del contrato inicial — lo necesita el Simulador para validar, y podría
necesitarlo el Edificio si más adelante decides mostrar dependencias ahí
también.

### 13.4 Convenciones de código

- TypeScript estricto, nada de `any`
- Componentes funcionales + hooks, sin clases
- Un componente por archivo, nombre de archivo = nombre de componente
- Tailwind para layout/spacing; los colores del blueprint solo vía las
  variables de `tokens.css` — nunca hex directo dentro de un componente
- Commits pequeños; ningún commit debe tocar `edificio/` y `simulador/` a la
  vez, para minimizar conflictos de merge entre los dos agentes

### 13.5 Qué ya existe — el prototipo de referencia

`prototipo-referencia/startup-hq-tour.html` es un prototipo funcional en
three.js vanilla, construido durante la fase de validación de concepto (fuera
de este repo, en un entorno de artifacts sin acceso a `@react-three/fiber`).
Úsalo como referencia para:

- La matemática de layout de pisos (alturas y posiciones acumuladas — ver
  sección 6)
- La paleta blueprint exacta (ya trasladada a `styles/tokens.css`)
- El concepto de cámara orbital y el efecto de "solidificado" al visitar un
  piso (blueprint fantasma → sólido e iluminado)

**No se debe copiar tal cual.** Es un solo archivo HTML sin componentes, sin
tipos, sin store. Claude Code, al tomar el Edificio, debe leerlo como
referencia de diseño y comportamiento, y reconstruirlo con
`@react-three/fiber` siguiendo la estructura de 13.2 — no extenderlo
directamente.

### 13.6 Bloque de contexto — pegar al inicio de cualquier sesión de agente

> Este proyecto es una app-experiencia de un solo uso para una sesión
> educativa sobre infraestructura tecnológica, dirigida a fundadores no
> técnicos. Toda la arquitectura, el contenido de las 5 áreas y las
> decisiones de diseño ya tomadas están en `FOUNDATION.md`, en la raíz del
> repo — léelo completo antes de escribir código.
>
> `data/areas.ts` y `types/index.ts` son un contrato congelado: no los
> modifiques sin coordinarlo explícitamente con Diego, porque el otro agente
> (Claude Code o Codex, según cuál seas tú) depende de que no cambien de
> forma. Si necesitas un campo que no existe en el tipo `Area`, detente y
> pregunta antes de improvisar una extensión.
>
> Tu área de responsabilidad está definida en la sección 13.3 de
> `FOUNDATION.md`. No toques archivos fuera de esa área sin acuerdo explícito.

### 13.7 Orden sugerido de ejecución

1. Construir el contrato (`data/areas.ts`, `types/index.ts`, `store/`,
   `styles/tokens.css`) — sugiero hacerlo tú directamente con uno solo de los
   dos agentes, en una sesión corta y enfocada, antes de dividir el trabajo.
2. Revisión tuya del contrato. Se congela — sin cambios después salvo acuerdo
   explícito.
3. Claude Code toma el Edificio, Codex toma el Simulador. Trabajo en paralelo.
4. Integración en Landing + ensayo en vivo (Fase 6 del roadmap, sección 11).
