import React from 'react'
import { ChevronRight } from 'lucide-react'
import { IconoGithub, IconoLinkedin } from '../../componentes/Iconos'
import PanelCodigo from './PanelCodigo'

export default function Inicio({ currentTheme }) {
  return (
    <div className={`h-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 lg:p-8 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300 flex flex-col md:flex-row md:items-center md:justify-between gap-6 ${currentTheme.borderHover}`}>
      <div className="md:flex-1 space-y-6 flex flex-col justify-center">
        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-500 backdrop-blur-md bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-none">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-emerald-400"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-slate-600 dark:text-slate-300 font-mono">Disponible para nuevos proyectos</span>
        </div>

        {/* Big Headline */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
            Hola, soy <br />
            <span className={`bg-gradient-to-r ${currentTheme.textGrad} bg-clip-text text-transparent transition-all duration-700`}>
              Mario Sebastián Salazar Del Villar
            </span>
          </h1>
          <p className="text-lg sm:text-xl font-semibold text-slate-600 dark:text-slate-300">
            Estudiante actual de ingeniería en software
          </p>
        </div>

        {/* Description */}
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto md:mx-0 text-sm sm:text-base leading-relaxed">
          Apasionado por la tecnología, el desarrollo de aplicaciones web interactivas, aplicaciones para escritorio, mejorando continuamente para
          usar nuevas y mejores tecnologías.
        </p>

        {/* Social Icons & CTAs */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
          <a
            href="#contacto"
            className={`px-5 py-2.5 text-sm rounded-xl font-medium text-white shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer ${currentTheme.btnBg}`}
          >
            <span>Hablemos</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <div className="flex items-center space-x-3">
            <a
              href="https://github.com/Sanquitas"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-white hover:border-emerald-500 dark:hover:border-slate-700 transition-all hover:scale-105"
              title="GitHub"
            >
              <IconoGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/mario-sebastián-salazar-del-villar-0462763b0"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-white hover:border-emerald-500 dark:hover:border-slate-700 transition-all hover:scale-105"
              title="LinkedIn"
            >
              <IconoLinkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 md:mt-0 md:flex-1 max-w-md mx-auto md:max-w-none transform scale-90 md:scale-95 lg:scale-100 origin-center">
        <PanelCodigo textGrad={currentTheme.textGrad} />
      </div>
    </div>
  )
}
