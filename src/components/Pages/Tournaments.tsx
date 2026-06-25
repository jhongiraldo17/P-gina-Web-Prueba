import React, { useState } from 'react';
import { Award, Trophy, Users, ShieldAlert, CheckCircle, RefreshCw, Calendar } from 'lucide-react';
import { TOURNAMENTS } from '../../data';
import { Tournament } from '../../types';

export default function Tournaments() {
  const [tournamentsList, setTournamentsList] = useState<Tournament[]>(TOURNAMENTS);
  
  // Custom Registration Form states
  const [selectedTournament, setSelectedTournament] = useState(TOURNAMENTS[0].id);
  const [teamName, setTeamName] = useState('');
  const [captainName, setCaptainName] = useState('');
  const [averageRank, setAverageRank] = useState('Diamante');

  const rankings = [
    { position: 1, team: 'RootInsurgents', points: 4210, winrate: '82%', trend: '▲' },
    { position: 2, team: 'CyberSamurais', points: 3950, winrate: '76%', trend: '▲' },
    { position: 3, team: 'TokyoDrifters', points: 3820, winrate: '74%', trend: '▼' },
    { position: 4, team: 'OmnicorpSlayers', points: 3650, winrate: '68%', trend: '▼' },
    { position: 5, team: 'GlitchHacks', points: 3410, winrate: '65%', trend: '▲' },
  ];

  const handleRegisterTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !captainName.trim()) return;

    // Increment registered teams count physically
    setTournamentsList(prev => prev.map(t => {
      if (t.id === selectedTournament && t.registeredTeams < t.maxTeams) {
        return { ...t, registeredTeams: t.registeredTeams + 1 };
      }
      return t;
    }));

    alert(`🏆 ¡REGISTRO EXITOSO! Tu clan "${teamName}" bajo la capitanía de "${captainName}" ha sido inscrito para el torneo. Recibirás las claves de la sala de lobby cifrada en tu canal del equipo.`);
    setTeamName('');
    setCaptainName('');
  };

  return (
    <div className="space-y-12 animate-pageFade select-none font-sans" id="tournaments-view">
      {/* Title */}
      <div>
        <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-white uppercase tracking-tight">
          Torneos Games3D-Knd
        </h2>
        <p className="font-mono text-xs text-text-secondary-cyber mt-0.5">Compite con tu clan en el circuito e-sports descentralizado de la red</p>
      </div>

      {/* 1. SECCIÓN PRÓXIMOS EVENTOS */}
      <section className="space-y-6">
        <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-[#FF4FD8] border-b border-primary/15 pb-2 flex items-center gap-2">
          <Calendar className="w-4.5 h-4.5" /> Próximos Eventos Oficiales
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tournamentsList.map((t) => (
            <div
              key={t.id}
              className="glass-panel p-6 rounded-2xl border-primary/15 flex flex-col sm:flex-row gap-5 items-stretch relative overflow-hidden"
            >
              {/* Image banner */}
              <div className="sm:w-1/3 max-h-[140px] sm:max-h-none rounded-xl overflow-hidden border border-primary/20 shrink-0">
                <img
                  src={t.image}
                  alt={t.title}
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Tournament detail specs */}
              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] text-[#FF4FD8] uppercase font-bold tracking-widest block">
                      {t.game}
                    </span>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                      t.status === 'upcoming' 
                        ? 'bg-success-cyber/10 text-success-cyber border-success-cyber/30'
                        : 'bg-primary/10 text-text-secondary-cyber border-primary/20'
                    }`}>
                      {t.status === 'upcoming' ? '• INSCRIPCIONES ABIERTAS' : 'FINALIZADO'}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-sm text-white uppercase tracking-tight leading-tight">
                    {t.title}
                  </h4>
                  <p className="text-[11px] text-text-secondary-cyber/85 line-clamp-2 leading-relaxed font-light">
                    {t.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-primary/10 flex justify-between items-center text-[10px] font-mono text-text-secondary-cyber">
                  <span>Premios: <strong className="text-secondary text-xs">{t.prizePool}</strong></span>
                  <span>Slots: <strong className="text-white">{t.registeredTeams}/{t.maxTeams} Clanes</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MIDDLE HUB GRID: RANKING GLOBAL vs FORMULARIO DE INSCRIPCIÓN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 2. SECCIÓN RANKING GLOBAL */}
        <div className="lg:col-span-6 space-y-5">
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white border-b border-primary/15 pb-2 flex items-center gap-2">
            <Trophy className="w-4.5 h-4.5 text-secondary animate-bounce" /> Ranking Global de Clanes
          </h3>

          <div className="glass-panel overflow-hidden rounded-2xl border border-primary/15">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left text-xs text-text-secondary-cyber/90 border-collapse">
                <thead>
                  <tr className="bg-surface-cyber/60 border-b border-primary/20 text-[10px] font-mono uppercase tracking-wider text-white">
                    <th className="p-3.5 text-center">Pos</th>
                    <th className="p-3.5">Clan Gamer</th>
                    <th className="p-3.5 text-center">Puntos de Arena</th>
                    <th className="p-3.5 text-center">Win Rate</th>
                    <th className="p-3.5 text-center">Fluctuación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 font-mono text-[11px]">
                  {rankings.map((r, idx) => (
                    <tr key={idx} className="hover:bg-primary/5 transition">
                      <td className="p-3.5 text-center font-bold text-white">{r.position}</td>
                      <td className="p-3.5 font-heading text-xs font-bold text-white uppercase">{r.team}</td>
                      <td className="p-3.5 text-center text-success-cyber">{r.points} KND-PTS</td>
                      <td className="p-3.5 text-center font-bold text-secondary">{r.winrate}</td>
                      <td className={`p-3.5 text-center font-bold text-sm ${r.trend === '▲' ? 'text-success-cyber' : 'text-rose-500'}`}>
                        {r.trend}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 3. SECCIÓN FORMULARIO INSCRIPCIÓN */}
        <div className="lg:col-span-6 space-y-5">
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#FF4FD8] border-b border-primary/15 pb-2 flex items-center gap-2">
            <Users className="w-4.5 h-4.5 text-secondary animate-pulse" /> Inscripción de Tu Escuadra
          </h3>

          <div className="glass-panel p-5 rounded-2xl border border-primary/20 bg-surface-cyber/30">
            <form onSubmit={handleRegisterTeam} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Torneo de Destino</label>
                <select
                  value={selectedTournament}
                  onChange={(e) => setSelectedTournament(e.target.value)}
                  className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary"
                >
                  {tournamentsList.filter(t => t.status === 'upcoming').map((t) => (
                    <option key={t.id} value={t.id}>{t.title} ({t.game})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Nombre del Clan / Team</label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Ej. CyberHawks_X"
                    className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Capitán / Piloto en Jefe</label>
                  <input
                    type="text"
                    required
                    value={captainName}
                    onChange={(e) => setCaptainName(e.target.value)}
                    placeholder="Ej. Commander_Sam"
                    className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Rango Promedio del Equipo</label>
                <select
                  value={averageRank}
                  onChange={(e) => setAverageRank(e.target.value)}
                  className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary"
                >
                  <option value="Platino">Platino V - I</option>
                  <option value="Diamante">Diamante IV - I (Rango Élite)</option>
                  <option value="Inmortal">Inmortal (Profesionales de Liga)</option>
                  <option value="Leyenda-Knd">Leyenda-Knd (Dios Cósmico)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white font-buttons uppercase font-bold tracking-wider py-3.5 rounded-xl transition border-none shadowshadow-fuchsia-800/10"
              >
                Inscribir Clan Oficialmente
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
