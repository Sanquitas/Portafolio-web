import React from 'react'
import { FileCode2 } from 'lucide-react'

export default function PanelCodigo({ textGrad }) {
  return (
    <div className="relative group">
      <div className="w-full bg-slate-100 dark:bg-[#0c101c] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl transition-colors duration-300">
        {/* Editor Header */}
        <div className="bg-slate-200 dark:bg-slate-900/80 px-4 py-3 flex items-center justify-between border-b border-slate-300 dark:border-slate-800 transition-colors">
          <div className="flex items-center space-x-2">
            <FileCode2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-mono text-slate-600 dark:text-slate-400">MarioS.config.js</span>
          </div>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-5 font-mono text-xs sm:text-sm overflow-x-auto text-slate-700 dark:text-slate-300 leading-relaxed transition-colors">
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">1</span>
            <span><span className="text-purple-600 dark:text-purple-400">const</span> <span className="text-blue-600 dark:text-blue-400">desarrollador</span> <span className="text-slate-500 dark:text-slate-400">=</span> {'{'}</span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">2</span>
            <span className="pl-4"><span className="text-slate-600 dark:text-slate-200">nombre:</span> <span className="text-emerald-600 dark:text-emerald-300">'Mario'</span>,</span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">3</span>
            <span className="pl-4"><span className="text-slate-600 dark:text-slate-200">rol:</span> <span className="text-emerald-600 dark:text-emerald-300">'Estudiante de Ing. Software'</span>,</span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">4</span>
            <span className="pl-4"><span className="text-slate-600 dark:text-slate-200">habilidades:</span> [</span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">5</span>
            <span className="pl-8"><span className="text-emerald-600 dark:text-emerald-300">'React'</span>, <span className="text-emerald-600 dark:text-emerald-300">'Java'</span>,</span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">6</span>
            <span className="pl-8"><span className="text-emerald-600 dark:text-emerald-300">'Node.js'</span>, <span className="text-emerald-600 dark:text-emerald-300">'Tailwind CSS'</span></span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">7</span>
            <span className="pl-4">],</span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">8</span>
            <span className="pl-4"><span className="text-slate-600 dark:text-slate-200">estado:</span> <span className="text-emerald-600 dark:text-emerald-300">'Creando soluciones'</span></span>
          </div>
          <div className="flex">
            <span className="text-slate-400 dark:text-slate-600 select-none pr-4 text-right w-8">9</span>
            <span>{'}'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
