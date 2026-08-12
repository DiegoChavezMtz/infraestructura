export type AreaId = 'seguridad' | 'dominio' | 'frontend' | 'backend' | 'ia'

export interface Herramienta {
  nombre: string
  cuandoConviene: string
  limitante: string
}

export interface Area {
  id: AreaId
  nombre: string
  ubicacion: string
  analogia: string
  resumen: string
  necesitas: string[]
  herramientas: Herramienta[]
  cuandoSi: string
  cuandoNo: string
  cuidado: string
  dependeDe: AreaId[]
  costoTipo: 'fijo' | 'gratis-con-limite' | 'por-uso'
  costoNota: string
}

export type TipoProyecto = 'landing-informativa' | 'web-app-con-cuentas' | 'app-con-ia' | 'app-movil'
export type EscalaUsuarios = 'menos-de-100' | '100-a-1000' | 'mas-de-1000'

export interface PerfilDiagnostico {
  tipoProyecto: TipoProyecto
  necesitaLoginODatos: boolean
  procesaPagos: boolean
  necesitaIA: boolean
  escalaUsuarios: EscalaUsuarios
  necesitaBackend: boolean
}

export interface Conexion {
  origen: AreaId
  destino: AreaId
}

export interface NodoServidor {
  areaId: AreaId
  etiqueta: string
  activo: boolean
  posicion: { x: number; y: number }
}

export interface ConexionConExplicacion extends Conexion {
  explicacion: string
}

export interface ResultadoValidacionConexiones {
  correctas: ConexionConExplicacion[]
  faltantes: ConexionConExplicacion[]
  sobrantes: ConexionConExplicacion[]
}
