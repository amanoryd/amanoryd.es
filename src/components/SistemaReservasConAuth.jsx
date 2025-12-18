import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import AuthButton from './AuthButton';
import ProtectedRoute from './ProtectedRoute';
import FormularioReserva from './FormularioReserva';
import CalendarioReservas from './CalendarioReservas';
import PanelAdmin from './PanelAdmin';
import MisReservas from './MisReservas';

const SistemaReservas = ({ modoInicial = 'cliente' }) => {
  const [modoVista, setModoVista] = useState(modoInicial);
  const { isAuthenticated, isAdmin, user } = useAuth();

  return (
    <div style={styles.container}>
      {/* Navegación */}
      <nav style={styles.navegacion}>
        <div style={styles.logo}>
          <h1 style={styles.logoTexto}>Amanoryd</h1>
        </div>
        
        <div style={styles.menu}>
          {/* Opción: Nueva Reserva (público) */}
          <button
            onClick={() => setModoVista('cliente')}
            style={{
              ...styles.botonMenu,
              ...(modoVista === 'cliente' ? styles.botonMenuActivo : {}),
            }}
          >
            📅 Nueva Reserva
          </button>

          {/* Opción: Mis Reservas (solo usuarios autenticados) */}
          {isAuthenticated && !isAdmin && (
            <button
              onClick={() => setModoVista('mis-reservas')}
              style={{
                ...styles.botonMenu,
                ...(modoVista === 'mis-reservas' ? styles.botonMenuActivo : {}),
              }}
            >
              📋 Mis Reservas
            </button>
          )}

          {/* Opción: Todas las Reservas (solo para visualización sin editar) */}
          <button
            onClick={() => setModoVista('calendario')}
            style={{
              ...styles.botonMenu,
              ...(modoVista === 'calendario' ? styles.botonMenuActivo : {}),
            }}
          >
            📅 Ver Calendario
          </button>

          {/* Opción: Panel Admin (solo admin) */}
          {isAdmin && (
            <button
              onClick={() => setModoVista('admin')}
              style={{
                ...styles.botonMenu,
                ...(modoVista === 'admin' ? styles.botonMenuActivo : {}),
              }}
            >
              ⚙️ Administrar
            </button>
          )}

          {/* Botón de Login/Logout */}
          <AuthButton style={styles.authButton} />
        </div>
      </nav>

      {/* Contenido principal */}
      <main style={styles.contenido}>
        {/* Nueva Reserva - Público */}
        {modoVista === 'cliente' && (
          <div style={styles.seccion}>
            <FormularioReserva
              onReservaExitosa={() => {
                // Si está logueado, sugerir ir a "Mis Reservas"
                if (isAuthenticated && !isAdmin) {
                  setTimeout(() => {
                    if (window.confirm('¿Quieres ver tus reservas?')) {
                      setModoVista('mis-reservas');
                    }
                  }, 2000);
                }
              }}
            />
          </div>
        )}

        {/* Mis Reservas - Solo usuarios autenticados */}
        {modoVista === 'mis-reservas' && (
          <ProtectedRoute>
            <div style={styles.seccion}>
              <MisReservas />
            </div>
          </ProtectedRoute>
        )}

        {/* Calendario - Público (sin opciones de edición) */}
        {modoVista === 'calendario' && (
          <div style={styles.seccion}>
            <CalendarioReservas readOnly={!isAdmin} />
          </div>
        )}

        {/* Panel Admin - Solo administradores */}
        {modoVista === 'admin' && (
          <ProtectedRoute requireAdmin={true}>
            <div style={styles.seccion}>
              <PanelAdmin />
            </div>
          </ProtectedRoute>
        )}
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerTexto}>
          © 2024 Amanoryd.es - Sistema de Reservas
        </p>
        {isAuthenticated && (
          <p style={styles.footerTexto}>
            👤 Conectado como: {user?.name}
            {isAdmin && ' (Administrador)'}
          </p>
        )}
        <p style={styles.footerTexto}>
          ¿Necesitas ayuda? Contáctanos en info@amanoryd.es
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
    alignItems: 'center',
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
  authButton: {
    marginLeft: '10px',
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
