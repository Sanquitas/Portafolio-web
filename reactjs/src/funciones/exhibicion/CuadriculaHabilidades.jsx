import React from 'react'
import { Code2, Cpu, Coffee } from 'lucide-react'
import { IconoGithub } from '../../componentes/Iconos'

export default function CuadriculaHabilidades({ borderHover, primary }) {
  const skills = [
    { name: 'Java', category: 'Lenguajes', level: 'Intermedio', description: 'Desarrollo orientado a objetos y lógica de programación.', icon: <Coffee className="w-5 h-5 text-red-400" /> },
    { name: 'React', category: 'Frontend', level: 'Principiante', description: 'Creación de interfaces y componentes interactivos.', icon: <Code2 className="w-5 h-5 text-cyan-400" /> },
    { name: 'Python', category: 'Lenguajes', level: 'Principiante', description: 'Scripts, lógica de programación y automatización básica.', icon: <Code2 className="w-5 h-5 text-yellow-300" /> },
    { name: 'Bases de Datos SQL', category: 'Backend', level: 'Intermedio', description: 'Consultas, manejo de datos y diseño de esquemas.', icon: <Cpu className="w-5 h-5 text-blue-400" /> },
    { name: 'Git & GitHub', category: 'Herramientas', level: 'Intermedio', description: 'Control de versiones y colaboración en proyectos.', icon: <IconoGithub className="w-5 h-5 text-slate-600 dark:text-slate-300" /> },
    { name: 'HTML & CSS', category: 'Frontend', level: 'Intermedio', description: 'Estructura semántica, diseño web y estilos.', icon: <Code2 className="w-5 h-5 text-orange-400" /> },
  ]

  return (
    <div className={`h-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 flex flex-col hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300 ${borderHover}`}>
      <div className="flex items-center space-x-3 mb-6">
        <Cpu className={`w-6 h-6 ${primary}`} />
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Habilidades</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 custom-scrollbar flex-grow">
      {skills.map((skill, index) => (
        <div 
          key={index}
          className={`bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4 hover:bg-slate-100 dark:hover:bg-slate-900/70 transition-all duration-300 ${borderHover} hover:-translate-y-1 flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left space-y-3 sm:space-y-0 sm:space-x-4`}
        >
          <div className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-950 flex items-center justify-center">
            {skill.icon}
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-base text-slate-700 dark:text-slate-200">{skill.name}</h3>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-1.5 mb-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{skill.category}</span>
              <span className="hidden sm:inline text-slate-400 dark:text-slate-600 text-[10px]">•</span>
              <span className={`text-[11px] font-bold font-mono ${primary}`}>{skill.level}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {skill.description}
            </p>
          </div>
        </div>
      ))}
      </div>
    </div>
  )
}
