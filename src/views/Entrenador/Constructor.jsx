import React, { useState } from 'react';
import { 
  FolderPlus, 
  Trash2, 
  Plus, 
  Eye, 
  Save, 
  Search, 
  Play,
  RotateCcw,
  Sparkles,
  Dumbbell
} from 'lucide-react';
import { EJERCICIOS_BIBLIOTECA } from '../../data/mockData';

export default function Constructor({ 
  rutinas, 
  onSaveNewRoutine 
}) {
  const [nombreRutina, setNombreRutina] = useState('');
  const [objetivo, setObjetivo] = useState('Fuerza');
  const [nivel, setNivel] = useState('Principiante');
  const [duracion, setDuracion] = useState(45);
  const [material, setMaterial] = useState('Gimnasio Completo');
  const [descripcion, setDescripcion] = useState('');
  const [calentamiento, setCalentamiento] = useState('5 min de movilidad articular.');
  const [vueltaCalma, setVueltaCalma] = useState('Estiramientos estáticos de los grupos implicados.');

  // Selected exercises inside the constructor
  const [addedExercises, setAddedExercises] = useState([
    { ejercicioId: 'ex-1', series: 3, repeticiones: 5, pesoRecomendado: 40, descanso: 90, rpe: 7 }
  ]);

  // Exercise database lookup states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');

  // Preview state
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const filteredExercises = EJERCICIOS_BIBLIOTECA.filter(ex => {
    const matchesSearch = ex.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ex.grupoMuscular.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'todos' || ex.categoria.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const handleAddExercise = (exId) => {
    setAddedExercises(prev => [
      ...prev,
      { ejercicioId: exId, series: 3, repeticiones: 10, pesoRecomendado: 10, descanso: 60, rpe: 7 }
    ]);
  };

  const handleRemoveExercise = (idx) => {
    setAddedExercises(prev => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateExField = (idx, field, val) => {
    setAddedExercises(prev => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], [field]: val };
      return updated;
    });
  };

  const handleSaveRoutine = (e) => {
    e.preventDefault();
    if (!nombreRutina.trim()) return;
    if (addedExercises.length === 0) return;

    const newRoutine = {
      id: `rutina-custom-${Date.now()}`,
      nombre: nombreRutina,
      objetivo,
      nivel,
      duracionEstimada: parseInt(duracion),
      ejerciciosCount: addedExercises.length,
      materialNecesario: material,
      creador: "Carlos Gómez (Coach)",
      descripcion,
      ejercicios: addedExercises,
      calentamiento,
      vueltaALaCalma: vueltaCalma
    };

    onSaveNewRoutine(newRoutine);

    // Reset Form
    setNombreRutina('');
    setDescripcion('');
    setAddedExercises([{ ejercicioId: 'ex-1', series: 3, repeticiones: 5, pesoRecomendado: 40, descanso: 90, rpe: 7 }]);
  };

  const handleDuplicateTemplate = (routineId) => {
    const original = rutinas.find(r => r.id === routineId);
    if (!original) return;

    setNombreRutina(`${original.nombre} (Copia)`);
    setObjetivo(original.objetivo);
    setNivel(original.nivel);
    setDuracion(original.duracionEstimada);
    setMaterial(original.materialNecesario);
    setDescripcion(original.descripcion);
    setCalentamiento(original.calentamiento || '');
    setVueltaCalma(original.vueltaALaCalma || '');
    setAddedExercises(original.ejercicios.map(ex => ({ ...ex })));
  };

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Constructor de Rutinas</h1>
          <p>Crea plantillas personalizadas o duplica programas existentes.</p>
        </div>
      </div>

      <div className="grid-2col">
        {/* Left Column: Form & Exercises Selected */}
        <form onSubmit={handleSaveRoutine} className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-primary)', padding: '0.5rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>Duplicar de plantilla existente:</span>
            <select 
              className="form-input" 
              style={{ flex: 1, padding: '0.25rem', fontSize: '0.8rem', width: 'auto' }}
              onChange={(e) => handleDuplicateTemplate(e.target.value)}
              defaultValue=""
            >
              <option value="" disabled>Selecciona una rutina de base...</option>
              {rutinas.map(r => (
                <option key={r.id} value={r.id}>{r.nombre}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Nombre del Programa / Rutina</label>
            <input 
              type="text" 
              className="form-input"
              placeholder="Ej. Hipertrofia de Piernas - Avanzado" 
              value={nombreRutina}
              onChange={(e) => setNombreRutina(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Objetivo Principal</label>
              <select className="form-input" value={objetivo} onChange={(e) => setObjetivo(e.target.value)}>
                <option value="Fuerza">Fuerza</option>
                <option value="Aumentar masa muscular">Hipertrofia</option>
                <option value="Perder grasa">Definición / Cardio</option>
                <option value="Mejorar movilidad">Movilidad / Salud</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Nivel Técnico</label>
              <select className="form-input" value={nivel} onChange={(e) => setNivel(e.target.value)}>
                <option value="Principiante">Principiante</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Duración Aprox (minutos)</label>
              <input 
                type="number" 
                className="form-input" 
                value={duracion} 
                onChange={(e) => setDuracion(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Materiales Mínimos</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ej. Barra y mancuernas"
                value={material} 
                onChange={(e) => setMaterial(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Descripción General del Programa</label>
            <textarea 
              className="form-input" 
              rows="2"
              placeholder="Sintetiza de qué trata el programa..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>

          {/* Calentamiento y Cooldown */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Warm-Up (Calentamiento)</label>
              <textarea className="form-input" rows="2" value={calentamiento} onChange={(e) => setCalentamiento(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Cooldown (Vuelta a la calma)</label>
              <textarea className="form-input" rows="2" value={vueltaCalma} onChange={(e) => setVueltaCalma(e.target.value)} />
            </div>
          </div>

          {/* Selected Exercises Table/List */}
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Ejercicios y Cargas Planificadas</h3>

            {addedExercises.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', padding: '1rem' }}>
                Selecciona ejercicios del buscador lateral para estructurar el entrenamiento.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {addedExercises.map((added, idx) => {
                  const dbEx = EJERCICIOS_BIBLIOTECA.find(e => e.id === added.ejercicioId);
                  return (
                    <div key={idx} style={{ background: 'var(--bg-surface-hover)', border: '1px solid var(--border-subtle)', padding: '0.75rem', borderRadius: '8px' }}>
                      <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--color-blue)' }}>EJERCICIO {idx + 1}</span>
                          <strong style={{ fontSize: '0.95rem', display: 'block' }}>{dbEx?.nombre}</strong>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveExercise(idx)} 
                          style={{ background: 'none', border: 'none', color: 'var(--color-red)', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Series</label>
                          <input 
                            type="number" 
                            className="form-input" 
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                            value={added.series}
                            onChange={(e) => handleUpdateExField(idx, 'series', parseInt(e.target.value))}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Reps</label>
                          <input 
                            type="number" 
                            className="form-input" 
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                            value={added.repeticiones}
                            onChange={(e) => handleUpdateExField(idx, 'repeticiones', parseInt(e.target.value))}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Peso (Kg)</label>
                          <input 
                            type="number" 
                            className="form-input" 
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                            value={added.pesoRecomendado}
                            onChange={(e) => handleUpdateExField(idx, 'pesoRecomendado', parseFloat(e.target.value))}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Descanso (s)</label>
                          <input 
                            type="number" 
                            className="form-input" 
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                            value={added.descanso}
                            onChange={(e) => handleUpdateExField(idx, 'descanso', parseInt(e.target.value))}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button 
              type="button" 
              onClick={() => setShowPreviewModal(true)} 
              className="btn btn-secondary" 
              style={{ flex: 1 }}
            >
              <Eye size={16} /> Previsualizar
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
              <Save size={16} /> Guardar plantilla de Rutina
            </button>
          </div>

        </form>

        {/* Right Column: Search Exercise Database */}
        <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Search size={18} className="text-lime" />
            Biblioteca de Ejercicios
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Buscar por grupo muscular o técnica..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            
            <div style={{ display: 'flex', gap: '0.25rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
              {['todos', 'fuerza', 'hipertrofia', 'cardio', 'movilidad'].map(c => (
                <button
                  key={c}
                  type="button"
                  className={`btn ${selectedCategory === c ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', textTransform: 'capitalize' }}
                  onClick={() => setSelectedCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div style={{ maxHeight: '420px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '0.25rem' }}>
            {filteredExercises.map(ex => (
              <div key={ex.id} className="premium-card" style={{ padding: '0.75rem', background: 'var(--bg-surface-hover)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{ex.nombre}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>
                    {ex.grupoMuscular} | {ex.material}
                  </span>
                </div>
                <button 
                  onClick={() => handleAddExercise(ex.id)}
                  className="btn btn-primary btn-icon-only"
                  style={{ width: '28px', height: '28px' }}
                  title="Añadir a la rutina"
                >
                  <Plus size={14} fill="#000" />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Preview Modal */}
      {showPreviewModal && (
        <div className="modal-backdrop" onClick={() => setShowPreviewModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px' }}>
            <span className="badge badge-lime" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>Previsualización del Socio</span>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>{nombreRutina || 'Rutina sin título'}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Objetivo: {objetivo} | Nivel sugerido: {nivel} | Duración: {duracion} min
            </p>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '1rem', border: '1px solid var(--border-subtle)' }}>
              <strong>Instrucciones de calentamiento:</strong> <br />
              {calentamiento}
            </div>

            <div style={{ maxHeight: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: '1rem 0' }}>
              {addedExercises.map((ex, idx) => {
                const dbEx = EJERCICIOS_BIBLIOTECA.find(e => e.id === ex.ejercicioId);
                return (
                  <div key={idx} style={{ padding: '0.5rem', background: 'var(--bg-primary)', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-blue)' }}>Paso {idx+1}</span>
                      <h4 style={{ fontSize: '0.9rem' }}>{dbEx?.nombre}</h4>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>{ex.series} series</strong> x {ex.repeticiones} reps | {ex.pesoRecomendado} Kg
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={() => setShowPreviewModal(false)} className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>
              Cerrar Vista Previa
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
