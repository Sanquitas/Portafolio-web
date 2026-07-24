import React from 'react'
import { Briefcase, ExternalLink } from 'lucide-react'

export default function CuadriculaProyectos({ borderHover, primary, alSeleccionarProyecto }) {
  const projects = [
    {
      title: 'Librería Venecia',
      description: 'Aplicativo de escritorio para el funcionamiento y manejo de una librería enfocado totalmente en los trabajadores.',
      tags: ['JavaFX', 'MySQL Server', 'CSS'],
      link: 'https://github.com/HellenMontes/PruebaFX',
      lenguaje: 'Java',
      funcion: 'Digitalizar e integrar la administración completa de la Librería Venecia en una sola plataforma, gestionando inventario, ventas y pedidos.',
      descripcionLarga: 'El proyecto corresponde al desarrollo de un sistema de gestión integral de punto de venta e inventario para la Librería Venecia. La iniciativa surge a partir de la necesidad de solucionar las deficiencias del modelo operativo actual del negocio, apoyado en procesos manuales. El sistema permite realizar el ciclo completo de gestión de libros en el inventario mediante consultas, altas, modificaciones y bajas. Asimismo, incluye un módulo de ventas dinámico, emisión de tickets físicos, seguimiento de pedidos y reportes financieros.',
      imagenes: [`${import.meta.env.BASE_URL}ImagenProyectos/Venecia inventario.png`, `${import.meta.env.BASE_URL}ImagenProyectos/Venecia registro.png`, `${import.meta.env.BASE_URL}ImagenProyectos/Venecia venta.png`]
    },
    {
      title: 'Psyke Dispair',
      description: 'Es un videojuego de suspenso, relata la vida de Jared el cual debe de realizar diversas acciones o en este caso minijuegos para poder tener una mejor vida.',
      tags: ['C#', 'Unity Engine', 'Blender'],
      link: 'https://drive.google.com/drive/folders/1P9n_FLfxVAoBcQtTEMdj1QhTVBtUi2TB?usp=sharing',
      lenguaje: 'C#',
      funcion: 'Pasar todos los niveles de los minijuegos para poder tener un mejor final.',
      descripcionLarga: 'Psyke Dispair es un videojuego de novela visual y simulación de vida en tercera persona para PC, desarrollado dentro de la Licenciatura en Ingeniería de Software de la Universidad Autónoma del Estado de México. La historia acompaña a Jared, un joven universitario con un trabajo de medio tiempo que intenta mantenerse a flote en su rutina diaria. La trama no presenta eventos trágicos ni villanos tradicionales, sino que explora la abrumadora presión cotidiana producida por el tiempo limitado y las expectativas de las personas a su alrededor, como la exigente Dra. Cruz en la universidad o sus amigos Andrés y Diego en el parque. Mediante un ciclo de decisiones diarias que comienza en su departamento, el jugador elige qué lugar visitar, lo que provoca que las relaciones o las oportunidades académicas se fortalezcan o se enfríen de manera acumulativa hasta desembocar en distintos finales alternativos.',
      imagenes: [`${import.meta.env.BASE_URL}ImagenProyectos/Pskye muebles.png`, `${import.meta.env.BASE_URL}ImagenProyectos/Pskye Editor.png`, `${import.meta.env.BASE_URL}ImagenProyectos/Psyke Poweups.png`]
    }
  ]

  return (
    <div className={`h-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-5 md:p-6 flex flex-col hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300 ${borderHover}`}>
      <div className="flex items-center space-x-2 mb-4">
        <Briefcase className={`w-5 h-5 ${primary}`} />
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Proyectos</h3>
      </div>
      <div className="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar flex-grow">
      {projects.map((project, index) => (
        <div 
          key={index}
          onClick={() => alSeleccionarProyecto && alSeleccionarProyecto(project)}
          className={`bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4 hover:bg-slate-100 dark:hover:bg-slate-900/70 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 cursor-pointer`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className={`p-1.5 rounded-lg bg-slate-200 dark:bg-slate-950 scale-90 ${primary}`}>
                <Briefcase className="w-5 h-5" />
              </div>
              <a 
                href={project.link} 
                onClick={(e) => { 
                  if(project.link === '#') e.preventDefault(); 
                  e.stopPropagation(); 
                }}
                className="text-slate-400 dark:text-slate-500 hover:text-emerald-600 dark:hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{project.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{project.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-4">
            {project.tags.map((tag, tIndex) => (
              <span key={tIndex} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
      </div>
    </div>
  )
}
