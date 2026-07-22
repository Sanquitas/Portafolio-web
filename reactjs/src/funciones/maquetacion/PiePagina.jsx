import React from 'react'

export default function PiePagina() {
  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-[#030712]/50 backdrop-blur-lg mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          © 2026 Mario. Todos los derechos reservados.
        </p>
        <p className="text-slate-400 dark:text-slate-500 text-xs mt-2 font-mono">
          Construido con React</p>
      </div>
    </footer>
  )
}
