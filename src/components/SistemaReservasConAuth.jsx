import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import AuthButton from './AuthButton';
import ProtectedRoute from './ProtectedRoute';
import FormularioReserva from './FormularioReserva';
import CalendarioReservas from './CalendarioReservas';
import PanelAdmin from './PanelAdmin';
import MisReservas from './MisReservas';
import './SistemaReservasConAuth.css';

const SistemaReservas = ({ modoInicial = 'cliente' }) => {
  const [modoVista, setModoVista] = useState(modoInicial);
  const { isAuthenticated, isAdmin, user } = useAuth();

  return (
    <div className="container">
      {/* Navegación */}
      <nav className="navegacion">
        <div className="logo">
          <img src="./logo_amano_negro.svg" alt="Logo Amanoryd" style={{height: "60px"}}/>
        </div>
        
        <div className="menu">
          {/* Opción: Nueva Reserva (público) */}
          <button
            onClick={() => setModoVista('cliente')}
            className={`botonMenu ${modoVista === 'cliente' ? 'botonMenuActivo' : ''}`}
          >
            📅 Nueva Reserva
          </button>



          {/* Opción: Todas las Reservas (solo para visualización sin editar) */}
          {(isAuthenticated || isAdmin) && (
            <button
              onClick={() => setModoVista('calendario')}
              className={`botonMenu ${modoVista === 'calendario' ? 'botonMenuActivo' : ''}`}
            >
              📅 {isAdmin ? 'Ver Todas' : 'Mis Reservas'}
            </button>
          )}

          {/* Opción: Panel Admin (solo admin) */}
          {isAdmin && (
            <button
              onClick={() => setModoVista('admin')}
              className={`botonMenu ${modoVista === 'admin' ? 'botonMenuActivo' : ''}`}
            >
              ⚙️ Administrar
            </button>
          )}

          {/* Botón de Login/Logout */}
          <AuthButton className="authButton" />
        </div>
      </nav>

      {/* Contenido principal */}
      <main className="contenido">
        {/* Nueva Reserva - Público */}
        {modoVista === 'cliente' && (
          <div className="seccion">
            <FormularioReserva
              onReservaExitosa={() => {
                // Si está logueado, sugerir ir a "Mis Reservas"
                if (isAuthenticated && !isAdmin) {
                  setTimeout(() => {
                    if (window.confirm('¿Quieres ver tus reservas?')) {
                      setModoVista('calendario');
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
            <div className="seccion">
              <MisReservas />
            </div>
          </ProtectedRoute>
        )}

        {/* Calendario - Público (sin opciones de edición) */}
        {modoVista === 'calendario' && (
          <div className="seccion">
            <CalendarioReservas readOnly={!isAdmin} />
          </div>
        )}

        {/* Panel Admin - Solo administradores */}
        {modoVista === 'admin' && (
          <ProtectedRoute requireAdmin={true}>
            <div className="seccion">
              <PanelAdmin />
            </div>
          </ProtectedRoute>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p className="footerTexto">
          © 2024 Amanoryd.es - Sistema de Reservas
        </p>
        {isAuthenticated && (
          <p className="footerTexto">
            👤 Conectado como: {user?.name}
            {isAdmin && ' (Administrador)'}
          </p>
        )}
        <p className="footerTexto">
          ¿Necesitas ayuda? Contáctanos en info@amanoryd.es
        </p>
      </footer>
    </div>
  );
};

export default SistemaReservas;
