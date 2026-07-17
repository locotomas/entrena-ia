import React, { useState } from 'react';
import { Dumbbell, Shield, Sparkles, User, Users } from 'lucide-react';

export default function LoginView({ onLogin, usuarios }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('123456'); // Password por defecto
  const [selectedRole, setSelectedRole] = useState('deportista');
  const [error, setError] = useState('');

  const handleDemoClick = (demoEmail, role) => {
    setEmail(demoEmail);
    setSelectedRole(role);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Por favor, ingresa tu correo electrónico.');
      return;
    }

    const foundUser = usuarios.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.rol === selectedRole
    );

    if (foundUser) {
      onLogin(foundUser);
    } else {
      setError('Usuario no encontrado para el rol seleccionado. Asegúrate de usar uno de los accesos rápidos de demostración.');
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container">
        
        {/* Left Column: Landing Page & Program Showcase */}
        <div className="landing-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-lime)' }}>
            <Dumbbell size={28} />
            <span style={{ fontFamily: 'var(--font-title)', fontWeight: 700, letterSpacing: '0.05em', fontSize: '1rem' }}>SISTEMA DE ALTO RENDIMIENTO</span>
          </div>

          <h2 className="landing-title-large">
            Optimiza tu potencial <br />con <span>ENTRENA-IA</span>
          </h2>
          
          <p className="landing-subtitle-large">
            Plataforma digital para la cuantificación estructurada de tus sesiones de ejercicio. Conectamos tus resultados, RPE y molestias en tiempo real con adaptaciones inteligentes.
          </p>

          <div style={{ marginTop: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', marginBottom: '0.25rem', borderLeft: '3px solid var(--color-lime)', paddingLeft: '0.75rem' }}>
              Tipos de entrenamientos que ofrezco
            </h3>
            <div style={{ height: '1px', background: 'var(--border-subtle)', width: '100%', margin: '0.75rem 0' }}></div>
            
            <div className="landing-services-grid">
              
              <div className="service-card">
                <div className="service-icon-wrapper">
                  <User size={22} />
                </div>
                <h4 className="service-card-title">Entrenamiento personal</h4>
                <p className="service-card-desc">
                  Entrenamiento personal centrado en tu salud: evaluación inicial, objetivos realistas y rutinas adaptadas a tu nivel, horarios y lesiones. Trabajamos fuerza, movilidad y hábitos diarios para que te muevas mejor, duermas mejor y tengas más energía. No milagros: progreso sostenible.
                </p>
              </div>

              <div className="service-card">
                <div className="service-icon-wrapper">
                  <Dumbbell size={22} />
                </div>
                <h4 className="service-card-title">Entrenamiento funcional</h4>
                <p className="service-card-desc">
                  Clases de entrenamiento funcional en grupos reducidos, seguras y dinámicas. Mejoramos fuerza, resistencia, equilibrio y coordinación con ejercicios útiles para la vida diaria. Adaptamos intensidades y variantes para todos los niveles. Ambiente cercano, resultados sin promesas vacías: moverte mejor siempre.
                </p>
              </div>

              <div className="service-card">
                <div className="service-icon-wrapper">
                  <Users size={22} />
                </div>
                <h4 className="service-card-title">Clases para mayores</h4>
                <p className="service-card-desc">
                  Clases para mayores enfocadas en salud y autonomía. Trabajamos fuerza, equilibrio, movilidad con ejercicios seguros, progresivos y supervisados. Adaptamos ritmos, patologías y medicación. Objetivo: prevenir caídas, reducir dolores y ganar confianza para disfrutar de la vida diaria con energía plena.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Right Column: Interactive Login Form */}
        <div className="login-card">
          <div className="login-header">
            <h2 className="login-title" style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>ENTRENA-<span>IA</span></h2>
            <p className="login-subtitle">Acceso seguro a tu panel personal</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ textAlign: 'center', fontSize: '0.8rem' }}>Selecciona tu rol de acceso:</label>
              <div className="role-selector" style={{ marginBottom: '1rem' }}>
                <button
                  type="button"
                  className={`role-btn ${selectedRole === 'deportista' ? 'active' : ''}`}
                  onClick={() => setSelectedRole('deportista')}
                >
                  <User size={12} style={{ display: 'block', margin: '0 auto 0.25rem' }} />
                  Deportista
                </button>
                <button
                  type="button"
                  className={`role-btn ${selectedRole === 'entrenador' ? 'active' : ''}`}
                  onClick={() => setSelectedRole('entrenador')}
                >
                  <Users size={12} style={{ display: 'block', margin: '0 auto 0.25rem' }} />
                  Entrenador
                </button>
                <button
                  type="button"
                  className={`role-btn ${selectedRole === 'admin' ? 'active' : ''}`}
                  onClick={() => setSelectedRole('admin')}
                >
                  <Shield size={12} style={{ display: 'block', margin: '0 auto 0.25rem' }} />
                  Admin
                </button>
              </div>
            </div>

            <div className="demo-credentials">
              <h4 style={{ fontSize: '0.75rem' }}>Cuentas de demostración (clic para autocompletar):</h4>
              
              {selectedRole === 'deportista' && (
                <>
                  <div className="demo-cred-row" onClick={() => handleDemoClick('deportista@entrena.ia', 'deportista')}>
                    <span>Alejandro (Socio Gimnasio)</span>
                    <strong>deportista@entrena.ia</strong>
                  </div>
                  <div className="demo-cred-row" onClick={() => handleDemoClick('paula@entrena.ia', 'deportista')}>
                    <span>Paula (Socia Hipertrofia)</span>
                    <strong>paula@entrena.ia</strong>
                  </div>
                  <div className="demo-cred-row" onClick={() => handleDemoClick('juan@entrena.ia', 'deportista')}>
                    <span>Juan (Entreno en casa)</span>
                    <strong>juan@entrena.ia</strong>
                  </div>
                </>
              )}

              {selectedRole === 'entrenador' && (
                <>
                  <div className="demo-cred-row" onClick={() => handleDemoClick('entrenador@entrena.ia', 'entrenador')}>
                    <span>Carlos (Entrenador Fuerza)</span>
                    <strong>entrenador@entrena.ia</strong>
                  </div>
                  <div className="demo-cred-row" onClick={() => handleDemoClick('marta@entrena.ia', 'entrenador')}>
                    <span>Marta (Entrenadora Salud)</span>
                    <strong>marta@entrena.ia</strong>
                  </div>
                </>
              )}

              {selectedRole === 'admin' && (
                <div className="demo-cred-row" onClick={() => handleDemoClick('admin@entrena.ia', 'admin')}>
                  <span>Admin del Centro</span>
                  <strong>admin@entrena.ia</strong>
                </div>
              )}
            </div>

            {error && (
              <div style={{ color: 'var(--color-red)', fontSize: '0.8rem', marginBottom: '1rem', background: 'rgba(255, 74, 74, 0.1)', padding: '0.6rem', borderRadius: '6px', border: '1px solid rgba(255, 74, 74, 0.2)' }}>
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="email-input">Correo Electrónico</label>
              <input
                id="email-input"
                type="email"
                className="form-input"
                placeholder="ejemplo@entrena.ia"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" htmlFor="pwd-input">Contraseña de acceso</label>
              <input
                id="pwd-input"
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled
              />
            </div>

            <button type="submit" className="btn btn-primary btn-large" style={{ width: '100%' }}>
              Ingresar al Panel
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
