import type { Area } from '../types'

export const areas: Area[] = [
  {
    id: 'seguridad', nombre: 'Seguridad', ubicacion: 'BASE / CIMENTACIÓN',
    analogia: 'Los cimientos que no ves, pero que evitan que un descuido derrumbe lo que construiste.',
    resumen: 'Es la forma de proteger los accesos, el dinero y la información de las personas que usan tu app. No es algo que se deja para después.',
    necesitas: ['Guarda las claves privadas fuera de tu código; una “variable de entorno” es una caja fuerte digital para ellas', 'Confirma que tu sitio usa HTTPS: es el candado que aparece junto a la dirección web', 'Haz una copia de respaldo de los datos importantes, aunque al inicio sea manual'],
    herramientas: [
      { nombre: 'Variables de entorno (archivo `.env`)', cuandoConviene: 'siempre que haya claves o contraseñas', limitante: 'ese archivo nunca se publica; añade `.env` a la lista de archivos ignorados' },
      { nombre: 'HTTPS automático', cuandoConviene: 'siempre; la mayoría de servicios de publicación lo activan', limitante: 'comprueba que el candado aparezca antes de compartir tu app' },
      { nombre: 'GitHub Secrets', cuandoConviene: 'usas GitHub para publicar o automatizar tareas y necesitas guardar claves sin mostrarlas', limitante: 'protege las claves dentro de GitHub, pero no sustituye las variables privadas de tu app publicada' },
    ],
    cuandoSi: 'desde el primer día, aunque tu app sea solo una prueba.',
    cuandoNo: 'No hay un “todavía no”. Empieza por las tres acciones básicas de esta sección.',
    cuidado: 'No pegues una clave de OpenAI, Stripe o cualquier proveedor dentro de tu código público. Guárdala en la configuración privada y reemplázala de inmediato si se expone.',
    dependeDe: [], costoTipo: 'gratis-con-limite', costoNota: 'Las prácticas base de seguridad no añaden un costo fijo al inicio.'
  },
  {
    id: 'dominio', nombre: 'Dominio y DNS', ubicacion: 'ENTRADA / DIRECCIÓN WEB',
    analogia: 'La dirección de tu startup: sin ella, las personas no saben cómo llegar.',
    resumen: 'El dominio es el nombre que escriben las personas, como miempresa.com. El DNS es la indicación que le dice a internet dónde encontrar tu app.',
    necesitas: ['Elige y compra el nombre de tu app, por ejemplo miempresa.com', 'Conecta ese nombre al lugar donde publicaste tu web; el proveedor te dará los datos para hacerlo', 'Comprueba que aparezca el candado de seguridad junto a la dirección'],
    herramientas: [
      { nombre: 'Registrador de dominios, como Namecheap', cuandoConviene: 'quieres comprar y administrar un dominio de forma sencilla', limitante: 'revisa el precio de renovación, no solo la oferta del primer año' },
      { nombre: 'GoDaddy', cuandoConviene: 'ya tienes ahí tu dominio o prefieres centralizarlo', limitante: 'compara el costo de renovación y los extras antes de pagar' },
      { nombre: 'Cloudflare', cuandoConviene: 'más adelante necesitas protección o administración avanzada', limitante: 'añade una capa de configuración; no es indispensable para empezar' },
    ],
    cuandoSi: 'cuando quieras compartir tu proyecto con una dirección propia y fácil de recordar.',
    cuandoNo: 'Puedes esperar mientras validas la idea. No retrases el lanzamiento por encontrar el nombre perfecto.',
    cuidado: 'Activa la renovación automática o un recordatorio. Si el dominio vence, tu dirección deja de funcionar. Revisa el precio final antes de comprar.',
    dependeDe: ['seguridad'], costoTipo: 'fijo', costoNota: '$150–350 MXN al año.'
  },
  {
    id: 'frontend', nombre: 'Frontend y hosting', ubicacion: 'PISO 1 / PARTE VISIBLE',
    analogia: 'Tu escaparate: las pantallas, botones y textos con los que interactúan las personas.',
    resumen: 'Aquí vive la parte visible de tu app. Publicarla (“hosting”) significa hacerla accesible con un enlace para que otras personas puedan verla.',
    necesitas: ['Elige dónde publicar tu app', 'Conecta el lugar donde guardas el código (por ejemplo, GitHub) para publicar cambios con menos trabajo manual', 'Pregunta a tu herramienta o desarrollador si tu app es solo una página o si necesita una parte privada funcionando'],
    herramientas: [
      { nombre: 'Vercel', cuandoConviene: 'tu herramienta creó una app con Next.js o te recomienda publicarla ahí', limitante: 'revisa los límites del plan gratuito si tu app ejecuta tareas privadas' },
      { nombre: 'Netlify', cuandoConviene: 'vas a publicar una página informativa o un sitio sencillo', limitante: 'puede requerir más ajustes para apps con tareas privadas complejas' },
      { nombre: 'GitHub Pages', cuandoConviene: 'solo necesitas una página pública, sin cuentas ni datos privados', limitante: 'no puede ejecutar la parte privada de una app' },
    ],
    cuandoSi: 'en cuanto tengas algo que quieras mostrar, aunque sea un prototipo incompleto.',
    cuandoNo: 'Si tu app solo explica tu idea, empieza con la opción más simple. No pagues por una parte privada que aún no necesitas.',
    cuidado: '“Gratis” tiene límites. Revisa qué pasa cuando recibes más visitas o tu app ejecuta tareas privadas.',
    dependeDe: ['dominio', 'seguridad'], costoTipo: 'gratis-con-limite', costoNota: 'Los planes iniciales tienen límites para tareas privadas y visitas.'
  },
  {
    id: 'backend', nombre: 'Backend y base de datos', ubicacion: 'PISO 2 / DATOS Y OPERACIÓN',
    analogia: 'Las tuberías detrás de la pared y el archivo donde tu negocio guarda lo que necesita recordar.',
    resumen: 'La necesitas si hay cuentas, pagos, citas, pedidos o información que debe conservarse. Aquí se guardan los datos y se ejecutan acciones privadas.',
    necesitas: ['Elige dónde correr las acciones privadas de tu app', 'Elige dónde guardar los datos que tu app debe recordar', 'Mantén los accesos, pagos y datos fuera de la parte visible de tu app'],
    herramientas: [
      { nombre: 'Supabase', cuandoConviene: 'quieres empezar con cuentas y datos en un mismo lugar', limitante: 'revisa los límites, pausas y precios actuales antes de usarlo en producción' },
      { nombre: 'Railway', cuandoConviene: 'tu app ya tiene una parte privada y buscas una forma simple de publicarla', limitante: 'el costo depende del uso; configura avisos y un límite de gasto' },
      { nombre: 'Render', cuandoConviene: 'necesitas una alternativa para publicar la parte privada', limitante: 'los planes y su comportamiento al no usarse cambian; confirma las condiciones vigentes' },
      { nombre: 'Firebase', cuandoConviene: 'tu equipo ya trabaja con herramientas de Google', limitante: 'define bien tus datos desde el inicio para evitar una migración difícil después' },
      { nombre: 'Docker', cuandoConviene: 'necesitas empaquetar tu app para que funcione igual en tu equipo y al publicarla', limitante: 'es útil cuando ya tienes una parte privada; añade conceptos nuevos que no necesitas para una página simple' },
    ],
    cuandoSi: 'cuando tu app guarde información, tenga cuentas, procese pagos o haga acciones privadas.',
    cuandoNo: 'Si tu app es solo informativa, espera. Añadirlo “por si acaso” cuesta tiempo y complica el proyecto.',
    cuidado: 'Antes de lanzar, identifica el límite que puede afectar tu app: almacenamiento, uso, pausas o costo. Activa avisos antes de que te sorprenda una factura.',
    dependeDe: ['frontend', 'seguridad'], costoTipo: 'por-uso', costoNota: 'El costo puede depender del uso real y del proveedor que elijas.'
  },
  {
    id: 'ia', nombre: 'IA / LLM', ubicacion: 'PISO 3 / ASISTENTE INTELIGENTE',
    analogia: 'Un cerebro que contratas para una tarea específica, como resumir, clasificar o proponer texto.',
    resumen: 'No es lo mismo usar IA para crear tu app que incluir IA para tus clientes. Esta pieza solo hace falta si tu producto debe entender, clasificar o generar contenido.',
    necesitas: ['Define una tarea concreta que la IA resolverá para tu cliente', 'Elige si usarás un servicio en internet o un modelo en tu propio equipo', 'Configura un presupuesto y avisos de gasto desde el primer día'],
    herramientas: [
      { nombre: 'Servicios de IA en internet: OpenAI, Anthropic o Google', cuandoConviene: 'necesitas probar una función de IA sin administrar servidores propios', limitante: 'el precio depende del uso; define un presupuesto y revisa la tarifa vigente' },
      { nombre: 'Modelos en tu propio equipo: Ollama o LM Studio', cuandoConviene: 'la privacidad o el control justifican usar tu propio equipo', limitante: 'necesitas equipo suficiente y más trabajo de configuración' },
    ],
    cuandoSi: 'cuando la IA resuelva una tarea valiosa y concreta para tu cliente.',
    cuandoNo: 'No la añadas por moda. Si la función no mejora una tarea clara, valida primero la idea sin IA.',
    cuidado: 'Pon un límite de gasto y de solicitudes desde el primer día. Una función repetida por error puede generar costo rápidamente.',
    dependeDe: ['backend', 'seguridad'], costoTipo: 'por-uso', costoNota: 'El costo depende de cuántas veces se use y del servicio elegido.'
  },
]

export const areasPorId = Object.fromEntries(areas.map((area) => [area.id, area])) as Record<Area['id'], Area>
