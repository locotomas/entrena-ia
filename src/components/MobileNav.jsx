import React from 'react';
import { 
  Home, 
  Play, 
  Calendar, 
  TrendingUp, 
  User,
  Users,
  FolderPlus,
  BookOpen,
  Shield
} from 'lucide-react';

export default function MobileNav({ activeTab, setActiveTab, activeUser }) {
  const getNavLinks = () => {
    if (activeUser.rol === 'deportista') {
      return [
        { id: 'inicio', label: 'Inicio', icon: <Home size={20} /> },
        { id: 'entrenar', label: 'Entrenar', icon: <Play size={20} /> },
        { id: 'mi-plan', label: 'Mi Plan', icon: <Calendar size={20} /> },
        { id: 'progreso', label: 'Progreso', icon: <TrendingUp size={20} /> },
        { id: 'perfil', label: 'Perfil', icon: <User size={20} /> },
      ];
    } else if (activeUser.rol === 'entrenador') {
      return [
        { id: 'entrenador-dashboard', label: 'Inicio', icon: <Home size={20} /> },
        { id: 'entrenador-clientes', label: 'Clientes', icon: <Users size={20} /> },
        { id: 'entrenador-constructor', label: 'Constructor', icon: <FolderPlus size={20} /> },
        { id: 'entrenador-biblioteca', label: 'Biblioteca', icon: <BookOpen size={20} /> },
      ];
    } else if (activeUser.rol === 'admin') {
      return [
        { id: 'admin-dashboard', label: 'Inicio', icon: <Home size={20} /> },
        { id: 'admin-gestion', label: 'Gestión', icon: <Shield size={20} /> }
      ];
    }
    return [];
  };

  const links = getNavLinks();

  return (
    <nav className="mobile-nav">
      {links.map((link) => (
        <button
          key={link.id}
          className={`mobile-nav-item ${activeTab === link.id ? 'active' : ''}`}
          onClick={() => setActiveTab(link.id)}
        >
          {link.icon}
          <span>{link.label}</span>
        </button>
      ))}
    </nav>
  );
}
