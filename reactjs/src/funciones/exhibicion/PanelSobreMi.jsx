import React from 'react'
import { GraduationCap } from 'lucide-react'

export default function PanelSobreMi({ primary }) {
  return (
    <div className="h-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-4 md:p-5 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300 space-y-3 flex flex-col justify-center">
      <div className="flex items-center space-x-2">
        <GraduationCap className={`w-4 h-4 ${primary}`} />
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Mi Trayectoria</h3>
      </div>
      <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
        <p>
          Actualmente me encuentro cursando la carrera de Ingeniería en Software, a lo largo de mis estudios,
          he descubierto una fuerte pasión por la programación web, la programación de aplicaciones para escritorio
          el diseño de sistemas de software escalables.
        </p>
        <p>
          Me enfoco en crear interfaces intuitivas, rápidas y accesibles, con un profundo interés en la
          arquitectura del Frontend y Backend.
        </p>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800/80 pt-6 grid grid-cols-2 gap-4 text-sm font-mono text-slate-400">
        <div>
          <span className="text-slate-500">Ubicación:</span> Toluca, México
        </div>
        <div>
          <span className="text-slate-500">Carrera:</span> Ingeniería en Software
        </div>
        <div>
          <span className="text-slate-500">Especialidad:</span> Creación de aplicativos web y de escritorio.
        </div>
        <div>
          <span className="text-slate-500">Idiomas:</span> Español, Inglés
        </div>
      </div>
    </div>
  )
}
