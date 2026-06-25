import React, { useState } from 'react';
import { Mail, MapPin, Send, HelpCircle, Calendar, MessageSquare, ShieldAlert } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Soporte Técnico');
  const [message, setMessage] = useState('');

  // Simulated Calendar slot state
  const [selectedSlot, setSelectedSlot] = useState('');
  const slots = [
    'Mañana (10:00 UTC) - Enlace Neuronal L1',
    'Tarde (14:30 UTC) - Diagnóstico de Cuenta',
    'Noche (19:00 UTC) - Alianza Comercial',
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    alert(`📬 ¡TRANSMISIÓN EXITOSA! Tu mensaje de "${subject}" ha sido enrutado al buzón oficial [jhongiraldo9980@gmail.com]. Un oficial de soporte cuántico se enlazará contigo en menos de 2 horas estándares.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleBookSlot = () => {
    if (!selectedSlot) {
      alert('⚠️ Por favor selecciona una ranura horaria del implante.');
      return;
    }
    alert(`📅 ¡SOLICITUD DE CITA INICIADA! Agendando ranura "${selectedSlot}" en Google Calendar comercial vía canal seguro Oauth de Games3D-Knd. ¡Sincroniza tu bandeja de entrada!`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-pageFade select-none font-sans" id="contact-view">
      
      {/* 1. LEFT COLUMN: EMAIL, COORDINATES AND CALENDAR */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-white uppercase tracking-tight">
            Canales de Contacto
          </h2>
          <p className="font-mono text-xs text-text-secondary-cyber mt-0.5">Enlace cuántico de soporte e información comercial</p>
        </div>

        {/* Contact info box cards */}
        <div className="glass-panel p-5 rounded-2xl border border-primary/15 space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="bg-primary/25 p-3 rounded-xl text-secondary shrink-0 border border-primary/20">
              <Mail className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-text-secondary-cyber uppercase block">Buzón de Tripulación</span>
              <a href="mailto:jhongiraldo9980@gmail.com" className="text-sm font-heading font-extrabold text-white hover:text-secondary uppercase select-text">
                jhongiraldo9980@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="bg-primary/25 p-3 rounded-xl text-secondary shrink-0 border border-primary/20">
              <MapPin className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-text-secondary-cyber uppercase block">Coordenadas del Cuartel</span>
              <strong className="text-xs text-white uppercase font-heading select-text block">
                Plataforma Games3D-Knd, Sector Omega 12, Nube Descentralizada
              </strong>
            </div>
          </div>
        </div>

        {/* GOOGLE CALENDAR GOOGLE WORKSPACE AGENDADOR */}
        <div className="glass-panel p-5 rounded-2xl border border-[#FF4FD8]/25 bg-surface-cyber/30 space-y-4">
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
            <Calendar className="w-4.5 h-4.5 text-secondary animate-bounce" /> Agendador de la Alianza IA
          </h3>
          <p className="text-[11px] text-text-secondary-cyber leading-relaxed">
            Programa un streaming de pantalla con nuestro equipo comercial para debatir sobre patrocinios o problemas en tu cuenta de juego.
          </p>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-text-secondary-cyber block uppercase">Horarios Libres de Google Calendar</span>
              <div className="space-y-2">
                {slots.map((s) => (
                  <label key={s} className="flex items-center gap-2.5 bg-background-cyber/55 p-2 rounded-lg border border-primary/10 hover:border-secondary transition cursor-pointer">
                    <input
                      type="radio"
                      name="slot"
                      value={s}
                      onChange={() => setSelectedSlot(s)}
                      className="accent-secondary"
                    />
                    <span className="text-[11px] text-text-cyber font-light font-mono">{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handleBookSlot}
              type="button"
              className="w-full bg-[#FF4FD8] hover:brightness-110 text-white font-buttons uppercase text-[10px] font-bold py-2 px-4 rounded-xl transition border-none"
            >
              Agendar Cita Cuántica en Calendario
            </button>
          </div>
        </div>
      </div>

      {/* 2. RIGHT COLUMN: SECURE FORM BOARD */}
      <div className="lg:col-span-7 space-y-5">
        <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#FF4FD8] border-b border-primary/15 pb-2 flex items-center gap-2">
          <MessageSquare className="w-4.5 h-4.5 text-secondary" /> Enviar Mensaje Encriptado
        </h3>

        <div className="glass-panel p-6 rounded-3xl border border-primary/20 space-y-4 bg-surface-cyber/30">
          <form onSubmit={handleSendMessage} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Chapa / Nombre del Tripulante</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Frank_Castle"
                  className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Frecuencia de Correo</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Destino / Asunto Técnico</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary"
              >
                <option value="Soporte Técnico">Soporte Técnico de Consolas</option>
                <option value="Activación de Llaves">Activación de Cripto-Llaves</option>
                <option value="Alianzas Comerciales">Alianzas Comerciales y Torneos</option>
                <option value="Otros reportes">Problemas de Transacciones</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Contenido del Mensaje</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe tu situación detalladamente..."
                className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white font-buttons uppercase font-bold text-xs py-3.5 rounded-xl transition border-none shadowshadow-fuchsia-800/10"
            >
              Transmitir Datos de Enlace
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
