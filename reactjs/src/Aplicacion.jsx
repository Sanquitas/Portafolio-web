import React, { useState, useEffect } from 'react'
import { temas } from './funciones/tema/configuracionTema'
import LucesFondo from './funciones/maquetacion/LucesFondo'
import Encabezado from './funciones/maquetacion/Encabezado'
import PiePagina from './funciones/maquetacion/PiePagina'
import Inicio from './funciones/presentacion/Inicio'
import PanelSobreMi from './funciones/exhibicion/PanelSobreMi'
import CuadriculaProyectos from './funciones/exhibicion/CuadriculaProyectos'
import CuadriculaHabilidades from './funciones/exhibicion/CuadriculaHabilidades'
import Certificaciones from './funciones/exhibicion/Certificaciones'
import FormularioContacto from './funciones/contacto/FormularioContacto'
import VistaProyecto from './funciones/exhibicion/VistaProyecto'

export default function Aplicacion() {
  const currentTheme = temas['emerald']
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null)

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const toggleTheme = () => setIsDarkMode(!isDarkMode)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#030712] dark:text-slate-100 font-sans selection:bg-emerald-500/30 relative transition-colors duration-500 flex flex-col">
      <LucesFondo circleColor={currentTheme.circleColor} />
      <Encabezado bgGradient={currentTheme.bgGradient} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <main className="flex-grow max-w-[1400px] mx-auto px-4 sm:px-6 pt-10 pb-20 relative z-10 w-full">
        {proyectoSeleccionado ? (
          <VistaProyecto 
            proyecto={proyectoSeleccionado} 
            alRegresar={() => setProyectoSeleccionado(null)} 
            currentTheme={
              proyectoSeleccionado.title === 'Librería Venecia' ? temas['rose'] : 
              proyectoSeleccionado.title === 'Psyke Dispair' ? temas['negro'] : 
              currentTheme
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
            
            {/* HERO SECTION - Span full width on mobile, 8 cols on large */}
            <div className="lg:col-span-8 lg:row-span-2">
              <Inicio currentTheme={currentTheme} />
            </div>

            {/* ABOUT ME - Span 4 cols */}
            <div className="lg:col-span-4 lg:row-span-2 flex flex-col">
              <PanelSobreMi primary={currentTheme.primary} />
            </div>

            {/* SKILLS - Span 12 cols */}
            <div className="lg:col-span-12 lg:row-span-2 flex flex-col">
              <CuadriculaHabilidades borderHover={currentTheme.borderHover} primary={currentTheme.primary} />
            </div>

            {/* PROJECTS - Span 7 cols */}
            <div className="lg:col-span-7 lg:row-span-2 flex flex-col">
              <CuadriculaProyectos 
                borderHover={currentTheme.borderHover} 
                primary={currentTheme.primary} 
                alSeleccionarProyecto={setProyectoSeleccionado}
              />
            </div>

            {/* CERTIFICATIONS - Span 5 cols */}
            <div className="lg:col-span-5 lg:row-span-2 flex flex-col">
              <Certificaciones borderHover={currentTheme.borderHover} primary={currentTheme.primary} />
            </div>

            {/* CONTACT FORM - Span 12 cols */}
            <div className="lg:col-span-12 lg:row-span-2 flex flex-col md:px-24 xl:px-48">
              <FormularioContacto btnBg={currentTheme.btnBg} />
            </div>

          </div>
        )}
      </main>

      <PiePagina />
    </div>
  )
}
