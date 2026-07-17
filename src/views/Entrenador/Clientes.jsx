import React, { useState } from 'react';
import { 
  Search, 
  User, 
  MessageSquare, 
  Calendar, 
  TrendingUp, 
  Activity, 
  AlertTriangle,
  Send,
  Eye,
  Plus
} from 'lucide-react';

export default function Clientes({ 
  activeUser, 
  usuarios, 
  historial, 
  planificacion, 
  mensajes, 
  rutinas,
  onSendMessage, 
  onAssignRoutine,
  selectedClientFromDb,
  onClearSelectedClient
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterObj, setFilterObj] = useState('todos');
  const [activeDetailClient, setActiveDetailClient] = useState(selectedClientFromDb || null);

  // Message inputs
  const [chatMessage, setChatMessage] = useState('');

  // Assign routine states
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [routineToAssign, setRoutineToAssign] = useState(rutinas[0]?.id || '');
  const [assignDay, setAssignDay] = useState('Lunes');

  // Filter clients assigned to active trainer
  const myClients = usuarios.filter(
    u => u.rol === 'deportista' && u.entrenadorAsignado === activeUser.nombre
  );

  const filteredClients = myClients.filter(c => {
    const matchesSearch = c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesObjective = filterObj === 'todos' || c.objetivoPrincipal === filterObj;
    return matchesSearch && matchesObjective;
  });

  const handleSelectClient = (client) => {
    setActiveDetailClient(client);
    if (onClearSelectedClient) onClearSelectedClient();
  };

  const handleSendText = (e) => {
    e.preventDefault();
    if (!chatMessage.trim() || !activeDetailClient) return;

    onSendMessage(activeDetailClient.id, chatMessage);
    setChatMessage('');
  };

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (!activeDetailClient || !routineToAssign) return;

    onAssignRoutine(activeDetailClient.id, assignDay, routineToAssign);
    setShowAssignModal(false);
  };

  // Get active client chat history
  const activeChat = activeDetailClient 
    ? mensajes.filter(
        m => (m.remitenteId === activeUser.id && m.destinatarioId === activeDetailClient.id) ||
             (m.remitenteId === activeDetailClient.id && m.destinatarioId === activeUser.id)
      ).sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
    : [];

  // Get active client logs
  const activeLogs = activeDetailClient 
    ? historial.filter(log => log.deportistaId === activeDetailClient.id)
    : [];

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {!activeDetailClient ? (
        <>
          <div className="view-header">
            <div className="view-title-section">
              <h1>Tus Clientes</h1>
              <p>Busca deportistas, revisa sus progresos y ajusta su planificación.</p>
            </div>
          </div>

          {/* Search and filter bar */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 2, minWidth: '280px' }}>
              <input 
                type="text" 
                className="form-input" 
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Buscar cliente por nombre o email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            </div>

            <select 
              className="form-input" 
              style={{ flex: 1, minWidth: '180px' }}
              value={filterObj}
              onChange={(e) => setFilterObj(e.target.value)}
            >
              <option value="todos">Todos los objetivos</option>
              <option value="Ganar fuerza">Ganar fuerza</option>
              <option value="Aumentar masa muscular">Masa muscular</option>
              <option value="Perder grasa">Perder grasa</option>
              <option value="Mejorar movilidad">Movilidad</option>
            </select>
          </div>

          {/* Grid of clients */}
          <div className="routine-catalog-grid">
            {filteredClients.map((client) => {
              const clientLogs = historial.filter(l => l.deportistaId === client.id);
              const painLogs = clientLogs.filter(l => l.dolorReported);
              
              return (
                <div key={client.id} className="premium-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                      <span className="badge badge-lime">{client.objetivoPrincipal}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Racha: {client.rachaActual}d
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{client.nombre}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{client.email}</p>

                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span><strong>Nivel:</strong> {client.nivelExperiencia}</span>
                      <span><strong>Ubicación:</strong> {client.lugarEntrenamiento}</span>
                      <span><strong>Completados (Semana):</strong> {client.completadosSemana} / 3</span>
                    </div>

                    {painLogs.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center', background: 'rgba(255, 74, 74, 0.05)', padding: '0.4rem', borderRadius: '6px', border: '1px solid rgba(255, 74, 74, 0.15)', marginBottom: '1rem' }}>
                        <AlertTriangle size={14} style={{ color: 'var(--color-red)' }} />
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-red)', fontWeight: 600 }}>
                          Molestias registradas ({painLogs.length})
                        </span>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => handleSelectClient(client)}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.5rem', fontSize: '0.85rem' }}
                  >
                    <Eye size={14} />
                    Ver Ficha y Seguimiento
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Detailed Client View */
        <div style={{ animation: 'slideIn 0.2s' }}>
          <button 
            onClick={() => setActiveDetailClient(null)} 
            className="btn btn-secondary"
            style={{ marginBottom: '1.5rem', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            ← Volver al listado
          </button>

          <div className="view-header" style={{ margin: 0, paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div className="view-title-section">
              <h1 style={{ fontSize: '2.2rem' }}>{activeDetailClient.nombre}</h1>
              <p>Seguimiento deportivo detallado y comunicación directa.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => setShowAssignModal(true)} className="btn btn-primary">
                <Plus size={16} />
                Asignar Rutina a Calendario
              </button>
            </div>
          </div>

          <div className="grid-2col" style={{ marginTop: '2rem' }}>
            {/* Left Column: Stats, Calendar planning, history logs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div className="premium-card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <TrendingUp size={18} className="text-lime" />
                  Resumen de Adherencia y Planificación
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
                  <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Racha</span>
                    <h4 style={{ fontSize: '1.4rem', color: 'var(--color-lime)' }}>{activeDetailClient.rachaActual} días</h4>
                  </div>
                  <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Sesiones Completas</span>
                    <h4 style={{ fontSize: '1.4rem', color: 'var(--color-teal)' }}>{activeLogs.length}</h4>
                  </div>
                  <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Volumen total</span>
                    <h4 style={{ fontSize: '1.4rem', color: 'var(--color-blue)' }}>{activeLogs.reduce((acc, curr) => acc + curr.volumenTotal, 0)} kg</h4>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Plan Semanal de Entrenamientos:</h4>
                  <div style={{ display: 'flex', gap: '0.25rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map(dia => {
                      const dayPlan = planificacion.find(p => p.deportistaId === activeDetailClient.id && p.dia === dia);
                      const assignedRutina = dayPlan ? rutinas.find(r => r.id === dayPlan.rutinaId) : null;
                      return (
                        <div key={dia} style={{ flex: 1, minWidth: '90px', background: 'var(--bg-primary)', padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--border-subtle)', textAlign: 'center' }}>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block' }}>{dia}</span>
                          <span style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', margin: '0.25rem 0' }}>
                            {assignedRutina ? assignedRutina.nombre.split(' ')[0] : 'Descanso'}
                          </span>
                          {dayPlan && (
                            <span className={`badge status-${dayPlan.estado}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.25rem' }}>
                              {dayPlan.estado}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Logs history */}
              <div className="premium-card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Activity size={18} className="text-teal" />
                  Historial de Entrenamientos Realizados
                </h3>

                {activeLogs.length === 0 ? (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>El socio aún no ha completado entrenamientos estructurados.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {activeLogs.map(log => (
                      <div key={log.id} style={{ padding: '1rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-subtle)', borderRadius: '10px' }}>
                        <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                          <strong style={{ fontSize: '1rem' }}>{log.nombreRutina}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{log.fecha}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          <span>Duración: <strong className="text-lime">{log.duracion} min</strong></span>
                          <span>Volumen: <strong className="text-blue">{log.volumenTotal} kg</strong></span>
                          <span>RPE: <strong style={{ color: log.rpePromedio > 8 ? 'var(--color-red)' : 'var(--color-teal)' }}>{log.rpePromedio} / 10</strong></span>
                        </div>

                        {log.dolorReported && (
                          <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center', background: 'rgba(255, 74, 74, 0.05)', padding: '0.5rem', borderRadius: '6px', border: '1px solid rgba(255, 74, 74, 0.15)', margin: '0.5rem 0' }}>
                            <AlertTriangle size={14} style={{ color: 'var(--color-red)' }} />
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-red)', fontWeight: 600 }}>
                              Molestia reportada en: {log.zonaDolor}
                            </span>
                          </div>
                        )}

                        <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontStyle: 'italic', borderLeft: '2px solid var(--border-strong)', paddingLeft: '0.5rem' }}>
                          "{log.comentario || 'Sin comentarios.'}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Right Column: Profile Cards, Chat Communication */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* User Bio Profile */}
              <div className="premium-card">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={18} className="text-blue" />
                  Ficha Deportiva del Socio
                </h3>

                <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Limitaciones o Molestias Declaradas:</span>
                    <p style={{ fontWeight: 600, color: activeDetailClient.limitaciones ? 'var(--color-red)' : 'var(--text-primary)' }}>
                      {activeDetailClient.limitaciones || 'Ninguna molestia declarada.'}
                    </p>
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Materiales Disponibles:</span>
                    <p style={{ fontWeight: 600 }}>{activeDetailClient.materialDisponible}</p>
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Ejercicios a evitar:</span>
                    <p style={{ fontWeight: 600 }}>{activeDetailClient.evitar || 'Ninguno.'}</p>
                  </div>
                  <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Preferencias declaradas:</span>
                    <p style={{ fontWeight: 600 }}>{activeDetailClient.preferencias || 'Ninguno.'}</p>
                  </div>
                </div>
              </div>

              {/* Chat Inbox */}
              <div className="premium-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MessageSquare size={18} className="text-lime" />
                  Mensajería con {activeDetailClient.nombre.split(' ')[0]}
                </h3>

                <div className="chat-window">
                  <div className="chat-messages">
                    {activeChat.length === 0 ? (
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center', margin: 'auto' }}>
                        No hay mensajes anteriores con este cliente. ¡Envía un mensaje de motivación!
                      </p>
                    ) : (
                      activeChat.map(msg => (
                        <div 
                          key={msg.id} 
                          className={`chat-bubble ${msg.remitenteId === activeUser.id ? 'sent' : 'received'}`}
                        >
                          {msg.texto}
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleSendText} className="chat-input-area">
                    <input 
                      type="text" 
                      className="form-input" 
                      style={{ fontSize: '0.85rem' }}
                      placeholder="Escribe tu mensaje motivacional..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                      <Send size={14} />
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Assign Routine Modal */}
      {showAssignModal && activeDetailClient && (
        <div className="modal-backdrop" onClick={() => setShowAssignModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Asignar Rutina a {activeDetailClient.nombre}</h3>
            
            <form onSubmit={handleAssignSubmit}>
              <div className="form-group">
                <label className="form-label">Selecciona el día de la semana:</label>
                <select 
                  className="form-input"
                  value={assignDay}
                  onChange={(e) => setAssignDay(e.target.value)}
                >
                  <option value="Lunes">Lunes</option>
                  <option value="Martes">Martes</option>
                  <option value="Miércoles">Miércoles</option>
                  <option value="Jueves">Jueves</option>
                  <option value="Viernes">Viernes</option>
                  <option value="Sábado">Sábado</option>
                  <option value="Domingo">Domingo</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Selecciona la plantilla de rutina:</label>
                <select 
                  className="form-input"
                  value={routineToAssign}
                  onChange={(e) => setRoutineToAssign(e.target.value)}
                >
                  {rutinas.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.nombre} ({r.objetivo} | {r.ejerciciosCount} ej.)
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" onClick={() => setShowAssignModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Confirmar asignación
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
