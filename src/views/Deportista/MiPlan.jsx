import React, { useState } from 'react';
import { 
  Calendar, 
  Filter, 
  Play, 
  Eye, 
  Plus, 
  HelpCircle, 
  RefreshCw,
  Send,
  MessageSquareWarning,
  ListFilter
} from 'lucide-react';

export default function MiPlan({ 
  activeUser, 
  rutinas, 
  planificacion, 
  onStartWorkout, 
  onRescheduleSession,
  onRequestChange 
}) {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [materialFilter, setMaterialFilter] = useState('todos');
  const [selectedRoutine, setSelectedRoutine] = useState(null);
  
  // Reschedule state
  const [rescheduleDay, setRescheduleDay] = useState(null);
  const [newDaySelection, setNewDaySelection] = useState('Lunes');
  
  // Request change state
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestText, setRequestText] = useState('');
  const [requestSuccess, setRequestSuccess] = useState(false);

  const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  // Filter routines in catalog
  const filteredRoutines = rutinas.filter(r => {
    const matchesObjective = selectedFilter === 'todos' || 
      r.objetivo.toLowerCase().includes(selectedFilter.toLowerCase()) ||
      (selectedFilter === 'fuerza' && r.nombre.toLowerCase().includes('fuerza')) ||
      (selectedFilter === 'hipertrofia' && r.nombre.toLowerCase().includes('superior')) ||
      (selectedFilter === 'hipertrofia' && r.nombre.toLowerCase().includes('inferior')) ||
      (selectedFilter === 'cardio' && r.nombre.toLowerCase().includes('grasa')) ||
      (selectedFilter === 'movilidad' && r.nombre.toLowerCase().includes('recuperación'));
      
    const matchesMaterial = materialFilter === 'todos' ||
      (materialFilter === 'casa' && r.materialNecesario.toLowerCase().includes('casa') || r.materialNecesario.toLowerCase().includes('colchoneta')) ||
      (materialFilter === 'mancuernas' && r.materialNecesario.toLowerCase().includes('mancuerna')) ||
      (materialFilter === 'completo' && r.materialNecesario.toLowerCase().includes('barra') || r.materialNecesario.toLowerCase().includes('rack'));

    return matchesObjective && matchesMaterial;
  });

  const handleRescheduleSubmit = () => {
    if (rescheduleDay) {
      onRescheduleSession(rescheduleDay.dia, newDaySelection);
      setRescheduleDay(null);
    }
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestText.trim()) return;
    
    onRequestChange(requestText);
    setRequestSuccess(true);
    setTimeout(() => {
      setShowRequestModal(false);
      setRequestSuccess(false);
      setRequestText('');
    }, 2000);
  };

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Planificación Semanal</h1>
          <p>Tu calendario de entrenamientos y catálogo general de rutinas.</p>
        </div>
        <button onClick={() => setShowRequestModal(true)} className="btn btn-secondary">
          <MessageSquareWarning size={16} />
          Solicitar cambio al entrenador
        </button>
      </div>

      {/* Calendar Grid */}
      <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Calendar size={18} className="text-lime" />
        Calendario de Sesiones
      </h3>
      <div className="calendar-grid">
        {diasSemana.map((dia) => {
          const sesion = planificacion.find(
            p => p.deportistaId === activeUser.id && p.dia === dia
          );
          
          const rutina = sesion ? rutinas.find(r => r.id === sesion.rutinaId) : null;

          return (
            <div key={dia} className={`calendar-day ${sesion ? 'active-day' : ''}`}>
              <div className="day-header">
                <span>{dia}</span>
                {sesion && (
                  <span className={`day-status status-${sesion.estado}`}>
                    {sesion.estado}
                  </span>
                )}
              </div>
              
              {sesion && rutina ? (
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                  <div className="calendar-workout-name">{rutina.nombre}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {rutina.duracionEstimada} min | {rutina.nivel}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.75rem' }}>
                    {sesion.estado === 'pendiente' && (
                      <>
                        <button 
                          onClick={() => onStartWorkout(rutina)}
                          className="btn btn-primary" 
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.7rem', flex: 1 }}
                        >
                          Entrenar
                        </button>
                        <button 
                          onClick={() => {
                            setRescheduleDay({ dia, rutinaId: sesion.rutinaId });
                            setNewDaySelection(dia);
                          }}
                          className="btn btn-secondary" 
                          style={{ padding: '0.25rem', fontSize: '0.7rem' }}
                          title="Reprogramar sesión"
                        >
                          <RefreshCw size={12} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ margin: 'auto 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                  <span className="day-status status-descanso" style={{ fontSize: '0.7rem' }}>Descanso</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Catalog & Filters */}
      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2.5rem', marginTop: '2.5rem' }}>
        <div className="view-header">
          <div className="view-title-section">
            <h2>Catálogo de Programas y Rutinas</h2>
            <p>Explora y ejecuta rutinas de entrenamiento prediseñadas.</p>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem', background: 'var(--bg-surface)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: '200px' }}>
            <ListFilter size={16} className="text-lime" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Filtrar por Objetivo:</span>
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['todos', 'fuerza', 'hipertrofia', 'cardio', 'movilidad'].map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`btn ${selectedFilter === f ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', textTransform: 'capitalize' }}
              >
                {f}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginLeft: 'auto', borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1rem' }}>
            <span style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>Material:</span>
            {['todos', 'casa', 'mancuernas', 'completo'].map((m) => (
              <button
                key={m}
                onClick={() => setMaterialFilter(m)}
                className={`btn ${materialFilter === m ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', textTransform: 'capitalize' }}
              >
                {m === 'completo' ? 'Gimnasio' : m}
              </button>
            ))}
          </div>
        </div>

        <div className="routine-catalog-grid">
          {filteredRoutines.map((rutina) => (
            <div key={rutina.id} className="premium-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                  <span className="badge badge-blue">{rutina.objetivo}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{rutina.ejerciciosCount} ejercicios</span>
                </div>
                
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{rutina.nombre}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '1rem' }}>
                  {rutina.descripcion}
                </p>

                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  <strong>Material:</strong> {rutina.materialNecesario} <br />
                  <strong>Dificultad:</strong> {rutina.nivel} | <strong>Duración:</strong> {rutina.duracionEstimada} min
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                <button 
                  onClick={() => setSelectedRoutine(rutina)}
                  className="btn btn-secondary" 
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }}
                >
                  <Eye size={14} />
                  Detalle
                </button>
                <button 
                  onClick={() => onStartWorkout(rutina)}
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }}
                >
                  <Play size={14} fill="#000" />
                  Comenzar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Routine Detail Modal */}
      {selectedRoutine && (
        <div className="modal-backdrop" onClick={() => setSelectedRoutine(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{selectedRoutine.nombre}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Creada por: {selectedRoutine.creador}
            </p>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid var(--border-subtle)' }}>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.4 }}>{selectedRoutine.descripcion}</p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--color-lime)', marginBottom: '0.5rem' }}>Estructura del entrenamiento:</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                <strong>Calentamiento:</strong> {selectedRoutine.calentamiento || 'No definido.'}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                <strong>Vuelta a la calma:</strong> {selectedRoutine.vueltaALaCalma || 'No definido.'}
              </p>
            </div>

            <div style={{ maxHeight: '250px', overflowY: 'auto', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '0.5rem' }}>
              {selectedRoutine.ejercicios.map((ex, idx) => (
                <div key={idx} style={{ padding: '0.5rem', borderBottom: idx < selectedRoutine.ejercicios.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-blue)', display: 'block' }}>EJERCICIO {idx + 1}</span>
                  <strong style={{ fontSize: '0.9rem' }}>{ex.ejercicioId}</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                    ({ex.series} series x {ex.repeticiones} reps | Descanso: {ex.descanso}s)
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button onClick={() => setSelectedRoutine(null)} className="btn btn-secondary" style={{ flex: 1 }}>
                Cerrar
              </button>
              <button 
                onClick={() => {
                  onStartWorkout(selectedRoutine);
                  setSelectedRoutine(null);
                }} 
                className="btn btn-primary" 
                style={{ flex: 2 }}
              >
                Comenzar entrenamiento
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleDay && (
        <div className="modal-backdrop" onClick={() => setRescheduleDay(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Reprogramar Entrenamiento</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Mover la rutina programada el <strong>{rescheduleDay.dia}</strong> a otro día de la semana actual:
            </p>

            <div className="form-group">
              <label className="form-label">Selecciona el nuevo día:</label>
              <select 
                className="form-input"
                value={newDaySelection}
                onChange={(e) => setNewDaySelection(e.target.value)}
              >
                {diasSemana.map(d => (
                  <option key={d} value={d} disabled={planificacion.some(p => p.deportistaId === activeUser.id && p.dia === d && p.estado !== 'descanso')}>
                    {d} {planificacion.some(p => p.deportistaId === activeUser.id && p.dia === d) ? '(Ocupado)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button onClick={() => setRescheduleDay(null)} className="btn btn-secondary" style={{ flex: 1 }}>
                Cancelar
              </button>
              <button onClick={handleRescheduleSubmit} className="btn btn-primary" style={{ flex: 1 }}>
                Confirmar cambio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Change Modal */}
      {showRequestModal && (
        <div className="modal-backdrop" onClick={() => setShowRequestModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Solicitar Cambio de Rutina</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Envía una observación a tu entrenador para que adapte tu planificación.
            </p>

            {requestSuccess ? (
              <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                <Send size={36} className="text-teal" style={{ marginBottom: '1rem' }} />
                <h4 className="text-teal">¡Solicitud enviada!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  Tu entrenador recibirá la notificación y adaptará la rutina en breves momentos.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit}>
                <div className="form-group">
                  <label className="form-label">Explicación del cambio (ej. Dolores, viajes, cambio de objetivos):</label>
                  <textarea 
                    className="form-input"
                    rows="4"
                    placeholder="Hola Carlos, me gustaría incorporar más volumen de piernas este viernes..."
                    value={requestText}
                    onChange={(e) => setRequestText(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setShowRequestModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    Enviar Solicitud
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
