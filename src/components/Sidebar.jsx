import React from 'react';
import { 
  Dumbbell, 
  Home, 
  Play, 
  Calendar, 
  TrendingUp, 
  User, 
  Users, 
  FolderPlus, 
  BookOpen, 
  Shield, 
  LogOut,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, activeUser, onLogout, onChangeRole }) {
  const getNavLinks = () => {
    if (activeUser.rol === 'deportista') {
      return [
        { id: 'inicio', label: 'Inicio', icon: <Home size={18} /> },
        { id: 'entrenar', label: 'Entrenar', icon: <Play size={18} /> },
        { id: 'mi-plan', label: 'Mi Plan', icon: <Calendar size={18} /> },
        { id: 'progreso', label: 'Progreso', icon: <TrendingUp size={18} /> },
        { id: 'perfil', label: 'Perfil', icon: <User size={18} /> },
      ];
    } else if (activeUser.rol === 'entrenador') {
      return [
        { id: 'entrenador-dashboard', label: 'Dashboard', icon: <Home size={18} /> },
        { id: 'entrenador-clientes', label: 'Clientes', icon: <Users size={18} /> },
        { id: 'entrenador-constructor', label: 'Constructor', icon: <FolderPlus size={18} /> },
        { id: 'entrenador-biblioteca', label: 'Biblioteca', icon: <BookOpen size={18} /> },
      ];
    } else if (activeUser.rol === 'admin') {
      return [
        { id: 'admin-dashboard', label: 'Dashboard General', icon: <Home size={18} /> },
        { id: 'admin-gestion', label: 'Gestión Interna', icon: <Shield size={18} /> }
      ];
    }
    return [];
  };

  const links = getNavLinks();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Dumbbell size={28} />
        <span>ENTRENA-IA</span>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-link ${activeTab === link.id ? 'active' : ''}`}
                onClick={() => setActiveTab(link.id)}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left' }}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <div style={{ marginBottom: '1rem', padding: '0 0.5rem' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Usuario activo:</p>
            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{activeUser.nombre}</p>
            <span className="badge badge-lime" style={{ marginTop: '0.25rem', display: 'inline-block' }}>
              {activeUser.rol.toUpperCase()}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              onClick={() => onChangeRole()}
              className="btn btn-secondary"
              style={{ padding: '0.5rem', fontSize: '0.8rem', width: '100%' }}
            >
              Cambiar Rol / Demo
            </button>
            
            <button
              onClick={onLogout}
              className="btn btn-danger"
              style={{ padding: '0.5rem', fontSize: '0.8rem', width: '100%' }}
            >
              <LogOut size={14} />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </nav>
    </aside>
  );
}
