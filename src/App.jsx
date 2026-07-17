import React, { useState, useEffect } from 'react';
import { 
  EJERCICIOS_BIBLIOTECA,
  RUTINAS_DEMO,
  USUARIOS,
  HISTORIAL_ENTRENAMIENTOS,
  MENSAJES,
  PLANIFICACION_SEMANAL,
  SOLICITUDES_CAMBIO,
  PROPUESTAS_IA,
  AUDITORIA_LOGS,
  CONFIGURACION_INICIAL_MARCA
} from './data/mockData';

// View Imports
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import Toast from './components/Toast';
import LoginView from './views/LoginView';

// Deportista Views
import Inicio from './views/Deportista/Inicio';
import Entrenar from './views/Deportista/Entrenar';
import MiPlan from './views/Deportista/MiPlan';
import Progreso from './views/Deportista/Progreso';
import Perfil from './views/Deportista/Perfil';

// Entrenador Views
import TrainerDashboard from './views/Entrenador/Dashboard';
import Clientes from './views/Entrenador/Clientes';
import Constructor from './views/Entrenador/Constructor';
import Biblioteca from './views/Entrenador/Biblioteca';

// Admin Views
import AdminDashboard from './views/Admin/AdminDashboard';

import { Dumbbell, Monitor, Smartphone } from 'lucide-react';

export default function App() {
  // Mock DB State (initialized from localStorage or mockData)
  const [usuarios, setUsuarios] = useState(() => {
    const saved = localStorage.getItem('eia_usuarios');
    return saved ? JSON.parse(saved) : USUARIOS;
  });
  
  const [rutinas, setRutinas] = useState(() => {
    const saved = localStorage.getItem('eia_rutinas');
    return saved ? JSON.parse(saved) : RUTINAS_DEMO;
  });

  const [planificacion, setPlanificacion] = useState(() => {
    const saved = localStorage.getItem('eia_planificacion');
    return saved ? JSON.parse(saved) : PLANIFICACION_SEMANAL;
  });

  const [historial, setHistorial] = useState(() => {
    const saved = localStorage.getItem('eia_historial');
    return saved ? JSON.parse(saved) : HISTORIAL_ENTRENAMIENTOS;
  });

  const [mensajes, setMensajes] = useState(() => {
    const saved = localStorage.getItem('eia_mensajes');
    return saved ? JSON.parse(saved) : MENSAJES;
  });

  const [solicitudesCambio, setSolicitudesCambio] = useState(() => {
    const saved = localStorage.getItem('eia_solicitudes');
    return saved ? JSON.parse(saved) : SOLICITUDES_CAMBIO;
  });

  const [propuestas, setPropuestas] = useState(() => {
    const saved = localStorage.getItem('eia_propuestas');
    return saved ? JSON.parse(saved) : PROPUESTAS_IA;
  });

  const [logsAuditoria, setLogsAuditoria] = useState(() => {
    const saved = localStorage.getItem('eia_logs');
    return saved ? JSON.parse(saved) : AUDITORIA_LOGS;
  });

  const [brandConfig, setBrandConfig] = useState(() => {
    const saved = localStorage.getItem('eia_brand');
    return saved ? JSON.parse(saved) : CONFIGURACION_INICIAL_MARCA;
  });

  const [ejerciciosList, setEjerciciosList] = useState(() => {
    const saved = localStorage.getItem('eia_ejercicios');
    return saved ? JSON.parse(saved) : EJERCICIOS_BIBLIOTECA;
  });

  // App active states
  const [activeUser, setActiveUser] = useState(null);
  const [activeTab, setActiveTab] = useState('inicio');
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [selectedClientForTrainer, setSelectedClientForTrainer] = useState(null);
  const [isMobilePreview, setIsMobilePreview] = useState(false);

  // Toast notifications list
  const [toasts, setToasts] = useState([]);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('eia_usuarios', JSON.stringify(usuarios));
    localStorage.setItem('eia_rutinas', JSON.stringify(rutinas));
    localStorage.setItem('eia_planificacion', JSON.stringify(planificacion));
    localStorage.setItem('eia_historial', JSON.stringify(historial));
    localStorage.setItem('eia_mensajes', JSON.stringify(mensajes));
    localStorage.setItem('eia_solicitudes', JSON.stringify(solicitudesCambio));
    localStorage.setItem('eia_propuestas', JSON.stringify(propuestas));
    localStorage.setItem('eia_logs', JSON.stringify(logsAuditoria));
    localStorage.setItem('eia_brand', JSON.stringify(brandConfig));
    localStorage.setItem('eia_ejercicios', JSON.stringify(ejerciciosList));
  }, [usuarios, rutinas, planificacion, historial, mensajes, solicitudesCambio, propuestas, logsAuditoria, brandConfig, ejerciciosList]);

  // Inject Accent Color dynamically
  useEffect(() => {
    document.documentElement.style.setProperty('--color-lime', brandConfig.colorPrincipal);
  }, [brandConfig.colorPrincipal]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Add Log Entry
  const addAuditLog = (rol, action) => {
    setLogsAuditoria(prev => [
      { fecha: new Date().toISOString(), rol, action },
      ...prev
    ]);
  };

  // Auth Handlers
  const handleLogin = (user) => {
    setActiveUser(user);
    addAuditLog(user.rol, `Inicio de sesión exitoso: ${user.nombre}`);
    
    // Set initial tab based on role
    if (user.rol === 'deportista') {
      setActiveTab('inicio');
    } else if (user.rol === 'entrenador') {
      setActiveTab('entrenador-dashboard');
    } else {
      setActiveTab('admin-dashboard');
    }
    addToast(`¡Bienvenido de nuevo, ${user.nombre.split(' ')[0]}!`, 'success');
  };

  const handleLogout = () => {
    if (activeUser) {
      addAuditLog(activeUser.rol, `Cierre de sesión: ${activeUser.nombre}`);
    }
    setActiveUser(null);
    setActiveWorkout(null);
    setSelectedClientForTrainer(null);
    addToast('Sesión cerrada correctamente.', 'info');
  };

  const handleForceChangeRole = () => {
    handleLogout();
  };

  // Deportista Actions
  const handleStartWorkout = (routine) => {
    setActiveWorkout(routine);
    setActiveTab('entrenar');
    addAuditLog('deportista', `Comenzó entrenamiento: ${routine.nombre}`);
    addToast(`Iniciando rutina: ${routine.nombre}. ¡A entrenar!`, 'info');
  };

  const handleSaveWorkout = (finalLog) => {
    setHistorial(prev => [finalLog, ...prev]);
    
    // Update plan completion status for today
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const currentDayName = days[new Date().getDay()];

    setPlanificacion(prev => prev.map(p => {
      if (p.deportistaId === activeUser.id && p.rutinaId === finalLog.rutinaId && p.estado === 'pendiente') {
        return { ...p, estado: 'completada' };
      }
      return p;
    }));

    // Update athlete streak & weekly completions
    setUsuarios(prev => prev.map(u => {
      if (u.id === activeUser.id) {
        return {
          ...u,
          rachaActual: u.rachaActual + 1,
          completadosSemana: u.completadosSemana + 1
        };
      }
      return u;
    }));

    // Sync activeUser profile updates in UI
    setActiveUser(prev => ({
      ...prev,
      rachaActual: prev.rachaActual + 1,
      completadosSemana: prev.completadosSemana + 1
    }));

    addAuditLog('deportista', `Finalizó y cuantificó entreno: ${finalLog.nombreRutina} | Vol: ${finalLog.volumenTotal} kg`);
    setActiveWorkout(null);
    setActiveTab('inicio');
    addToast('¡Entrenamiento registrado y guardado con éxito! 💪', 'success');
  };

  const handleCancelWorkout = () => {
    addAuditLog('deportista', `Canceló entrenamiento activo`);
    setActiveWorkout(null);
    setActiveTab('inicio');
    addToast('Entrenamiento cancelado.', 'info');
  };

  const handleUpdateEnergy = (newVal) => {
    let recov = 'Bueno';
    if (newVal >= 9) recov = 'Excelente';
    else if (newVal <= 5) recov = 'Fatigado';

    setUsuarios(prev => prev.map(u => {
      if (u.id === activeUser.id) {
        return { ...u, nivelEnergia: newVal, estadoRecuperacion: recov };
      }
      return u;
    }));

    setActiveUser(prev => ({
      ...prev,
      nivelEnergia: newVal,
      estadoRecuperacion: recov
    }));

    addAuditLog('deportista', `Actualizó nivel de energía a ${newVal}`);
  };

  const handleRescheduleSession = (oldDay, newDay) => {
    setPlanificacion(prev => prev.map(p => {
      if (p.deportistaId === activeUser.id && p.dia === oldDay) {
        return { ...p, dia: newDay };
      }
      return p;
    }));
    addAuditLog('deportista', `Reprogramó sesión de ${oldDay} a ${newDay}`);
    addToast(`Sesión reprogramada correctamente para el ${newDay}.`, 'success');
  };

  const handleRequestChange = (text) => {
    const newRequest = {
      id: `sol-${Date.now()}`,
      deportistaId: activeUser.id,
      motivo: text,
      fecha: new Date().toISOString(),
      estado: 'pendiente'
    };
    setSolicitudesCambio(prev => [newRequest, ...prev]);
    addAuditLog('deportista', `Solicitó cambio de rutina al entrenador`);
  };

  const handleRegisterWeight = (w) => {
    setUsuarios(prev => prev.map(u => {
      if (u.id === activeUser.id) {
        return { ...u, peso: w };
      }
      return u;
    }));
    setActiveUser(prev => ({ ...prev, peso: w }));
    addAuditLog('deportista', `Registró nuevo peso corporal: ${w} kg`);
  };

  const handleUpdateProfile = (fields) => {
    setUsuarios(prev => prev.map(u => {
      if (u.id === activeUser.id) {
        return { ...u, ...fields };
      }
      return u;
    }));
    setActiveUser(prev => ({ ...prev, ...fields }));
    addAuditLog('deportista', `Actualizó datos de Onboarding / Perfil`);
    addToast('¡Perfil y Onboarding actualizados con éxito!', 'success');
  };

  const handleDeleteAccount = () => {
    addAuditLog('deportista', `Cuenta eliminada por el usuario: ${activeUser.nombre}`);
    setUsuarios(prev => prev.filter(u => u.id !== activeUser.id));
    setActiveUser(null);
    setActiveWorkout(null);
    addToast('Cuenta eliminada permanentemente de la plataforma.', 'info');
  };

  // Trainer Actions
  const handleSendMessage = (clientId, text) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      remitenteId: activeUser.id,
      destinatarioId: clientId,
      texto: text,
      fecha: new Date().toISOString()
    };
    setMensajes(prev => [...prev, newMsg]);
    addAuditLog('entrenador', `Envió mensaje a deportista ${clientId}`);
  };

  const handleAssignRoutine = (clientId, day, routineId) => {
    // Delete any existing schedule for that day first to avoid double entries
    setPlanificacion(prev => {
      const filtered = prev.filter(p => !(p.deportistaId === clientId && p.dia === day));
      return [
        ...filtered,
        { deportistaId: clientId, dia: day, rutinaId: routineId, estado: 'pendiente' }
      ];
    });

    // Notify user via message
    const routineObj = rutinas.find(r => r.id === routineId);
    const newMsg = {
      id: `msg-${Date.now()}`,
      remitenteId: activeUser.id,
      destinatarioId: clientId,
      texto: `Te he asignado la rutina '${routineObj?.nombre}' para el día ${day}. ¡A por ello!`,
      fecha: new Date().toISOString()
    };
    setMensajes(prev => [...prev, newMsg]);

    addAuditLog('entrenador', `Asignó rutina ${routineId} al deportista ${clientId} para el ${day}`);
    addToast('Rutina asignada correctamente.', 'success');
  };

  const handleSaveNewRoutine = (routine) => {
    setRutinas(prev => [routine, ...prev]);
    addAuditLog('entrenador', `Creó una nueva rutina: ${routine.nombre}`);
    addToast(`Rutina '${routine.nombre}' guardada en plantillas.`, 'success');
  };

  const handleCreateCustomExercise = (ex) => {
    setEjerciciosList(prev => [...prev, ex]);
    addAuditLog('entrenador', `Creó un ejercicio personalizado: ${ex.nombre}`);
    addToast(`Ejercicio '${ex.nombre}' añadido a la biblioteca.`, 'success');
  };

  // AI Assistant Suggestion Approvals
  const handleApprovePropuesta = (propId) => {
    const prop = propuestas.find(p => p.id === propId);
    if (!prop) return;

    // Apply change based on type
    if (prop.cambioDetallado.tipo === 'sustitucion') {
      const { ejercicioOriginalId, ejercicioNuevoId, series, reps, peso } = prop.cambioDetallado;
      
      // Update the athlete's routine exercise
      setRutinas(prev => prev.map(r => {
        if (r.id === prop.rutinaId) {
          const exercises = r.ejercicios.map(ex => {
            if (ex.ejercicioId === ejercicioOriginalId) {
              return {
                ...ex,
                ejercicioId: ejercicioNuevoId,
                series,
                repeticiones: reps,
                pesoRecomendado: peso
              };
            }
            return ex;
          });
          return { ...r, ejercicios: exercises };
        }
        return r;
      }));

    } else if (prop.cambioDetallado.tipo === 'modificacion_carga') {
      const { ejercicioOriginalId, nuevoPeso } = prop.cambioDetallado;
      
      // Update target weight inside the routine template
      setRutinas(prev => prev.map(r => {
        if (r.id === prop.rutinaId) {
          const exercises = r.ejercicios.map(ex => {
            if (ex.ejercicioId === ejercicioOriginalId) {
              return { ...ex, pesoRecomendado: nuevoPeso };
            }
            return ex;
          });
          return { ...r, ejercicios: exercises };
        }
        return r;
      }));
    }

    // Set proposal as approved
    setPropuestas(prev => prev.map(p => p.id === propId ? { ...p, estado: 'aprobada' } : p));
    
    // Resolve associated coach solicitudes
    setSolicitudesCambio(prev => prev.map(s => s.deportistaId === prop.deportistaId ? { ...s, estado: 'completada' } : s));

    addAuditLog('entrenador', `Aprobó propuesta de IA ${propId} para deportista ${prop.deportistaId}`);
    addToast('Propuesta de IA aprobada y aplicada a la planificación del deportista.', 'success');
  };

  const handleRejectPropuesta = (propId) => {
    setPropuestas(prev => prev.map(p => p.id === propId ? { ...p, estado: 'rechazada' } : p));
    addAuditLog('entrenador', `Rechazó propuesta de IA ${propId}`);
    addToast('Propuesta de IA descartada.', 'info');
  };

  // Admin Actions
  const handleUpdateBrand = (config) => {
    setBrandConfig(prev => ({ ...prev, ...config }));
    addAuditLog('admin', `Actualizó configuración de marca: ${config.nombreComercial}`);
  };

  const handleAddUser = (userObj) => {
    setUsuarios(prev => [...prev, userObj]);
    addAuditLog('admin', `Dio de alta un nuevo usuario: ${userObj.nombre} (${userObj.rol})`);
    addToast(`Usuario '${userObj.nombre}' registrado con éxito.`, 'success');
  };

  const handleDeleteUser = (userId) => {
    const user = usuarios.find(u => u.id === userId);
    setUsuarios(prev => prev.filter(u => u.id !== userId));
    addAuditLog('admin', `Dio de baja al usuario: ${user?.nombre}`);
    addToast(`Usuario '${user?.nombre}' dado de baja del centro.`, 'info');
  };

  // Render View Helper
  const renderViewContent = () => {
    if (!activeUser) return null;

    switch (activeTab) {
      // Deportista Tabs
      case 'inicio':
        return (
          <Inicio 
            activeUser={activeUser}
            rutinas={rutinas}
            planificacion={planificacion}
            historial={historial}
            onStartWorkout={handleStartWorkout}
            onUpdateEnergy={handleUpdateEnergy}
          />
        );
      case 'entrenar':
        return (
          <Entrenar 
            activeWorkout={activeWorkout}
            onSaveWorkout={handleSaveWorkout}
            onCancelWorkout={handleCancelWorkout}
          />
        );
      case 'mi-plan':
        return (
          <MiPlan 
            activeUser={activeUser}
            rutinas={rutinas}
            planificacion={planificacion}
            onStartWorkout={handleStartWorkout}
            onRescheduleSession={handleRescheduleSession}
            onRequestChange={handleRequestChange}
          />
        );
      case 'progreso':
        return (
          <Progreso 
            activeUser={activeUser}
            historial={historial}
            onRegisterWeight={handleRegisterWeight}
          />
        );
      case 'perfil':
        return (
          <Perfil 
            activeUser={activeUser}
            onUpdateProfile={handleUpdateProfile}
            onDeleteAccount={handleDeleteAccount}
          />
        );

      // Entrenador Tabs
      case 'entrenador-dashboard':
        return (
          <TrainerDashboard 
            activeUser={activeUser}
            usuarios={usuarios}
            historial={historial}
            propuestas={propuestas}
            solicitudesCambio={solicitudesCambio}
            onApprovePropuesta={handleApprovePropuesta}
            onRejectPropuesta={handleRejectPropuesta}
            setActiveTab={setActiveTab}
            setSelectedClient={setSelectedClientForTrainer}
          />
        );
      case 'entrenador-clientes':
        return (
          <Clientes 
            activeUser={activeUser}
            usuarios={usuarios}
            historial={historial}
            planificacion={planificacion}
            mensajes={mensajes}
            rutinas={rutinas}
            onSendMessage={handleSendMessage}
            onAssignRoutine={handleAssignRoutine}
            selectedClientFromDb={selectedClientForTrainer}
            onClearSelectedClient={() => setSelectedClientForTrainer(null)}
          />
        );
      case 'entrenador-constructor':
        return (
          <Constructor 
            rutinas={rutinas}
            onSaveNewRoutine={handleSaveNewRoutine}
          />
        );
      case 'entrenador-biblioteca':
        return (
          <Biblioteca 
            ejerciciosList={ejerciciosList}
            onCreateCustomExercise={handleCreateCustomExercise}
          />
        );

      // Admin Tabs
      case 'admin-dashboard':
        return (
          <AdminDashboard 
            usuarios={usuarios}
            historial={historial}
            logsAuditoria={logsAuditoria}
            brandConfig={brandConfig}
            onUpdateBrand={handleUpdateBrand}
            onAddUser={handleAddUser}
            onDeleteUser={handleDeleteUser}
          />
        );
      case 'admin-gestion':
        return (
          <div className="premium-card">
            <h2 style={{ marginBottom: '1rem' }}>Gestión Interna del Centro</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Configuración de políticas del gimnasio y planes SaaS.</p>
            <div className="brand-config-bar" style={{ padding: '2rem' }}>
              <h3>Planes Activos: 3 Entrenadores | 100 Socios</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Licencia de uso Premium otorgada a {brandConfig.nombreComercial}.</p>
            </div>
          </div>
        );
      default:
        return <div>Vista no encontrada.</div>;
    }
  };

  return (
    <div className={`app-container ${isMobilePreview ? 'mobile-mockup-mode' : ''}`} style={{ width: '100%' }}>
      
      {/* Toast Notification Container */}
      <div className="toast-container">
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
        ))}
      </div>

      {/* Floating Responsive Switcher (for prototyping preview) */}
      <div className="responsive-device-toggle">
        <button 
          onClick={() => setIsMobilePreview(false)}
          className={`device-btn ${!isMobilePreview ? 'active' : ''}`}
        >
          <Monitor size={14} />
          Escritorio
        </button>
        <button 
          onClick={() => setIsMobilePreview(true)}
          className={`device-btn ${isMobilePreview ? 'active' : ''}`}
        >
          <Smartphone size={14} />
          Móvil
        </button>
      </div>

      {!activeUser ? (
        <LoginView onLogin={handleLogin} usuarios={usuarios} />
      ) : (
        /* Logged In Workspace */
        <div style={{ display: 'flex', width: '100%' }}>
          {isMobilePreview ? (
            /* Renders inside a mockup container for testing responsive looks */
            <div style={{ width: '100%', padding: '2rem 0', background: '#050605', display: 'flex', justifyContent: 'center' }}>
              <div className="mobile-mockup-wrapper">
                <main className="main-content" style={{ margin: 0, padding: '1rem', minHeight: 'calc(880px - 24px)' }}>
                  {renderViewContent()}
                </main>
                <MobileNav 
                  activeTab={activeTab} 
                  setActiveTab={setActiveTab} 
                  activeUser={activeUser} 
                />
              </div>
            </div>
          ) : (
            /* Full Desktop/Standard layout */
            <>
              <Sidebar 
                activeTab={activeTab} 
                setActiveTab={setActiveTab} 
                activeUser={activeUser} 
                onLogout={handleLogout}
                onChangeRole={handleForceChangeRole}
              />
              
              <main className="main-content">
                {renderViewContent()}
              </main>

              {/* Renders bottom nav on real window resize mobile sizes */}
              <MobileNav 
                activeTab={activeTab} 
                setActiveTab={setActiveTab} 
                activeUser={activeUser} 
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}
