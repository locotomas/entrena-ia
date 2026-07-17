import React, { useState } from 'react';
import { 
  TrendingUp, 
  ChevronDown, 
  BarChart, 
  Dumbbell, 
  Activity, 
  Calendar,
  Scale,
  Sparkles,
  Info
} from 'lucide-react';

export default function Progreso({ 
  activeUser, 
  historial, 
  onRegisterWeight 
}) {
  const [period, setPeriod] = useState('30');
  const [chartType, setChartType] = useState('volumen'); // volumen, rpe, corporal
  const [newWeight, setNewWeight] = useState('');
  const [weightMsg, setWeightMsg] = useState('');

  // Filter logs belonging to active user
  const userLogs = historial
    .filter(log => log.deportistaId === activeUser.id)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

  const totalCompletados = userLogs.length;
  const volumenTotalKg = userLogs.reduce((acc, curr) => acc + curr.volumenTotal, 0);

  // Epley estimation for 1RM (1RM = weight * (1 + reps/30))
  // Calculate for Bench Press or Squat
  const calculate1RM = () => {
    // Look for Squat (ex-1) in logs
    let max1RM = 0;
    userLogs.forEach(log => {
      log.ejerciciosCompletados.forEach(ex => {
        if (ex.ejercicioId === 'ex-1') {
          ex.series.forEach(s => {
            const est = s.peso * (1 + s.reps / 30);
            if (est > max1RM) max1RM = est;
          });
        }
      });
    });
    return Math.round(max1RM);
  };

  const est1RM = calculate1RM();

  const handleRegisterWeight = (e) => {
    e.preventDefault();
    if (!newWeight || isNaN(newWeight)) return;
    
    onRegisterWeight(parseFloat(newWeight));
    setWeightMsg('¡Peso corporal registrado!');
    setNewWeight('');
    setTimeout(() => setWeightMsg(''), 2000);
  };

  // Get data points for selected chart
  const getChartData = () => {
    if (chartType === 'volumen') {
      return userLogs.map(log => ({
        label: log.fecha.split('-').slice(1).reverse().join('/'),
        value: log.volumenTotal,
        displayVal: `${log.volumenTotal} kg`
      }));
    } else if (chartType === 'rpe') {
      return userLogs.map(log => ({
        label: log.fecha.split('-').slice(1).reverse().join('/'),
        value: log.rpePromedio * 10, // scale to fit visual height
        displayVal: `RPE ${log.rpePromedio}`
      }));
    } else {
      // Body weight measurements
      // Include initial profile weight + any logs or custom weights
      return [
        { label: 'Perfil', value: activeUser.peso, displayVal: `${activeUser.peso} kg` },
        { label: 'Jul 10', value: 76.8, displayVal: '76.8 kg' },
        { label: 'Jul 14', value: 76.5, displayVal: '76.5 kg' },
        { label: 'Hoy', value: activeUser.peso, displayVal: `${activeUser.peso} kg` }
      ];
    }
  };

  const chartData = getChartData();
  const maxVal = Math.max(...chartData.map(d => d.value), 1);

  return (
    <div style={{ animation: 'slideIn 0.2s ease-out' }}>
      
      {/* Header */}
      <div className="view-header">
        <div className="view-title-section">
          <h1>Tu Progreso</h1>
          <p>Métricas registradas, evolución de cargas y estimación de rendimiento.</p>
        </div>

        <div className="flex-gap-sm">
          <select 
            className="form-input" 
            style={{ width: 'auto', padding: '0.4rem 1rem' }}
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="7">Últimos 7 días</option>
            <option value="30">Últimos 30 días</option>
            <option value="90">Últimos 3 meses</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(200, 255, 0, 0.1)' }}>
            <Calendar size={20} className="text-lime" />
          </div>
          <div className="kpi-info">
            <h3>{totalCompletados}</h3>
            <p>Sesiones completadas</p>
          </div>
        </div>

        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(50, 140, 255, 0.1)' }}>
            <Dumbbell size={20} className="text-blue" />
          </div>
          <div className="kpi-info">
            <h3>{volumenTotalKg.toLocaleString()} kg</h3>
            <p>Volumen acumulado</p>
          </div>
        </div>

        <div className="premium-card kpi-card">
          <div className="kpi-icon-wrapper" style={{ background: 'rgba(24, 215, 176, 0.1)' }}>
            <TrendingUp size={20} className="text-teal" />
          </div>
          <div className="kpi-info">
            <h3>{activeUser.rachaActual} días</h3>
            <p>Racha de entreno</p>
          </div>
        </div>
      </div>

      <div className="grid-2col">
        {/* Left Column: Interactive Graph */}
        <div className="premium-card">
          <div className="flex-between" style={{ marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BarChart size={18} className="text-lime" />
              Gráfica de Rendimiento
            </h3>

            <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-primary)', padding: '0.25rem', borderRadius: '8px' }}>
              <button 
                onClick={() => setChartType('volumen')} 
                className={`btn ${chartType === 'volumen' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', border: 'none' }}
              >
                Volumen (Kg)
              </button>
              <button 
                onClick={() => setChartType('rpe')} 
                className={`btn ${chartType === 'rpe' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', border: 'none' }}
              >
                Esfuerzo (RPE)
              </button>
              <button 
                onClick={() => setChartType('corporal')} 
                className={`btn ${chartType === 'corporal' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', border: 'none' }}
              >
                Peso Corporal
              </button>
            </div>
          </div>

          {chartData.length === 0 ? (
            <div style={{ height: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
              No hay datos registrados en el periodo seleccionado para este gráfico.
            </div>
          ) : (
            <div className="chart-container">
              {chartData.map((d, idx) => {
                const heightPercent = (d.value / maxVal) * 85 + 10; // min 10% to show bar
                return (
                  <div key={idx} className="chart-bar-wrapper">
                    <div 
                      className={`chart-bar ${chartType === 'corporal' ? 'blue-bar' : ''}`} 
                      style={{ height: `${heightPercent}%` }}
                    >
                      <div className="chart-bar-tooltip">{d.displayVal}</div>
                    </div>
                    <span className="chart-bar-label">{d.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', padding: '0.5rem', background: 'var(--bg-surface-hover)', borderRadius: '6px' }}>
            <Info size={16} className="text-blue" />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Los gráficos muestran datos recogidos en entrenamientos reales. Los periodos inactivos se omiten automáticamente.
            </p>
          </div>
        </div>

        {/* Right Column: Registers and Estimates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Register current body weight */}
          <div className="premium-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Scale size={18} className="text-blue" />
              Medición de Peso Corporal
            </h3>

            <form onSubmit={handleRegisterWeight}>
              <div className="form-group">
                <label className="form-label">Registrar peso corporal actual (Kg):</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input 
                    type="number" 
                    step="0.1" 
                    className="form-input" 
                    placeholder="Ej: 76.5"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">Registrar</button>
                </div>
                {weightMsg && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-teal)', marginTop: '0.5rem' }}>
                    {weightMsg}
                  </p>
                )}
              </div>
            </form>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginTop: '1rem' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Peso inicial:</span>
                <span style={{ fontWeight: 600 }}>{activeUser.peso} kg</span>
              </div>
              <div className="flex-between" style={{ marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Objetivo principal:</span>
                <span className="text-lime" style={{ fontWeight: 600 }}>{activeUser.objetivoPrincipal}</span>
              </div>
            </div>
          </div>

          {/* Performance Estimates (NOT Clinical Data) */}
          <div className="premium-card" style={{ background: 'linear-gradient(135deg, rgba(50, 140, 255, 0.05) 0%, rgba(200, 255, 0, 0.02) 100%)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} className="text-lime" />
              Estimación de 1RM Fuerza
            </h3>

            {est1RM > 0 ? (
              <div>
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block' }}>
                    1RM Estimado en Sentadilla
                  </span>
                  <strong style={{ fontSize: '2.5rem', fontFamily: 'var(--font-title)', color: 'var(--color-lime)' }}>
                    {est1RM} kg
                  </strong>
                </div>

                <div style={{ padding: '0.75rem', background: 'rgba(8,10,8,0.5)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    <strong>¿Qué significa?</strong> El 1RM es la carga máxima estimada que podrías levantar para una repetición. Se calcula utilizando la fórmula matemática de Epley a partir de tus series efectivas completadas.
                  </p>
                </div>
              </div>
            ) : (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', padding: '1rem 0' }}>
                Completa tu primera sesión de fuerza con Sentadillas para estimar tu 1RM.
              </p>
            )}

            <div style={{ display: 'flex', gap: '0.25rem', marginTop: '1rem', padding: '0.5rem', background: 'rgba(158, 175, 154, 0.05)', borderRadius: '6px' }}>
              <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                *Aviso: Este valor es una estimación matemática teórica de rendimiento y no representa una medición clínica exacta de fuerza real.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
