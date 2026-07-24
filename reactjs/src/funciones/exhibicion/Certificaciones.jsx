import React from 'react'
import { Award, CheckCircle2, FileText } from 'lucide-react'

export default function Certificaciones({ borderHover, primary }) {
  const certifications = [
    {
      title: "Git y GitHub",
      issuer: "Institución / Plataforma",
      date: "2024",
      description: "Certificación en control de versiones, repositorios y colaboración en equipo.",
      file: `${import.meta.env.BASE_URL}certificados/certificado_git.pdf`
    },
    {
      title: "Primeros Auxilios",
      issuer: "Institución / Cruz Roja",
      date: "2024",
      description: "Capacitación integral en primeros auxilios básicos y respuesta ante emergencias.",
      file: `${import.meta.env.BASE_URL}certificados/certificado_auxilios.pdf`
    }
  ]

  return (
    <div className={`h-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-5 md:p-6 flex flex-col hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300 ${borderHover}`}>
      <div className="flex items-center space-x-2 mb-4">
        <Award className={`w-5 h-5 ${primary}`} />
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Certificaciones</h3>
      </div>
      
      <div className="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar flex-grow">
        {certifications.map((cert, index) => (
          <a 
            key={index}
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors gap-1.5 cursor-pointer block"
          >
            <div className="flex items-start justify-between mb-2">
              <div className={`p-2 rounded-lg bg-slate-200 dark:bg-slate-800/50 group-hover:bg-slate-300 dark:group-hover:bg-slate-800 transition-colors scale-90`}>
                <Award className={`w-4 h-4 ${primary}`} />
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <span className="flex items-center space-x-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity">
                  <FileText className="w-3 h-3" />
                  <span>Ver PDF</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-500 bg-white dark:bg-slate-800/50 px-2 py-0.5 rounded-full border border-slate-200 dark:border-transparent">
                  {cert.date}
                </span>
              </div>
            </div>
            
            <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-1 group-hover:text-emerald-700 dark:group-hover:text-white transition-colors">
              {cert.title}
            </h3>
            
            <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span>{cert.issuer}</span>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {cert.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}
