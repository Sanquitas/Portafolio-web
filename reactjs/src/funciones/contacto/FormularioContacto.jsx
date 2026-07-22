import React, { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

export default function FormularioContacto({ btnBg }) {
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (contactData.name && contactData.email && contactData.message) {
      try {
        const response = await fetch("https://formspree.io/f/xykrpawq", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            Nombre: contactData.name,
            Email: contactData.email,
            Mensaje: contactData.message
          })
        });
        
        if (response.ok) {
          setIsSubmitted(true)
          setTimeout(() => {
            setIsSubmitted(false)
            setContactData({ name: '', email: '', message: '' })
          }, 5000)
        } else {
          alert("Hubo un problema al enviar el mensaje. Por favor, intenta de nuevo.");
        }
      } catch (error) {
        console.error("Error enviando formulario:", error);
        alert("Ocurrió un error. Por favor verifica tu conexión e intenta de nuevo.");
      }
    }
  }

  return (
    <div id="contacto" className="h-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-5 md:p-6 relative overflow-hidden flex flex-col justify-center hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300">
      <div className="relative z-10">
        <div className="text-center space-y-1.5 mb-8">
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">¿Trabajamos juntos?</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Envíame un mensaje y te responderé lo antes posible.</p>
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-3 flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-2 animate-bounce">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">¡Mensaje enviado con éxito!</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              Gracias por ponerte en contacto. Mario te responderá pronto.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Nombre</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={contactData.name}
                  onChange={handleInputChange}
                  placeholder="Tu nombre"
                  className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 dark:focus:border-slate-700 text-slate-700 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Correo Electrónico</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={contactData.email}
                  onChange={handleInputChange}
                  placeholder="correo@ejemplo.com"
                  className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 dark:focus:border-slate-700 text-slate-700 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">Mensaje</label>
              <textarea 
                name="message"
                required
                rows="3"
                value={contactData.message}
                onChange={handleInputChange}
                placeholder="Escribe tu mensaje aquí..."
                className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 dark:focus:border-slate-700 text-slate-700 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors resize-none"
              />
            </div>
            <button 
              type="submit"
              className={`w-full py-2 text-sm rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${btnBg}`}
            >
              <Send className="w-4 h-4" />
              <span>Enviar mensaje</span>
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
