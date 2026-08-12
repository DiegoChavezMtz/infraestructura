import { motion, useMotionValue, useSpring } from 'framer-motion'
import { type MouseEvent, useEffect } from 'react'
import { Link } from 'react-router-dom'

export function Landing() {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const imageX = useSpring(pointerX, { stiffness: 45, damping: 24 })
  const imageY = useSpring(pointerY, { stiffness: 45, damping: 24 })

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      pointerX.set(0)
      pointerY.set(0)
    }, 1)
    return () => window.clearTimeout(timeout)
  }, [pointerX, pointerY])

  function followPointer(event: MouseEvent<HTMLElement>) {
    const { clientX, clientY, currentTarget } = event
    const bounds = currentTarget.getBoundingClientRect()
    pointerX.set(((clientX - bounds.left) / bounds.width - 0.5) * -18)
    pointerY.set(((clientY - bounds.top) / bounds.height - 0.5) * -12)
  }

  return (
    <main className="hq-landing" onMouseMove={followPointer} onMouseLeave={() => { pointerX.set(0); pointerY.set(0) }}>
      <motion.div className="hq-landing__image" style={{ x: imageX, y: imageY }} aria-hidden="true" />
      <div className="hq-landing__scanlines" aria-hidden="true" />
      <div className="hq-landing__halo" aria-hidden="true" />

      <header className="hq-landing__nav">
        <Link className="hq-wordmark" to="/" aria-label="Startup HQ, inicio">STARTUP <span>HQ</span></Link>
        <div className="hq-status"><i /> SISTEMA DE ORIENTACIÓN · EN LÍNEA</div>
        <span className="hq-edition">DEKIDS / 01</span>
      </header>

      <section className="hq-landing__intro">
        <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
          INFRAESTRUCTURA<br /><em>EN UNA</em><br />STARTUP
        </motion.h1>
        <motion.p className="hq-lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>Necesita las piezas correctas, en el momento correcto. Vamos a encontrar las tuyas.</motion.p>
      </section>

      <section className="hq-landing__routes" aria-label="Elige tu recorrido">
        <motion.div className="hq-route-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}><span>01—02</span> ELIGE UNA RUTA</motion.div>
        <motion.div className="hq-route-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.13, delayChildren: 0.95 } } }}>
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}>
            <Link className="hq-route hq-route--learn" to="/edificio">
              <span className="hq-route__index">01 / EXPLORAR</span>
              <strong>Conoce<br />infraestructura</strong>
              <span className="hq-route__copy">Recorre el edificio.<br />Entiende cada pieza.</span>
              <span className="hq-route__arrow" aria-hidden="true">↗</span>
            </Link>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}>
            <Link className="hq-route hq-route--simulate" to="/simulador/diagnostico">
              <span className="hq-route__index">02 / DESCUBRIR</span>
              <strong>Arma<br />tu stack</strong>
              <span className="hq-route__copy">Responde 5 preguntas.<br />Conecta lo que sí necesitas.</span>
              <span className="hq-route__arrow" aria-hidden="true">↗</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <footer className="hq-landing__footer"><span>NO ES UN CURSO. ES TU MAPA.</span><span>SCROLL NO REQUERIDO · ELIGE TU PUERTA</span></footer>
    </main>
  )
}
