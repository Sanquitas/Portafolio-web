import React from 'react'
import { ArrowLeft, ExternalLink, Code, Layers, Info } from 'lucide-react'

export default function VistaProyecto({ proyecto, alRegresar, currentTheme }) {
  if (!proyecto) return null;

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in zoom-in duration-300 relative z-20">
      {/* Botón regresar */}
      <button 
        onClick={alRegresar}
        className="self-start flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Volver a inicio</span>
      </button>

      {/* Contenedor BENTO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)] w-full">
        
        {/* CAJA 1: IMAGEN PRINCIPAL (8 cols, 2 rows) */}
        {proyecto.imagenes && proyecto.imagenes.length > 0 && (
          <div className="lg:col-span-8 lg:row-span-2 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl overflow-hidden shadow-xl group relative flex items-center justify-center">
            <img src={proyecto.imagenes[0]} alt={`${proyecto.title} principal`} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        )}

        {/* CAJA 2: TÍTULO Y LINKS (4 cols, 1 row) */}
        <div className="lg:col-span-4 lg:row-span-1 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
            {proyecto.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${currentTheme.btnBg}`}>
              {proyecto.lenguaje}
            </span>
            {proyecto.link && proyecto.link !== '#' && (
              <a 
                href={proyecto.link} 
                target="_blank" 
                rel="noreferrer"
                className={`flex items-center space-x-1 text-sm font-medium ${currentTheme.primary} hover:underline`}
              >
                <span>Visitar proyecto</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* CAJA 3: TECNOLOGÍAS (4 cols, 1 row) */}
        <div className="lg:col-span-4 lg:row-span-1 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-center">
          <h3 className="flex items-center space-x-2 text-lg font-bold text-slate-800 dark:text-slate-200 mb-4">
            <Code className={`w-5 h-5 ${currentTheme.primary}`} />
            <span>Tecnologías</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {proyecto.tags.map((tag, i) => (
              <span key={i} className={`px-3 py-1.5 text-xs font-mono rounded-lg border ${currentTheme.badgeBg}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* CAJA 4: FUNCIÓN (4 cols, 1 row) */}
        <div className="lg:col-span-4 lg:row-span-1 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-center">
          <h3 className="flex items-center space-x-2 text-lg font-bold text-slate-800 dark:text-slate-200 mb-3">
            <Layers className={`w-5 h-5 ${currentTheme.primary}`} />
            <span>Función Principal</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
            {proyecto.funcion}
          </p>
        </div>

        {/* CAJA 5: DESCRIPCIÓN LARGA (8 cols, 1 row) */}
        <div className="lg:col-span-8 lg:row-span-1 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-center">
          <h3 className="flex items-center space-x-2 text-lg font-bold text-slate-800 dark:text-slate-200 mb-3">
            <Info className={`w-5 h-5 ${currentTheme.primary}`} />
            <span>Sobre el Proyecto</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
            {proyecto.descripcionLarga || proyecto.description}
          </p>
        </div>

        {/* CAJAS 6 y 7: IMÁGENES SECUNDARIAS (6 cols cada una) */}
        {proyecto.imagenes && proyecto.imagenes.length > 1 && (
          <div className="lg:col-span-6 lg:row-span-2 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl overflow-hidden shadow-xl group relative flex items-center justify-center min-h-[250px]">
            <img src={proyecto.imagenes[1]} alt={`${proyecto.title} secundaria 1`} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
        )}
        
        {proyecto.imagenes && proyecto.imagenes.length > 2 && (
          <div className="lg:col-span-6 lg:row-span-2 bg-white dark:bg-slate-900/40 border-2 border-black dark:border-black rounded-3xl overflow-hidden shadow-xl group relative flex items-center justify-center min-h-[250px]">
            <img src={proyecto.imagenes[2]} alt={`${proyecto.title} secundaria 2`} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
        )}

      </div>
    </div>
  )
}
