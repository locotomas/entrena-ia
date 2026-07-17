import React, { useState } from 'react';
import { 
  Users, 
  Settings, 
  Activity, 
  ShieldAlert, 
  Palette, 
  Download, 
  UserPlus, 
  Trash2,
  CheckCircle,
  AlertOctagon
} from 'lucide-react';

export default function AdminDashboard({ 
  usuarios, 
  historial, 
  logsAuditoria, 
  brandConfig, 
  onUpdateBrand, 
  onAddUser, 
  onDeleteUser 
}) {
  const [gymName, setGymName] = useState(brandConfig.nombreComercial);
  const [accentColor, setAccentColor] = useState(brandConfig.colorPrincipal);
  const [brandSuccess, setBrandSuccess] = useState(false);

  // New user form states
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserNombre, setNewUserNombre] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRol, setNewUserRol] = useState('deportista');
  const [userSuccess, setUserSuccess] = useState(false);

  const coachesCount = usuarios.filter(u => u.rol === 'entrenador').length;
  const clientsCount = usuarios.filter(u => u.rol === 'deportista').length;

  const handleUpdateBrand = (e) => {
    e.preventDefault();
    onUpdateBrand({
      nombreComercial: gymName,
      colorPrincipal: accentColor
    });
    setBrandSuccess(true);
    setTimeout(() => setBrandSuccess(false), 2000);
  };

  const handleAddUserSubmit = (e) => {
    e.preventDefault();
    if (!newUserNombre.trim() || !newUserEmail.trim()) return;

    const userObj = {
      id: `${newUserRol}-${Date.now()}`,
      nombre: newUserNombre,
      email: newUserEmail,
      rol: newUserRol,
      // Default fields
      edad: 30,
      altura: 175,
      peso: 75,
      objetivoPrincipal: "Salud general",
      nivelExperiencia: "Principiante",
      diasDisponibles: 3,
      duracionPreferida: 45,
      lugarEntrenamiento: "Gimnasio",
      materialDisponible: "Todos los materiales",
      entrenadorAsignado: "Carlos Gómez",
      notificaciones: true,
      privacidadCompartir: true,
      rachaActual: 0,
      completadosSemana: 0,
      nivelEnergia: 7,
      estadoRecuperacion: "Bueno",
      mensajeEntrenador: "¡Bienvenido a ENTRENA-IA! Planificaremos tu primera rutina en breve.",
      rutinaAsignadaId: "rutina-4"
    };

    onAddUser(userObj);
    setUserSuccess(true);
    setNewUserNombre('');
    setNewUserEmail('');
    setTimeout(() => {
      setUserSuccess(false);
      setShowAddUserModal(false);
    }, 2000);
  };

  // Export Auditoría logs
  const handleExportAuditLogs = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logsAuditoria, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `entrena-ia-auditoria-logs.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Consola del Administrador (SaaS)</h1>
          <p>Supervisa la actividad general, configura la marca del gimnasio y gestiona las altas y bajas.</p>
        </div>

        <button onClick={() => setShowAddUserModal(true)} className="btn btn-primary">
          <UserPlus size={16} fill="#000" />
          Registrar Nuevo Socio / Coach
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(200, 255, 0, 0.1)' }}>
            <Users size={20} className="text-lime" />
          </div>
          <div className="kpi-info">
            <h3>{clientsCount}</h3>
            <p>Socios Registrados</p>
          </div>
        </div>

        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(50, 140, 255, 0.1)' }}>
            <Users size={20} className="text-blue" />
          </div>
          <div className="kpi-info">
            <h3>{coachesCount}</h3>
            <p>Entrenadores Activos</p>
          </div>
        </div>

        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(24, 215, 176, 0.1)' }}>
            <Activity size={20} className="text-teal" />
          </div>
          <div className="kpi-info">
            <h3>{historial.length}</h3>
            <p>Sesiones Totales Registradas</p>
          </div>
        </div>
      </div>

      <div className="grid-2col">
        {/* Left Column: Gym custom brand colors & socio management */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Tenant custom branding */}
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Palette size={18} className="text-lime" />
              Configuración de Marca (Multi-Tenant SaaS)
            </h3>

            <form onSubmit={handleUpdateBrand}>
              <div className="form-group">
                <label className="form-label">Nombre Comercial del Centro:</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={gymName} 
                  onChange={(e) => setGymName(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Color de Acento de la Interfaz (Vista Previa en Tiempo Real):</label>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    className="form-input" 
                    style={{ width: '60px', height: '40px', padding: '0.2rem', cursor: 'pointer' }}
                    value={accentColor} 
                    onChange={(e) => setAccentColor(e.target.value)} 
                  />
                  <div className="brand-config-bar" style={{ flex: 1, padding: '0.5rem 1rem' }}>
                    <span style={{ fontSize: '0.85rem' }}>Color activo: <strong>{accentColor}</strong></span>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: accentColor, border: '1px solid #fff' }}></div>
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                Guardar y Aplicar Cambios Corporativos
              </button>
              {brandSuccess && (
                <p style={{ fontSize: '0.8rem', color: 'var(--color-teal)', textAlign: 'center', marginTop: '0.5rem' }}>
                  ¡Configuración de marca guardada en el sistema!
                </p>
              )}
            </form>
          </div>

          {/* Socio management list */}
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={18} className="text-blue" />
              Directorio de Personal y Socios
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.25rem' }}>
              {usuarios.map(u => (
                <div key={u.id} className="flex-between" style={{ padding: '0.75rem', background: 'var(--bg-surface-hover)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <div>
                    <strong style={{ fontSize: '0.9rem' }}>{u.nombre}</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>
                      {u.email} | Rol: <strong style={{ textTransform: 'capitalize' }}>{u.rol}</strong>
                    </span>
                  </div>
                  {u.rol !== 'admin' && (
                    <button 
                      onClick={() => onDeleteUser(u.id)}
                      className="btn btn-danger btn-icon-only"
                      style={{ width: '28px', height: '28px', background: 'none', border: 'none', color: 'var(--color-red)' }}
                      title="Dar de baja"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Audits & Security (GDPR logs) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={18} className="text-teal" />
              Registro de Actividad y Cumplimiento RGPD
            </h3>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.4 }}>
              Historial de auditoría para el cumplimiento del Reglamento General de Protección de Datos. Todos los accesos de datos y registros se graban de forma inmutable.
            </p>

            <button onClick={handleExportAuditLogs} className="btn btn-secondary" style={{ width: '100%', marginBottom: '1.5rem' }}>
              <Download size={16} />
              Exportar Registro de Auditoría (JSON)
            </button>

            <div style={{ maxHeight: '250px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '0.5rem' }}>
              {logsAuditoria.map((log, idx) => (
                <div key={idx} style={{ fontSize: '0.75rem', padding: '0.5rem', background: 'var(--bg-primary)', borderRadius: '4px', borderLeft: '3px solid var(--color-blue)' }}>
                  <div className="flex-between" style={{ color: 'var(--text-secondary)', marginBottom: '0.15rem' }}>
                    <span>{new Date(log.fecha).toLocaleString()}</span>
                    <span style={{ textTransform: 'uppercase', fontWeight: 700 }}>{log.rol}</span>
                  </div>
                  <p style={{ color: 'var(--text-primary)' }}>{log.accion}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="premium-card" style={{ borderLeft: '4px solid var(--color-warning)', background: 'rgba(255, 176, 0, 0.02)' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--color-warning)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <AlertOctagon size={16} /> Limitaciones SaaS Activas
            </h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.3 }}>
              Este panel de administración gestiona la facturación simulada y las cuotas del gimnasio. Para la integración de pasarelas de pago reales (Stripe) y automatizaciones de correo, contacta al administrador de infraestructura.
            </p>
          </div>

        </div>
      </div>

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="modal-backdrop" onClick={() => setShowAddUserModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Alta de Nuevo Usuario</h3>

            {userSuccess ? (
              <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                <CheckCircle size={36} className="text-teal" style={{ marginBottom: '1rem' }} />
                <h4 className="text-teal">¡Usuario Creado!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  El nuevo socio o coach ya puede iniciar sesión con su email asignado.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddUserSubmit}>
                <div className="form-group">
                  <label className="form-label">Nombre Completo</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Ej. Paula Badosa"
                    value={newUserNombre}
                    onChange={(e) => setNewUserNombre(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Correo Electrónico</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    placeholder="paula@entrena.ia"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rol del Usuario</label>
                  <select 
                    className="form-input"
                    value={newUserRol}
                    onChange={(e) => setNewUserRol(e.target.value)}
                  >
                    <option value="deportista">Deportista / Socio</option>
                    <option value="entrenador">Entrenador Personal</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setShowAddUserModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    Confirmar Alta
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
