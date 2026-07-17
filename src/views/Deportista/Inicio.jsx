import React, { useState } from 'react';
import { 
  Play, 
  Flame, 
  Battery, 
  Calendar, 
  MessageSquare, 
  CheckCircle,
  Activity,
  UserCheck
} from 'lucide-react';

export default function Inicio({ 
  activeUser, 
  rutinas, 
  planificacion, 
  historial,
  onStartWorkout, 
  onUpdateEnergy 
}) {
  const [energyInput, setEnergyInput] = useState(activeUser.nivelEnergia || 8);
  const [showEnergyConfirm, setShowEnergyConfirm] = useState(false);

  // Get active workout for today (e.g. Wednesday, Friday, based on current date)
  // Let's assume today is Wednesday or Friday depending on completed/pending items
  const nextScheduled = planificacion.find(
    p => p.deportistaId === activeUser.id && p.estado === 'pendiente'
  );

  const rutinaHoy = nextScheduled 
    ? rutinas.find(r => r.id === nextScheduled.rutinaId) 
    : rutinas.find(r => r.id === activeUser.rutinaAsignadaId);

  const handleEnergySave = () => {
    onUpdateEnergy(energyInput);
    setShowEnergyConfirm(true);
    setTimeout(() => setShowEnergyConfirm(false), 2000);
  };

  const completedCount = planificacion.filter(
    p => p.deportistaId === activeUser.id && p.estado === 'completada'
  ).length;

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      <div className="view-header">
        <div className="view-title-section">
          <h1>¡Hola, {activeUser.nombre}! 👋</h1>
          <p>Preparado para cuantificar tus progresos el día de hoy.</p>
        </div>
        <div className="flex-gap-sm">
          <span className="badge badge-lime" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            Racha: {activeUser.rachaActual} días 🔥
          </span>
        </div>
      </div>

      <div className="grid-2col">
        {/* Left Column: Today's training & Coach's message */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {rutinaHoy ? (
            <div className="premium-card" style={{ borderLeft: '4px solid var(--color-lime)' }}>
              <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <span className="badge badge-lime">Entrenamiento Previsto para Hoy</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Duración aprox: {rutinaHoy.duracionEstimada} min
                </span>
              </div>
              
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>{rutinaHoy.nombre}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                {rutinaHoy.descripcion}
              </p>

              <div className="workout-meta-tags" style={{ justifyContent: 'flex-start', margin: '0.75rem 0' }}>
                <div className="meta-tag">Objetivo: <span>{activeUser.objetivoPrincipal}</span></div>
                <div className="meta-tag">Nivel: <span>{rutinaHoy.nivel}</span></div>
                <div className="meta-tag">Material: <span>{rutinaHoy.materialNecesario}</span></div>
              </div>

              <button 
                onClick={() => onStartWorkout(rutinaHoy)} 
                className="btn btn-primary btn-large"
                style={{ width: '100%', marginTop: '1rem' }}
              >
                <Play size={18} fill="#000" />
                Comenzar entrenamiento
              </button>
            </div>
          ) : (
            <div className="premium-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <CheckCircle size={48} className="text-teal" style={{ marginBottom: '1rem' }} />
              <h3>¡Todo completado hoy!</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                No tienes sesiones programadas pendientes. Puedes descansar o repasar rutinas alternativas en "Mi Plan".
              </p>
            </div>
          )}

          {activeUser.mensajeEntrenador && (
            <div className="premium-card" style={{ background: 'rgba(50, 140, 255, 0.05)', borderColor: 'rgba(50, 140, 255, 0.15)' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ color: 'var(--color-blue)', marginTop: '0.2rem' }}>
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    Mensaje de tu entrenador ({activeUser.entrenadorAsignado})
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    "{activeUser.mensajeEntrenador}"
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Energy, Recovery, Week progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Battery size={18} className="text-lime" />
              Nivel de Energía y Recuperación
            </h3>

            <div style={{ marginBottom: '1.5rem' }}>
              <div className="flex-between" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Energía actual:</span>
                <span className="text-lime" style={{ fontWeight: 700 }}>{energyInput} / 10</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={energyInput} 
                onChange={(e) => setEnergyInput(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--color-lime)', cursor: 'pointer' }}
              />
              <button 
                onClick={handleEnergySave} 
                className="btn btn-secondary" 
                style={{ width: '100%', padding: '0.4rem', fontSize: '0.8rem', marginTop: '0.75rem' }}
              >
                Actualizar nivel de energía
              </button>
              {showEnergyConfirm && (
                <p style={{ fontSize: '0.75rem', color: 'var(--color-teal)', textAlign: 'center', marginTop: '0.25rem' }}>
                  ¡Nivel de energía registrado con éxito!
                </p>
              )}
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
              <div className="flex-between">
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Estado de Recuperación:</p>
                  <h4 style={{ fontSize: '1.1rem', marginTop: '0.25rem' }} className={
                    activeUser.estadoRecuperacion === 'Excelente' ? 'text-teal' :
                    activeUser.estadoRecuperacion === 'Bueno' ? 'text-lime' : 'text-blue'
                  }>
                    {activeUser.estadoRecuperacion}
                  </h4>
                </div>
                <Activity size={32} className="text-teal" style={{ opacity: 0.8 }} />
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: 1.3 }}>
                Calculado en base a tus últimas 48 horas de carga, registros de RPE y comentarios médicos reportados.
              </p>
            </div>
          </div>

          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} className="text-blue" />
              Tu Semana
            </h3>
            
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'space-between', margin: '1rem 0' }}>
              {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d, idx) => {
                // Find status in planificacion
                const dayPlan = planificacion.filter(p => p.deportistaId === activeUser.id)[idx];
                let bg = 'rgba(255, 255, 255, 0.05)';
                let color = 'var(--text-secondary)';
                if (dayPlan) {
                  if (dayPlan.estado === 'completada') { bg = 'var(--color-teal)'; color = '#000'; }
                  else if (dayPlan.estado === 'omitida') { bg = 'var(--color-red)'; color = '#fff'; }
                  else if (dayPlan.estado === 'pendiente') { bg = 'rgba(50, 140, 255, 0.2)'; color = 'var(--color-blue)'; }
                }
                return (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{d}</span>
                    <div style={{ 
                      width: '28px', 
                      height: '28px', 
                      borderRadius: '50%', 
                      background: bg, 
                      color: color, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}>
                      {dayPlan && dayPlan.estado === 'completada' ? '✓' : dayPlan && dayPlan.estado === 'omitida' ? '✕' : '•'}
                    </div>
                  </div>
                );
              })}
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Sesiones completadas esta semana: <strong>{completedCount}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
