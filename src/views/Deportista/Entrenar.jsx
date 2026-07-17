import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipForward, 
  RefreshCw, 
  Eye, 
  Check, 
  Clock, 
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Dumbbell
} from 'lucide-react';
import { EJERCICIOS_BIBLIOTECA } from '../../data/mockData';

export default function Entrenar({ 
  activeWorkout, 
  onSaveWorkout, 
  onCancelWorkout 
}) {
  if (!activeWorkout) {
    return (
      <div className="premium-card" style={{ textAlign: 'center', padding: '4rem 1.5rem', animation: 'slideIn 0.2s ease-out' }}>
        <Dumbbell size={48} className="text-lime" style={{ marginBottom: '1.5rem' }} />
        <h2>Ningún entrenamiento activo</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: '2rem' }}>
          Para comenzar a cuantificar, ve a la sección "Inicio" o a "Mi Plan" y selecciona una rutina.
        </p>
      </div>
    );
  }

  // Active workout states
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseList, setExerciseList] = useState(activeWorkout.ejercicios);
  const [setsData, setSetsData] = useState(() => {
    // Initialize sets data for all exercises in the workout
    return activeWorkout.ejercicios.map(ex => {
      const details = Array.from({ length: ex.series }).map((_, idx) => ({
        setNumber: idx + 1,
        reps: ex.repeticiones,
        peso: ex.pesoRecomendado,
        completed: false
      }));
      return {
        ejercicioId: ex.ejercicioId,
        series: details
      };
    });
  });

  const [commentsData, setCommentsData] = useState(
    activeWorkout.ejercicios.map(() => '')
  );

  const [elapsedTime, setElapsedTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showTechniqueModal, setShowTechniqueModal] = useState(false);
  const [showSustituirModal, setShowSustituirModal] = useState(false);

  // Timer states
  const [timerRemaining, setTimerRemaining] = useState(0);
  const [timerTotal, setTimerTotal] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Summary feedback states
  const [sessionRpe, setSessionRpe] = useState(7);
  const [sessionStatus, setSessionStatus] = useState('adecuado');
  const [painReported, setPainReported] = useState(false);
  const [painZone, setPainZone] = useState('');
  const [generalComment, setGeneralComment] = useState('');

  // Refs for timer interval
  const workoutTimerRef = useRef(null);
  const restTimerRef = useRef(null);

  // Exercise database details
  const activeExFlow = exerciseList[currentExerciseIndex];
  const activeExDetails = EJERCICIOS_BIBLIOTECA.find(e => e.id === activeExFlow?.ejercicioId);
  const activeSetsLog = setsData[currentExerciseIndex];

  // Workout duration timer
  useEffect(() => {
    if (!isPaused && !showSummary) {
      workoutTimerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(workoutTimerRef.current);
  }, [isPaused, showSummary]);

  // Rest countdown timer
  useEffect(() => {
    if (isTimerActive && timerRemaining > 0) {
      restTimerRef.current = setInterval(() => {
        setTimerRemaining(prev => prev - 1);
      }, 1000);
    } else if (timerRemaining <= 0) {
      setIsTimerActive(false);
      clearInterval(restTimerRef.current);
    }
    return () => clearInterval(restTimerRef.current);
  }, [isTimerActive, timerRemaining]);

  // Format seconds to mm:ss
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remaining.toString().padStart(2, '0')}`;
  };

  // Modify sets (Reps, Weight)
  const updateSetValues = (setIdx, field, delta) => {
    setSetsData(prev => {
      const updated = [...prev];
      const exSets = { ...updated[currentExerciseIndex] };
      const setList = [...exSets.series];
      
      let val = setList[setIdx][field] + delta;
      if (val < 0) val = 0;
      setList[setIdx] = { ...setList[setIdx], [field]: val };
      exSets.series = setList;
      updated[currentExerciseIndex] = exSets;
      return updated;
    });
  };

  const completeSet = (setIdx) => {
    setSetsData(prev => {
      const updated = [...prev];
      const exSets = { ...updated[currentExerciseIndex] };
      const setList = [...exSets.series];
      setList[setIdx] = { ...setList[setIdx], completed: true };
      exSets.series = setList;
      updated[currentExerciseIndex] = exSets;
      return updated;
    });

    // Start rest timer automatically
    const restDuration = activeExFlow.descanso || 60;
    setTimerTotal(restDuration);
    setTimerRemaining(restDuration);
    setIsTimerActive(true);
  };

  const skipExercise = () => {
    if (currentExerciseIndex < exerciseList.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const sustituirEjercicio = (alternativaId) => {
    const altEx = EJERCICIOS_BIBLIOTECA.find(e => e.id === alternativaId);
    if (!altEx) return;

    // Replace in exerciseList
    setExerciseList(prev => {
      const updated = [...prev];
      updated[currentExerciseIndex] = {
        ...updated[currentExerciseIndex],
        ejercicioId: alternativaId
      };
      return updated;
    });

    setShowSustituirModal(false);
  };

  const handleFinishWorkout = () => {
    // Calculate volume
    let totalVol = 0;
    setsData.forEach(ex => {
      ex.series.forEach(s => {
        if (s.completed) {
          totalVol += s.reps * s.peso;
        }
      });
    });

    const finalLog = {
      id: `log-${Date.now()}`,
      rutinaId: activeWorkout.id,
      nombreRutina: activeWorkout.nombre,
      fecha: new Date().toISOString().split('T')[0],
      duracion: Math.ceil(elapsedTime / 60),
      volumenTotal: totalVol,
      rpePromedio: sessionRpe,
      estadoFinal: sessionStatus,
      dolorReported: painReported,
      zonaDolor: painZone,
      comentario: generalComment,
      ejerciciosCompletados: setsData.map((ex, idx) => ({
        ejercicioId: ex.ejercicioId,
        series: ex.series.filter(s => s.completed).map(s => ({ reps: s.reps, peso: s.peso }))
      })).filter(ex => ex.series.length > 0)
    };

    onSaveWorkout(finalLog);
  };

  // SVG calculations for circle progress bar
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = timerTotal > 0 
    ? circumference - (timerRemaining / timerTotal) * circumference 
    : 0;

  const currentProgressPercent = Math.round(
    ((currentExerciseIndex) / exerciseList.length) * 100
  );

  return (
    <div className="player-container" style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Progress header */}
      <div className="flex-between" style={{ marginBottom: '1rem' }}>
        <button onClick={onCancelWorkout} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
          Abandonar
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={16} className="text-lime" />
          <span style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '1.1rem' }}>
            {formatTime(elapsedTime)}
          </span>
          <button 
            onClick={() => setIsPaused(!isPaused)} 
            className="btn btn-secondary btn-icon-only"
            style={{ width: '32px', height: '32px' }}
          >
            {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} />}
          </button>
        </div>
      </div>

      <div style={{ height: '8px', background: 'var(--bg-surface-hover)', borderRadius: '4px', overflow: 'hidden', marginBottom: '2rem' }}>
        <div style={{ height: '100%', width: `${currentProgressPercent}%`, background: 'var(--color-lime)', transition: 'width 0.3s' }}></div>
      </div>

      {!showSummary ? (
        <div className="premium-card workout-step-card">
          <div className="flex-between" style={{ marginBottom: '1rem' }}>
            <span className="badge badge-lime">Ejercicio {currentExerciseIndex + 1} de {exerciseList.length}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Restante: {exerciseList.length - currentExerciseIndex - 1} más
            </span>
          </div>

          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{activeExDetails?.nombre}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            <strong>Músculo principal:</strong> {activeExDetails?.grupoMuscular} | <strong>Material:</strong> {activeExDetails?.material}
          </p>

          <div className="workout-image-placeholder">
            <Dumbbell size={48} />
            <span style={{ fontSize: '0.85rem' }}>[Demostración de Técnica en Vídeo/Animación]</span>
            <button onClick={() => setShowTechniqueModal(true)} className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', marginTop: '0.5rem' }}>
              <Eye size={12} /> Ver técnica e instrucciones
            </button>
          </div>

          <table className="series-table">
            <thead>
              <tr>
                <th>Serie</th>
                <th>Anterior (Kg)</th>
                <th>Repeticiones</th>
                <th>Carga (Kg)</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {activeSetsLog?.series.map((set, sIdx) => (
                <tr key={sIdx} className={`series-row ${set.completed ? 'completed-row' : ''}`}>
                  <td>{set.setNumber}</td>
                  <td>
                    {/* Mock last weight, e.g. 10% lower or standard */}
                    {activeExFlow.pesoRecomendado ? `${activeExFlow.pesoRecomendado - 2} kg` : '-'}
                  </td>
                  <td>
                    <div className="series-input-row">
                      <button disabled={set.completed} onClick={() => updateSetValues(sIdx, 'reps', -1)} className="series-input-btn">-</button>
                      <span className="series-val">{set.reps}</span>
                      <button disabled={set.completed} onClick={() => updateSetValues(sIdx, 'reps', 1)} className="series-input-btn">+</button>
                    </div>
                  </td>
                  <td>
                    <div className="series-input-row">
                      <button disabled={set.completed} onClick={() => updateSetValues(sIdx, 'peso', -2)} className="series-input-btn">-</button>
                      <span className="series-val" style={{ width: '56px' }}>{set.peso} kg</span>
                      <button disabled={set.completed} onClick={() => updateSetValues(sIdx, 'peso', 2)} className="series-input-btn">+</button>
                    </div>
                  </td>
                  <td>
                    {set.completed ? (
                      <span className="completed-badge">
                        <Check size={14} /> Completado
                      </span>
                    ) : (
                      <button onClick={() => completeSet(sIdx)} className="btn-complete-set">
                        Completar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label className="form-label">Molestias u observaciones específicas de este ejercicio:</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Ej: Leve molestia al final del recorrido"
              value={commentsData[currentExerciseIndex]}
              onChange={(e) => {
                const updated = [...commentsData];
                updated[currentExerciseIndex] = e.target.value;
                setCommentsData(updated);
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            {activeExDetails?.alternativas && activeExDetails.alternativas.length > 0 && (
              <button onClick={() => setShowSustituirModal(true)} className="btn btn-secondary" style={{ flex: 1 }}>
                <RefreshCw size={16} /> Sustituir Ejercicio
              </button>
            )}
            <button onClick={skipExercise} className="btn btn-secondary" style={{ flex: 1 }}>
              <SkipForward size={16} /> Saltar
            </button>
            <button 
              onClick={() => {
                if (currentExerciseIndex < exerciseList.length - 1) {
                  setCurrentExerciseIndex(prev => prev + 1);
                } else {
                  setShowSummary(true);
                }
              }} 
              className="btn btn-primary" 
              style={{ flex: 2 }}
            >
              Siguiente ejercicio
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      ) : (
        /* Summary view */
        <div className="premium-card" style={{ animation: 'slideIn 0.2s ease-out' }}>
          <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>¡Entrenamiento Terminado! 🎉</h2>
          
          <div className="kpi-grid" style={{ marginBottom: '2rem' }}>
            <div className="premium-card kpi-card" style={{ padding: '1rem' }}>
              <div className="kpi-icon-wrapper" style={{ background: 'rgba(24, 215, 176, 0.1)' }}>
                <Clock size={20} className="text-teal" />
              </div>
              <div className="kpi-info">
                <h3>{Math.ceil(elapsedTime / 60)} min</h3>
                <p>Duración total</p>
              </div>
            </div>
            
            <div className="premium-card kpi-card" style={{ padding: '1rem' }}>
              <div className="kpi-icon-wrapper" style={{ background: 'rgba(200, 255, 0, 0.1)' }}>
                <TrendingUp size={20} className="text-lime" />
              </div>
              <div className="kpi-info">
                <h3>{setsData.reduce((acc, curr) => acc + curr.series.filter(s => s.completed).length, 0)}</h3>
                <p>Series completadas</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
            <div>
              <label className="form-label">¿Cómo calificarías tu esfuerzo percibido (RPE) hoy?</label>
              <div className="rpe-container">
                {[5, 6, 7, 8, 9, 10].map(val => (
                  <button 
                    key={val}
                    type="button"
                    className={`rpe-option ${sessionRpe === val ? 'active' : ''}`}
                    onClick={() => setSessionRpe(val)}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                (5 = Ligero/Fácil | 10 = Esfuerzo Máximo)
              </p>
            </div>

            <div>
              <label className="form-label">¿Cómo se sintió la intensidad general de la rutina?</label>
              <select 
                className="form-input"
                value={sessionStatus}
                onChange={(e) => setSessionStatus(e.target.value)}
              >
                <option value="facil">Fácil - Pude hacer más</option>
                <option value="adecuado">Adecuado - Estimulante y seguro</option>
                <option value="demasiado intenso">Demasiado Intenso - Sobrecarga alta</option>
              </select>
            </div>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                <span className="form-label" style={{ marginBottom: 0 }}>¿Has sentido algún dolor articular o muscular anormal hoy?</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    type="button"
                    className={`btn ${painReported ? 'btn-danger' : 'btn-secondary'}`}
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={() => setPainReported(true)}
                  >
                    Sí
                  </button>
                  <button 
                    type="button"
                    className={`btn ${!painReported ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={() => { setPainReported(false); setPainZone(''); }}
                  >
                    No
                  </button>
                </div>
              </div>
              
              {painReported && (
                <div style={{ marginTop: '1rem', animation: 'slideIn 0.2s' }}>
                  <label className="form-label">Indica la zona y tipo de molestia (Ej. Hombro izquierdo, tirón agudo):</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Zona corporal afectada"
                    value={painZone}
                    onChange={(e) => setPainZone(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', padding: '0.5rem', background: 'rgba(255, 74, 74, 0.05)', borderRadius: '6px', border: '1px solid rgba(255, 74, 74, 0.2)' }}>
                    <AlertTriangle size={18} style={{ color: 'var(--color-red)' }} />
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                      <strong>Recomendación:</strong> Por favor, evita realizar ejercicios que carguen directamente esta articulación. Consulta con tu entrenador y busca asesoramiento médico profesional si el dolor persiste.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="form-label">Comentarios o anotaciones generales para tu entrenador:</label>
              <textarea 
                className="form-input"
                rows="3"
                placeholder="Escribe aquí..."
                value={generalComment}
                onChange={(e) => setGeneralComment(e.target.value)}
              />
            </div>
          </div>

          <button onClick={handleFinishWorkout} className="btn btn-primary btn-large" style={{ width: '100%' }}>
            Finalizar y Guardar Entrenamiento
          </button>
        </div>
      )}

      {/* Technique Modal */}
      {showTechniqueModal && (
        <div className="modal-backdrop" onClick={() => setShowTechniqueModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Instrucciones: {activeExDetails?.nombre}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Nivel: {activeExDetails?.nivel} | Grupo muscular: {activeExDetails?.grupoMuscular}
            </p>
            
            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', color: 'var(--color-lime)' }}>Técnica correcta:</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                {activeExDetails?.instrucciones}
              </p>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem', color: 'var(--color-red)' }}>Errores comunes a evitar:</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                {activeExDetails?.erroresFrecuentes}
              </p>
            </div>

            {activeExDetails?.contraindicaciones && (
              <div style={{ background: 'rgba(255, 74, 74, 0.05)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255, 74, 74, 0.2)' }}>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--color-red)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <AlertTriangle size={14} /> Contraindicaciones:
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {activeExDetails.contraindicaciones}
                </p>
              </div>
            )}

            <button onClick={() => setShowTechniqueModal(false)} className="btn btn-secondary" style={{ marginTop: '1.5rem', width: '100%' }}>
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Sustituir Ejercicio Modal */}
      {showSustituirModal && (
        <div className="modal-backdrop" onClick={() => setShowSustituirModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Sustituir Ejercicio</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Selecciona una alternativa biomecánicamente similar recomendada por el sistema:
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {activeExDetails?.alternativas.map(altId => {
                const altEx = EJERCICIOS_BIBLIOTECA.find(e => e.id === altId);
                if (!altEx) return null;
                return (
                  <div key={altId} className="premium-card flex-between" style={{ padding: '1rem', background: 'var(--bg-surface-hover)' }}>
                    <div>
                      <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{altEx.nombre}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Material: {altEx.material} | Nivel: {altEx.nivel}</p>
                    </div>
                    <button onClick={() => sustituirEjercicio(altId)} className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
                      Sustituir
                    </button>
                  </div>
                );
              })}
            </div>

            <button onClick={() => setShowSustituirModal(false)} className="btn btn-secondary" style={{ marginTop: '1.5rem', width: '100%' }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Rest Timer Modal */}
      {isTimerActive && (
        <div className="timer-modal">
          <div className="timer-card" style={{ position: 'relative' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Clock size={20} className="text-teal" />
              Tiempo de Descanso
            </h3>
            
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <svg className="circular-timer-svg">
                <circle className="circular-timer-bg" cx="100" cy="100" r={radius} />
                <circle 
                  className="circular-timer-progress" 
                  cx="100" 
                  cy="100" 
                  r={radius} 
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="timer-text-overlay">
                {timerRemaining}s
              </div>
            </div>

            <div className="timer-controls">
              <button 
                onClick={() => setTimerRemaining(prev => Math.max(0, prev - 15))}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
              >
                -15s
              </button>
              <button 
                onClick={() => setTimerRemaining(prev => prev + 15)}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
              >
                +15s
              </button>
            </div>

            <button 
              onClick={() => { setIsTimerActive(false); setTimerRemaining(0); }} 
              className="btn btn-primary"
              style={{ marginTop: '1.5rem', width: '100%' }}
            >
              Saltar Descanso
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
