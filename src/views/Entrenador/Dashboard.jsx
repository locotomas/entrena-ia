import React from 'react';
import { 
  Users, 
  CheckSquare, 
  AlertTriangle, 
  MessageSquare, 
  ArrowRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import AIAssistant from '../../components/AIAssistant';

export default function Dashboard({ 
  activeUser, 
  usuarios, 
  historial, 
  propuestas, 
  solicitudesCambio,
  onApprovePropuesta, 
  onRejectPropuesta,
  setActiveTab,
  setSelectedClient
}) {
  // Find clients assigned to this trainer
  const myClients = usuarios.filter(u => u.rol === 'deportista' && u.entrenadorAsignado === activeUser.nombre);
  
  // Completed workouts today count (just mock or count from logs)
  const completedToday = historial.filter(log => {
    const isClient = myClients.some(c => c.id === log.deportistaId);
    const isToday = log.fecha === new Date().toISOString().split('T')[0];
    return isClient; // count completed logs for trainer's clients
  }).length;

  // Find clients with low adherence (< 50% workouts completed in week)
  const lowAdherenceClients = myClients.filter(c => c.completadosSemana < 2);

  // Find pain alerts in logs
  const painAlerts = historial.filter(log => {
    const isClient = myClients.some(c => c.id === log.deportistaId);
    return isClient && log.dolorReported;
  });

  const handleOpenClient = (client) => {
    setSelectedClient(client);
    setActiveTab('entrenador-clientes');
  };

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Panel del Entrenador: {activeUser.nombre} 🏋️‍♂️</h1>
          <p>Supervisa la adherencia, responde alertas y gestiona progresiones de tus deportistas.</p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-grid">
        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(200, 255, 0, 0.1)' }}>
            <Users size={20} className="text-lime" />
          </div>
          <div className="kpi-info">
            <h3>{myClients.length}</h3>
            <p>Clientes Activos</p>
          </div>
        </div>

        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(24, 215, 176, 0.1)' }}>
            <CheckSquare size={20} className="text-teal" />
          </div>
          <div className="kpi-info">
            <h3>{completedToday}</h3>
            <p>Completados Hoy</p>
          </div>
        </div>

        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(255, 74, 74, 0.1)' }}>
            <AlertTriangle size={20} style={{ color: 'var(--color-red)' }} />
          </div>
          <div className="kpi-info">
            <h3>{painAlerts.length}</h3>
            <p>Alertas de Molestias</p>
          </div>
        </div>
      </div>

      {/* AI Assistant Row */}
      <AIAssistant 
        propuestas={propuestas} 
        onApprove={onApprovePropuesta} 
        onReject={onRejectPropuesta} 
        activeTrainerId={activeUser.id}
      />

      <div className="grid-2col" style={{ marginTop: '2rem' }}>
        {/* Left Column: Alertas y Solicitudes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Alertas de dolor */}
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-red)' }}>
              <AlertTriangle size={18} />
              Alertas de Dolor o Molestias Recientes
            </h3>

            {painAlerts.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Ningún cliente ha reportado molestias recientemente. ¡Todo en orden!</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {painAlerts.map(alert => {
                  const client = myClients.find(c => c.id === alert.deportistaId);
                  return (
                    <div key={alert.id} style={{ padding: '0.75rem', background: 'rgba(255, 74, 74, 0.03)', border: '1px solid rgba(255, 74, 74, 0.15)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{client?.nombre || 'Socio'}</h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          Molestia en: <strong>{alert.zonaDolor}</strong> | Sesión: {alert.nombreRutina} ({alert.fecha})
                        </p>
                        <p style={{ fontSize: '0.8rem', fontStyle: 'italic', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                          "{alert.comentario}"
                        </p>
                      </div>
                      <button 
                        onClick={() => handleOpenClient(client)}
                        className="btn btn-secondary" 
                        style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem' }}
                      >
                        Ajustar Plan
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Solicitudes de cambio */}
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-blue)' }}>
              <MessageSquare size={18} />
              Solicitudes de Cambio Recibidas
            </h3>

            {solicitudesCambio.filter(s => s.estado === 'pendiente').length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No hay solicitudes de reprogramación o cambio de rutina pendientes.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {solicitudesCambio.filter(s => s.estado === 'pendiente').map(sol => {
                  const client = myClients.find(c => c.id === sol.deportistaId);
                  return (
                    <div key={sol.id} style={{ padding: '0.75rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}>
                      <div className="flex-between" style={{ marginBottom: '0.25rem' }}>
                        <strong style={{ fontSize: '0.9rem' }}>{client?.nombre}</strong>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Pendiente</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        "{sol.motivo}"
                      </p>
                      <button 
                        onClick={() => handleOpenClient(client)}
                        className="btn btn-primary" 
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', marginTop: '0.75rem' }}
                      >
                        Responder y Reasignar
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Clientes con baja adherencia */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={18} className="text-lime" />
              Baja Adherencia Semanal
            </h3>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Alertas automáticas de clientes que han completado menos de 2 entrenamientos planeados esta semana:
            </p>

            {lowAdherenceClients.length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>¡Felicidades! Todos tus clientes están al día.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {lowAdherenceClients.map(client => (
                  <div key={client.id} className="flex-between" style={{ padding: '0.75rem', background: 'var(--bg-surface-hover)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem', display: 'block' }}>{client.nombre}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-red)' }}>
                        Solo {client.completadosSemana} completados esta semana
                      </span>
                    </div>
                    <button 
                      onClick={() => handleOpenClient(client)}
                      className="btn btn-secondary btn-icon-only"
                      style={{ width: '32px', height: '32px' }}
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
