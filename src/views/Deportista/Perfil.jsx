import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Bell, 
  Lock, 
  Share2, 
  FileText, 
  Trash2, 
  Download, 
  AlertTriangle,
  Play,
  Heart,
  ChevronRight,
  ChevronLeft,
  Check
} from 'lucide-react';

export default function Perfil({ 
  activeUser, 
  onUpdateProfile, 
  onDeleteAccount 
}) {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Settings switches
  const [notifications, setNotifications] = useState(activeUser.notificaciones);
  const [privacy, setPrivacy] = useState(activeUser.privacidadCompartir);

  // Onboarding wizard local states
  const [quizObjective, setQuizObjective] = useState(activeUser.objetivoPrincipal);
  const [quizExperience, setQuizExperience] = useState(activeUser.nivelExperiencia);
  const [quizDays, setQuizDays] = useState(activeUser.diasDisponibles);
  const [quizDuration, setQuizDuration] = useState(activeUser.duracionPreferida);
  const [quizPlace, setQuizPlace] = useState(activeUser.lugarEntrenamiento);
  const [quizMaterial, setQuizMaterial] = useState(activeUser.materialDisponible);
  const [quizLimitations, setQuizLimitations] = useState(activeUser.limitaciones || '');
  const [quizAvoid, setQuizAvoid] = useState(activeUser.evitar || '');
  const [quizPreferences, setQuizPreferences] = useState(activeUser.preferencias || '');

  const handleSaveOnboarding = () => {
    const updatedFields = {
      objetivoPrincipal: quizObjective,
      nivelExperiencia: quizExperience,
      diasDisponibles: quizDays,
      duracionPreferida: quizDuration,
      lugarEntrenamiento: quizPlace,
      materialDisponible: quizMaterial,
      limitaciones: quizLimitations,
      evitar: quizAvoid,
      preferencias: quizPreferences,
      notificaciones,
      privacidadCompartir: privacy
    };
    onUpdateProfile(updatedFields);
    setShowOnboarding(false);
    setOnboardingStep(1);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeUser, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `entrena-ia-datos-${activeUser.nombre.replace(/\s+/g, '-').toLowerCase()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Tu Perfil</h1>
          <p>Gestiona tus objetivos de entrenamiento, privacidad y cuestionarios.</p>
        </div>
      </div>

      <div className="grid-2col">
        {/* Left Column: User details and Onboarding trigger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="premium-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ 
                width: '72px', 
                height: '72px', 
                borderRadius: '50%', 
                background: 'var(--bg-surface-hover)', 
                border: '2px solid var(--color-lime)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--color-lime)',
                fontSize: '2rem',
                fontFamily: 'var(--font-title)',
                fontWeight: 700
              }}>
                {activeUser.nombre.charAt(0)}
              </div>
              <div>
                <h2 style={{ fontSize: '1.4rem' }}>{activeUser.nombre}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{activeUser.email}</p>
                <span className="badge badge-lime" style={{ marginTop: '0.5rem', display: 'inline-block' }}>
                  Socio Activo
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Edad:</span>
                <p style={{ fontWeight: 600 }}>{activeUser.edad} años</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Estatura:</span>
                <p style={{ fontWeight: 600 }}>{activeUser.altura} cm</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Peso Inicial:</span>
                <p style={{ fontWeight: 600 }}>{activeUser.peso} kg</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Entrenador:</span>
                <p style={{ fontWeight: 600, color: 'var(--color-blue)' }}>{activeUser.entrenadorAsignado}</p>
              </div>
            </div>

            <button 
              onClick={() => setShowOnboarding(true)} 
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <FileText size={16} />
              Rehacer Onboarding de Personalización
            </button>
          </div>

          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Perfil Deportivo Actual</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div className="flex-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Objetivo Principal:</span>
                <strong className="text-lime">{activeUser.objetivoPrincipal}</strong>
              </div>
              <div className="flex-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Experiencia:</span>
                <strong>{activeUser.nivelExperiencia}</strong>
              </div>
              <div className="flex-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Disponibilidad:</span>
                <strong>{activeUser.diasDisponibles} días / semana</strong>
              </div>
              <div className="flex-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Lugar de Entreno:</span>
                <strong>{activeUser.lugarEntrenamiento}</strong>
              </div>
              <div className="flex-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Equipamiento:</span>
                <strong style={{ maxWidth: '60%', textAlign: 'right' }}>{activeUser.materialDisponible}</strong>
              </div>
              {activeUser.limitaciones && (
                <div style={{ background: 'rgba(255, 74, 74, 0.03)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(255, 74, 74, 0.1)', marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-red)', fontWeight: 600 }}>Limitaciones declaradas:</span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{activeUser.limitaciones}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Preferences, Privacy & Safety */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Settings size={18} className="text-lime" />
              Configuraciones y Privacidad
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="flex-between">
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Notificaciones Push</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Avisos sobre cambios de rutinas o revisiones</p>
                </div>
                <label className="switch-control">
                  <input 
                    type="checkbox" 
                    checked={notifications} 
                    onChange={(e) => {
                      setNotifications(e.target.checked);
                      onUpdateProfile({ notificaciones: e.target.checked });
                    }} 
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>

              <div className="flex-between" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Compartir con Entrenador</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Permitir ver tus registros diarios a {activeUser.entrenadorAsignado}</p>
                </div>
                <label className="switch-control">
                  <input 
                    type="checkbox" 
                    checked={privacy} 
                    onChange={(e) => {
                      setPrivacy(e.target.checked);
                      onUpdateProfile({ privacidadCompartir: e.target.checked });
                    }} 
                  />
                  <span className="switch-slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* GDPR, Export and Delete */}
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lock size={18} className="text-blue" />
              Tus Datos (RGPD)
            </h3>
            
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.4 }}>
              Cumplimos estrictamente con la normativa de privacidad y protección de datos. Tienes derecho a descargar o eliminar tu historial de forma permanente.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={handleExportData} className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }}>
                <Download size={14} />
                Exportar datos JSON
              </button>
              
              <button 
                onClick={() => setShowDeleteConfirm(true)} 
                className="btn btn-danger" 
                style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem', background: 'rgba(255, 74, 74, 0.15)', color: 'var(--color-red)', border: '1px solid rgba(255, 74, 74, 0.2)' }}
              >
                <Trash2 size={14} />
                Eliminar cuenta
              </button>
            </div>
          </div>

          {/* Safety Warning Card */}
          <div className="premium-card" style={{ borderLeft: '4px solid var(--color-red)', background: 'rgba(255, 74, 74, 0.02)' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--color-red)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <AlertTriangle size={16} />
              Aviso Médico y Deportivo
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              ENTRENA-IA es una herramienta para la cuantificación y organización del ejercicio físico. No realiza diagnósticos clínicos, no prescribe tratamientos de rehabilitación física y no sustituye en ningún caso las recomendaciones de un médico, fisioterapeuta o profesional sanitario certificado.
            </p>
          </div>
        </div>
      </div>

      {/* Onboarding Questionnaire Modal */}
      {showOnboarding && (
        <div className="onboarding-backdrop">
          <div className="onboarding-card">
            
            {/* Steps progress indicator */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              <span>Paso {onboardingStep} de 5</span>
              <span>Personalización Inteligente</span>
            </div>
            <div className="onboarding-progress-bar">
              <div className="onboarding-progress-fill" style={{ width: `${(onboardingStep / 5) * 100}%` }}></div>
            </div>

            {/* Step Content */}
            {onboardingStep === 1 && (
              <div style={{ animation: 'slideIn 0.2s' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>¿Cuál es tu objetivo principal?</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  Esto adaptará las cargas sugeridas, el volumen y las proporciones de fuerza/cardio.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { val: 'Ganar fuerza', desc: 'Enfoque en cargas pesadas y adaptaciones neuronales' },
                    { val: 'Aumentar masa muscular', desc: 'Hipertrofia dirigida con volumen medio-alto' },
                    { val: 'Perder grasa', desc: 'Acondicionamiento metabólico e intervalos de intensidad' },
                    { val: 'Mejorar movilidad', desc: 'Restablecer rangos de movimiento y flexibilidad activa' }
                  ].map(opt => (
                    <button
                      key={opt.val}
                      type="button"
                      className={`btn ${quizObjective === opt.val ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ textAlign: 'left', display: 'block', padding: '1rem' }}
                      onClick={() => setQuizObjective(opt.val)}
                    >
                      <strong style={{ display: 'block' }}>{opt.val}</strong>
                      <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {onboardingStep === 2 && (
              <div style={{ animation: 'slideIn 0.2s' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>¿Qué nivel de experiencia tienes?</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  El nivel regula la complejidad técnica de los ejercicios y la fatiga inicial.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { val: 'Principiante', desc: 'Menos de 6 meses entrenando. Foco en técnica básica.' },
                    { val: 'Intermedio', desc: 'De 6 meses a 2 años entrenando. Buen dominio de patrones de movimiento.' },
                    { val: 'Avanzado', desc: 'Más de 2 años de entrenamiento estructurado y cuantificado.' }
                  ].map(opt => (
                    <button
                      key={opt.val}
                      type="button"
                      className={`btn ${quizExperience === opt.val ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ textAlign: 'left', display: 'block', padding: '1rem' }}
                      onClick={() => setQuizExperience(opt.val)}
                    >
                      <strong style={{ display: 'block' }}>{opt.val}</strong>
                      <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {onboardingStep === 3 && (
              <div style={{ animation: 'slideIn 0.2s' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Disponibilidad Semanal</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  ¿Cuántos días a la semana y cuánto tiempo por sesión deseas entrenar?
                </p>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">Días disponibles por semana (1 a 5):</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1, 2, 3, 4, 5].map(d => (
                      <button
                        key={d}
                        type="button"
                        className={`btn ${quizDays === d ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ flex: 1, padding: '0.75rem 0' }}
                        onClick={() => setQuizDays(d)}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Duración preferida por sesión (Minutos):</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[30, 45, 60, 90].map(dur => (
                      <button
                        key={dur}
                        type="button"
                        className={`btn ${quizDuration === dur ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ flex: 1, padding: '0.75rem 0' }}
                        onClick={() => setQuizDuration(dur)}
                      >
                        {dur} min
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {onboardingStep === 4 && (
              <div style={{ animation: 'slideIn 0.2s' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Lugar y Materiales</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  Esto definirá los ejercicios sustitutos y la rutina óptima.
                </p>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">¿Dónde vas a entrenar?</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['Gimnasio', 'Casa', 'Aire libre'].map(p => (
                      <button
                        key={p}
                        type="button"
                        className={`btn ${quizPlace === p ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ flex: 1, padding: '0.75rem 0' }}
                        onClick={() => setQuizPlace(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">¿Qué materiales tienes disponibles?</label>
                  <select 
                    className="form-input"
                    value={quizMaterial}
                    onChange={(e) => setQuizMaterial(e.target.value)}
                  >
                    <option value="Todos los materiales">Gimnasio Completo (Barra, discos, poleas, rack)</option>
                    <option value="Mancuernas y Peso corporal">Solo Mancuernas y Peso Corporal</option>
                    <option value="Peso corporal">Sin material (Solo colchoneta / peso corporal)</option>
                  </select>
                </div>
              </div>
            )}

            {onboardingStep === 5 && (
              <div style={{ animation: 'slideIn 0.2s' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Limitaciones y Molestias</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  Indica cualquier dolor articular, lesión o molestia previa para adaptar el plan de forma preventiva.
                </p>

                <div className="form-group">
                  <label className="form-label">Lesiones o limitaciones declaradas (Opcional):</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Leve molestia en rodilla derecha al flexionar"
                    value={quizLimitations}
                    onChange={(e) => setQuizLimitations(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ejercicios que prefieres evitar (Opcional):</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Sentadilla profunda, press militar"
                    value={quizAvoid}
                    onChange={(e) => setQuizAvoid(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Patrones de ejercicio favoritos (Opcional):</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Ejercicios con barra, peso muerto"
                    value={quizPreferences}
                    onChange={(e) => setQuizPreferences(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem', background: 'rgba(50, 140, 255, 0.05)', borderRadius: '6px', border: '1px solid rgba(50, 140, 255, 0.15)', marginTop: '1rem' }}>
                  <User size={18} className="text-blue" style={{ marginTop: '0.15rem' }} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                    <strong>Revisión Profesional:</strong> Al guardar, estos datos serán notificados a tu entrenador personal para que valide y reestructure tu planificación de forma segura.
                  </p>
                </div>
              </div>
            )}

            {/* Step Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem' }}>
              {onboardingStep > 1 ? (
                <button 
                  type="button" 
                  onClick={() => setOnboardingStep(prev => prev - 1)} 
                  className="btn btn-secondary"
                >
                  <ChevronLeft size={16} />
                  Atrás
                </button>
              ) : (
                <button 
                  type="button" 
                  onClick={() => setShowOnboarding(false)} 
                  className="btn btn-secondary"
                >
                  Cancelar
                </button>
              )}

              {onboardingStep < 5 ? (
                <button 
                  type="button" 
                  onClick={() => setOnboardingStep(prev => prev + 1)} 
                  className="btn btn-primary"
                >
                  Continuar
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  type="button" 
                  onClick={handleSaveOnboarding} 
                  className="btn btn-primary"
                  style={{ background: 'var(--color-teal)', color: '#000000' }}
                >
                  <Check size={16} />
                  Guardar y Revisar
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-backdrop" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--color-red)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertTriangle size={24} />
              Eliminar Cuenta Permanentemente
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              ¿Estás seguro de que deseas eliminar tu cuenta de <strong>ENTRENA-IA</strong>? Esta acción es irreversible, borrará permanentemente todo tu perfil, historial de volumen, progresiones y logs de dolor en el servidor.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setShowDeleteConfirm(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                Cancelar
              </button>
              <button 
                onClick={() => {
                  onDeleteAccount();
                  setShowDeleteConfirm(false);
                }} 
                className="btn btn-danger" 
                style={{ flex: 1 }}
              >
                Sí, eliminar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
