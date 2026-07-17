import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} className="text-teal" />;
      case 'error':
        return <AlertTriangle size={18} style={{ color: 'var(--color-red)' }} />;
      case 'info':
      default:
        return <Info size={18} className="text-blue" />;
    }
  };

  return (
    <div className={`toast ${type === 'error' ? 'toast-error' : type === 'info' ? 'toast-info' : ''}`}>
      {getIcon()}
      <span style={{ fontSize: '0.85rem', flex: 1 }}>{message}</span>
      <button 
        onClick={onClose} 
        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      >
        <X size={14} />
      </button>
    </div>
  );
}
