import React, { useState } from 'react';
import FormularioReserva from './FormularioReserva';
import CalendarioReservas from './CalendarioReservas';
import PanelAdmin from './PanelAdmin';

const SistemaReservas = ({ modoInicial = 'cliente' }) => {
  const [modoVista, setModoVista] = useState(modoInicial); // 'cliente', 'calendario', 'admin'

  return (
    <div style={styles.container}>
      {/* Navegación */}
      <nav style={styles.navegacion}>
        <div style={styles.logo}>
          <h1 style={styles.logoTexto}>Amanoryd</h1>
        </div>
        
        <div style={styles.menu}>
          <button
            onClick={() => setModoVista('cliente')}
            style={{
              ...styles.botonMenu,
              ...(modoVista === 'cliente' ? styles.botonMenuActivo : {}),
            }}
          >
            📅 Nueva Reserva
          </button>
          <button
            onClick={() => setModoVista('calendario')}
            style={{
              ...styles.botonMenu,
              ...(modoVista === 'calendario' ? styles.botonMenuActivo : {}),
            }}
          >
            📋 Ver Reservas
          </button>
          <button
            onClick={() => setModoVista('admin')}
            style={{
              ...styles.botonMenu,
              ...(modoVista === 'admin' ? styles.botonMenuActivo : {}),
            }}
          >
            ⚙️ Administrar
          </button>
        </div>
      </nav>

      {/* Contenido principal */}
      <main style={styles.contenido}>
        {modoVista === 'cliente' && (
          <div style={styles.seccion}>
            <FormularioReserva
              onReservaExitosa={() => {
                // Opcional: cambiar a vista de calendario después de crear reserva
                // setModoVista('calendario');
              }}
            />
          </div>
        )}

        {modoVista === 'calendario' && (
          <div style={styles.seccion}>
            <CalendarioReservas />
          </div>
        )}

        {modoVista === 'admin' && (
          <div style={styles.seccion}>
            <PanelAdmin />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerTexto}>
          © 2025 Amanoryd.es - Sistema de Reservas
        </p>
        <p style={styles.footerTexto}>
          ¿Necesitas ayuda? Contáctanos en amanoryd@amanoryd.es
        </p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    flexDirection: 'column',
  },
  navegacion: {
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '16px 32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
  },
  logoTexto: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#007bff',
    margin: 0,
  },
  menu: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  botonMenu: {
    padding: '10px 20px',
    fontSize: '16px',
    fontWeight: '600',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#666',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'all 0.3s',
    whiteSpace: 'nowrap',
  },
  botonMenuActivo: {
    backgroundColor: '#007bff',
    color: 'white',
  },
  contenido: {
    flex: 1,
    padding: '40px 20px',
    maxWidth: '1400px',
    width: '100%',
    margin: '0 auto',
  },
  seccion: {
    animation: 'fadeIn 0.3s ease-in',
  },
  footer: {
    backgroundColor: '#333',
    color: 'white',
    padding: '24px',
    textAlign: 'center',
  },
  footerTexto: {
    margin: '8px 0',
    fontSize: '14px',
  },
};

export default SistemaReservas;
