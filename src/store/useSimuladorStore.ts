import { create } from 'zustand'
import type { AreaId, Conexion, PerfilDiagnostico } from '../types'

interface SimuladorState {
  perfil: PerfilDiagnostico | null
  conexiones: Conexion[]
  conexionesVerificadas: boolean
  pisosVisitados: AreaId[]
  tieneProgresoSinGuardar: boolean
  setPerfil: (perfil: PerfilDiagnostico) => void
  agregarConexion: (conexion: Conexion) => void
  eliminarConexion: (conexion: Conexion) => void
  marcarConexionesVerificadas: (verificadas: boolean) => void
  marcarPisoVisitado: (areaId: AreaId) => void
  reiniciarSimulador: () => void
}

const mismaConexion = (primera: Conexion, segunda: Conexion): boolean =>
  (primera.origen === segunda.origen && primera.destino === segunda.destino) ||
  (primera.origen === segunda.destino && primera.destino === segunda.origen)

export const useSimuladorStore = create<SimuladorState>((set) => ({
  perfil: null,
  conexiones: [],
  conexionesVerificadas: false,
  pisosVisitados: [],
  tieneProgresoSinGuardar: false,
  setPerfil: (perfil) => set({ perfil, conexiones: [], conexionesVerificadas: false, tieneProgresoSinGuardar: true }),
  agregarConexion: (conexion) => set((estado) => ({
    conexiones: estado.conexiones.some((actual) => mismaConexion(actual, conexion))
      ? estado.conexiones
      : [...estado.conexiones, conexion],
    conexionesVerificadas: false,
    tieneProgresoSinGuardar: true,
  })),
  eliminarConexion: (conexion) => set((estado) => ({ conexiones: estado.conexiones.filter((actual) => !mismaConexion(actual, conexion)), conexionesVerificadas: false, tieneProgresoSinGuardar: true })),
  marcarConexionesVerificadas: (verificadas) => set({ conexionesVerificadas: verificadas }),
  marcarPisoVisitado: (areaId) => set((estado) => ({
    pisosVisitados: estado.pisosVisitados.includes(areaId) ? estado.pisosVisitados : [...estado.pisosVisitados, areaId],
  })),
  reiniciarSimulador: () => set({ perfil: null, conexiones: [], conexionesVerificadas: false, pisosVisitados: [], tieneProgresoSinGuardar: false }),
}))
