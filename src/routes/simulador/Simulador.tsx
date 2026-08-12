import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useSimuladorStore } from '../../store/useSimuladorStore'

export function Simulador() {
  const tieneProgresoSinGuardar = useSimuladorStore((estado) => estado.tieneProgresoSinGuardar)

  useEffect(() => {
    function advertirSalida(evento: BeforeUnloadEvent) {
      if (!tieneProgresoSinGuardar) return
      evento.preventDefault()
      evento.returnValue = ''
    }
    window.addEventListener('beforeunload', advertirSalida)
    return () => window.removeEventListener('beforeunload', advertirSalida)
  }, [tieneProgresoSinGuardar])

  return <Outlet />
}
