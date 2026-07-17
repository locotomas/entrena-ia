import React from 'react';
import { Sparkles, Check, X, ShieldAlert } from 'lucide-react';

export default function AIAssistant({ propuestas, onApprove, onReject, activeTrainerId }) {
  // Filter suggestions belonging to active trainer or all if none
  const trainerPropuestas = propuestas.filter(
    p => p.estado === 'pendiente' && (p.entrenadorId === activeTrainerId || !activeTrainerId)
  );

  return (
    <div className="premium-card ai-assistant-container" style={{ margin: '1rem 0' }}>
      <div className="ai-assistant-header">
        <Sparkles size={20} className="text-lime" />
        <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-title)' }}>Asistente Inteligente</h3>
        <span className="ai-assistant-logo">Copiloto IA</span>
      </div>
      
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
        Analizando cargas, RPE, adherencia y registros de dolor de tus clientes activos...
      </p>

      {trainerPropuestas.length === 0 ? (
        <div style={{ padding: '1rem', background: 'rgba(8,10,8,0.4)', borderRadius: '8px', border: '1px solid var(--border-subtle)', textAlign: 'center' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No hay sugerencias de ajuste pendientes en este momento.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {trainerPropuestas.map((prop) => (
            <div key={prop.id} className="ai-suggestion-card">
              <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                <span className="badge badge-blue" style={{ fontSize: '0.75rem' }}>{prop.motivo}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Cliente ID: {prop.deportistaId}</span>
              </div>
              
              <h4 style={{ fontSize: '0.95rem', margin: '0.5rem 0', fontWeight: 600 }}>{prop.descripcion}</h4>
              
              <div className="ai-suggestion-reason">
                <strong>Análisis de IA:</strong> {prop.explicacionIA}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button 
                  onClick={() => onReject(prop.id)}
                  className="btn btn-secondary"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                >
                  <X size={14} />
                  <span>Descartar</span>
                </button>
                <button 
                  onClick={() => onApprove(prop.id)}
                  className="btn btn-primary"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                >
                  <Check size={14} />
                  <span>Aprobar propuesta</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem', padding: '0.5rem', background: 'rgba(255, 74, 74, 0.05)', borderRadius: '6px', border: '1px solid rgba(255, 74, 74, 0.15)' }}>
        <ShieldAlert size={16} style={{ color: 'var(--color-red)' }} />
        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
          <strong>Nota de seguridad:</strong> Las propuestas de IA son recomendaciones técnicas y de prevención. No diagnostican lesiones ni sustituyen el juicio profesional o médico.
        </p>
      </div>
    </div>
  );
}
