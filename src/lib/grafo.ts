import type { AreaId, Conexion, ConexionConExplicacion, PerfilDiagnostico, ResultadoValidacionConexiones } from '../types'

const claveConexion = ({ origen, destino }: Conexion): string => [origen, destino].sort().join(':')

const conexion = (origen: AreaId, destino: AreaId, explicacion: string): ConexionConExplicacion => ({ origen, destino, explicacion })

export const conexionesCorrectas = (perfil: PerfilDiagnostico): ConexionConExplicacion[] => {
  const nodosActivos: AreaId[] = ['dominio', 'frontend']
  if (perfil.necesitaBackend) nodosActivos.push('backend')
  if (perfil.necesitaIA) nodosActivos.push('ia')

  const conexiones = [conexion('dominio', 'frontend', 'Sin esto, nadie llega a tu página.')]
  if (perfil.necesitaBackend) conexiones.push(conexion('frontend', 'backend', 'La parte visible necesita comunicarse con un lugar seguro para guardar datos, cuentas o pagos.'))
  if (perfil.necesitaIA) conexiones.push(conexion('backend', 'ia', 'La parte privada llama a la IA; así las claves y el presupuesto quedan protegidos.'))
  return conexiones.concat(nodosActivos.map((nodo) => conexion('seguridad', nodo, 'La protección básica cuida cada pieza que está activa.')))
}

export function validarConexiones(conexionesUsuario: Conexion[], perfil: PerfilDiagnostico): ResultadoValidacionConexiones {
  const esperadas = conexionesCorrectas(perfil)
  const esperadasPorClave = new Map(esperadas.map((item) => [claveConexion(item), item]))
  const usuarioPorClave = new Map(conexionesUsuario.map((item) => [claveConexion(item), item]))
  const correctas = [...usuarioPorClave.keys()].flatMap((clave) => {
    const esperada = esperadasPorClave.get(clave)
    return esperada ? [esperada] : []
  })
  const faltantes = esperadas.filter((item) => !usuarioPorClave.has(claveConexion(item)))
  const sobrantes = [...usuarioPorClave.entries()].flatMap(([clave, item]) => {
    if (esperadasPorClave.has(clave)) return []
    const esConexionInsegura = clave === claveConexion({ origen: 'frontend', destino: 'ia' })
    return [{ ...item, explicacion: esConexionInsegura ? 'No conectes la IA directo a la parte visible: las claves privadas nunca deben quedar en el navegador de quien usa tu app.' : 'Esta conexión no es necesaria para lo que indicaste que quieres construir.' }]
  })
  return { correctas, faltantes, sobrantes }
}
