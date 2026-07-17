import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  BookOpen, 
  Filter, 
  AlertTriangle, 
  TrendingUp,
  X,
  PlusCircle,
  Check
} from 'lucide-react';

export default function Biblioteca({ 
  ejerciciosList, 
  onCreateCustomExercise 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [muscleFilter, setMuscleFilter] = useState('todos');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states for new exercise
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('Fuerza');
  const [grupoMuscular, setGrupoMuscular] = useState('Pectoral');
  const [material, setMaterial] = useState('Mancuernas');
  const [nivel, setNivel] = useState('Principiante');
  const [instrucciones, setInstrucciones] = useState('');
  const [erroresFrecuentes, setErroresFrecuentes] = useState('');
  const [contraindicaciones, setContraindicaciones] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  // Get unique list of muscles for filters
  const uniqueMuscles = ['todos', ...new Set(ejerciciosList.map(e => e.grupoMuscular.split(' / ')[0]))];

  const filteredExercises = ejerciciosList.filter(ex => {
    const matchesSearch = ex.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ex.categoria.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMuscle = muscleFilter === 'todos' || ex.grupoMuscular.toLowerCase().includes(muscleFilter.toLowerCase());
    return matchesSearch && matchesMuscle;
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !instrucciones.trim()) return;

    const newEx = {
      id: `ex-custom-${Date.now()}`,
      nombre,
      categoria,
      grupoMuscular,
      material,
      nivel,
      instrucciones,
      erroresFrecuentes: erroresFrecuentes || 'Mantener técnica controlada sin impulsos.',
      alternativas: [],
      contraindicaciones
    };

    onCreateCustomExercise(newEx);
    setSuccessMsg(true);
    
    // Reset form fields
    setNombre('');
    setInstrucciones('');
    setErroresFrecuentes('');
    setContraindicaciones('');
    
    setTimeout(() => {
      setSuccessMsg(false);
      setShowAddForm(false);
    }, 2000);
  };

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Biblioteca de Ejercicios</h1>
          <p>Consulta instrucciones técnicas, contraindicaciones y añade variantes personalizadas.</p>
        </div>

        <button onClick={() => setShowAddForm(true)} className="btn btn-primary">
          <PlusCircle size={16} fill="#000" />
          Añadir Ejercicio Personalizado
        </button>
      </div>

      {/* Search and Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 2, minWidth: '280px' }}>
          <input 
            type="text" 
            className="form-input" 
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Buscar por nombre de ejercicio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        </div>

        <select 
          className="form-input" 
          style={{ flex: 1, minWidth: '180px' }}
          value={muscleFilter}
          onChange={(e) => setMuscleFilter(e.target.value)}
        >
          {uniqueMuscles.map(m => (
            <option key={m} value={m}>{m === 'todos' ? 'Todos los músculos' : m}</option>
          ))}
        </select>
      </div>

      {/* Grid of exercises */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {filteredExercises.map(ex => (
          <div key={ex.id} className="premium-card">
            <div className="flex-between" style={{ marginBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem' }}>{ex.nombre}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Categoría: <strong>{ex.categoria}</strong> | Músculos: <strong>{ex.grupoMuscular}</strong>
                </p>
              </div>
              <span className="badge badge-blue">{ex.nivel}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--color-lime)', marginBottom: '0.5rem' }}>Instrucciones Técnicas:</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                  {ex.instrucciones}
                </p>
              </div>

              <div>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--color-red)', marginBottom: '0.5rem' }}>Errores Frecuentes:</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {ex.erroresFrecuentes}
                </p>
              </div>
            </div>

            {ex.contraindicaciones && (
              <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255, 74, 74, 0.03)', padding: '0.5rem', borderRadius: '6px', border: '1px solid rgba(255, 74, 74, 0.1)', marginTop: '1rem', alignItems: 'center' }}>
                <AlertTriangle size={16} style={{ color: 'var(--color-red)' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Contraindicación:</strong> {ex.contraindicaciones}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Custom Exercise Modal Form */}
      {showAddForm && (
        <div className="modal-backdrop" onClick={() => setShowAddForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Añadir Ejercicio</h3>
            
            {successMsg ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <Check size={36} className="text-teal" style={{ marginBottom: '1rem' }} />
                <h4 className="text-teal">¡Ejercicio Creado!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  El nuevo ejercicio ya está disponible en la biblioteca para su uso en rutinas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddSubmit}>
                <div className="form-group">
                  <label className="form-label">Nombre del Ejercicio</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Curl de Bíceps con Polea Baja"
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                    required 
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Categoría</label>
                    <select className="form-input" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                      <option value="Fuerza">Fuerza</option>
                      <option value="Hipertrofia">Hipertrofia</option>
                      <option value="Cardio">Cardio</option>
                      <option value="Movilidad">Movilidad</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Grupo Muscular Principal</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Ej. Bíceps / Core"
                      value={grupoMuscular}
                      onChange={(e) => setGrupoMuscular(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Material Necesario</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Ej. Polea baja, mancuerna"
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Nivel sugerido</label>
                    <select className="form-input" value={nivel} onChange={(e) => setNivel(e.target.value)}>
                      <option value="Principiante">Principiante</option>
                      <option value="Intermedio">Intermedio</option>
                      <option value="Avanzado">Avanzado</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Instrucciones de Ejecución</label>
                  <textarea 
                    className="form-input" 
                    rows="3" 
                    placeholder="Sujeta la barra prono, sube con codos pegados..."
                    value={instrucciones} 
                    onChange={(e) => setInstrucciones(e.target.value)} 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Errores Frecuentes (Opcional)</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Balancear el torso excesivamente"
                    value={erroresFrecuentes} 
                    onChange={(e) => setErroresFrecuentes(e.target.value)} 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Contraindicaciones (Opcional)</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Evitar si hay dolor de muñeca"
                    value={contraindicaciones} 
                    onChange={(e) => setContraindicaciones(e.target.value)} 
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setShowAddForm(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                    Guardar Ejercicio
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
