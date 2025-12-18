import React, { useState, useEffect } from 'react';
import { useReservas } from '../hooks/useReservas';
import { useAuth } from '../hooks/useAuth';

const CalendarioReservas = ({ readOnly = true }) => {
  const { obtenerReservas, reservas, cargando, error } = useReservas();
  const { user, isAdmin, isAuthenticated } = useAuth(); // ✅ Añadido isAuthenticated
  const [fechaSeleccionada, setFechaSeleccionada] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todas');

  useEffect(() => {
    // Cargar reservas del mes actual al inicio
    const hoy = new Date();
    const primerDia = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const ultimoDia = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

    let filtros = {
      fechaInicio: primerDia.toISOString().split('T')[0],
      fechaFin: ultimoDia.toISOString().split('T')[0],
    };

    if (!isAuthenticated) return;

    // Si no es admin, filtrar por email del usuario
    if (!isAdmin && user?.email) {
      filtros.email = user.email;
    }

    obtenerReservas(filtros);
  }, [obtenerReservas, isAdmin, user, isAuthenticated]);

  const handleFiltrarPorFecha = (e) => {
    if (!isAuthenticated) return;
    const fecha = e.target.value;
    setFechaSeleccionada(fecha);

    if (fecha) {
      let filtros = { fecha };
      if (!isAdmin && user?.email) {
        filtros.email = user.email;
      }
      obtenerReservas(filtros);
    } else {
      // Si no hay fecha, cargar reservas del mes actual
      const hoy = new Date();
      const primerDia = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
      const ultimoDia = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

      let filtros = {
        fechaInicio: primerDia.toISOString().split('T')[0],
        fechaFin: ultimoDia.toISOString().split('T')[0],
      };

      if (!isAdmin && user?.email) {
        filtros.email = user.email;
      }

      obtenerReservas(filtros);
    }
  };

  const reservasFiltradas = reservas.filter(reserva => {
    if (filtroEstado === 'todas') return true;
    return reserva.estado === filtroEstado;
  });

  const getEstadoColor = (estado) => {
    const colores = {
      pendiente: '#ffc107',
      confirmada: '#28a745',
      cancelada: '#dc3545',
      completada: '#6c757d',
    };
    return colores[estado] || '#6c757d';
  };

  const getEstadoTexto = (estado) => {
    const textos = {
      pendiente: 'Pendiente',
      confirmada: 'Confirmada',
      cancelada: 'Cancelada',
      completada: 'Completada',
    };
    return textos[estado] || estado;
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }; // ✅ Eliminado el cierre extra
  
  if (!isAuthenticated && !isAdmin) {
    return (
      <div style={styles.container}>
        <h2 style={styles.titulo}>Calendario de Reservas</h2>
        <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#fff', borderRadius: '8px' }}>
          <p style={{ marginBottom: '20px', color: '#666' }}>
            Debes iniciar sesión para ver tus reservas.
          </p>
          <p style={{ fontSize: '14px', color: '#888' }}>
            (Si eres administrador, inicia sesión para ver todas las reservas)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>{isAdmin ? 'Calendario de Reservas (Admin)' : 'Mis Reservas'}</h2>

      <div style={styles.filtros}>
        <div style={styles.filtroGrupo}>
          <label style={styles.label}>Filtrar por fecha:</label>
          <input
            type="date"
            value={fechaSeleccionada}
            onChange={handleFiltrarPorFecha}
            style={styles.input}
          />
        </div>

        <div style={styles.filtroGrupo}>
          <label style={styles.label}>Estado:</label>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            style={styles.select}
          >
            <option value="todas">Todas</option>
            <option value="pendiente">Pendientes</option>
            <option value="confirmada">Confirmadas</option>
            <option value="completada">Completadas</option>
            <option value="cancelada">Canceladas</option>
          </select>
        </div>
      </div>

      {error && (
        <div style={styles.mensajeError}>
          Error: {error}
        </div>
      )}

      {cargando ? (
        <div style={styles.cargando}>
          <p>Cargando reservas...</p>
        </div>
      ) : reservasFiltradas.length === 0 ? (
        <div style={styles.sinReservas}>
          <p>No hay reservas para mostrar</p>
        </div>
      ) : (
        <div style={styles.listaReservas}>
          {!isAdmin && reservasFiltradas.length === 0 && (
            <div style={styles.sinReservas}>
              <p>No tienes reservas registradas.</p>
            </div>
          )}
          {reservasFiltradas.map((reserva) => (
            <div key={reserva.id} style={styles.tarjetaReserva}>
              <div style={styles.reservaHeader}>
                <div>
                  <h3 style={styles.reservaNombre}>{reserva.nombre}</h3>
                  <p style={styles.reservaServicio}>{reserva.servicio}</p>
                </div>
                <div
                  style={{
                    ...styles.estadoBadge,
                    backgroundColor: getEstadoColor(reserva.estado),
                  }}
                >
                  {getEstadoTexto(reserva.estado)}
                </div>
              </div>

              <div style={styles.reservaInfo}>
                <div style={styles.infoItem}>
                  <strong>📅 Fecha:</strong> {formatearFecha(reserva.fecha)}
                </div>
                <div style={styles.infoItem}>
                  <strong>🕐 Hora:</strong> {reserva.hora}
                </div>
                <div style={styles.infoItem}>
                  <strong>📧 Email:</strong> {reserva.email}
                </div>
                <div style={styles.infoItem}>
                  <strong>📱 Teléfono:</strong> {reserva.telefono}
                </div>
                {reserva.notas && (
                  <div style={styles.infoItem}>
                    <strong>📝 Notas:</strong> {reserva.notas}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={styles.resumen}>
        <p>
          Total de reservas: <strong>{reservasFiltradas.length}</strong>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
  },
  titulo: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '24px',
    textAlign: 'center',
  },
  filtros: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  filtroGrupo: {
    flex: '1',
    minWidth: '200px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#444',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  select: {
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  mensajeError: {
    padding: '12px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb',
    borderRadius: '4px',
    marginBottom: '20px',
  },
  cargando: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  sinReservas: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  },
  listaReservas: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  tarjetaReserva: {
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  reservaHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
    flexWrap: 'wrap',
    gap: '10px',
  },
  reservaNombre: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 4px 0',
  },
  reservaServicio: {
    fontSize: '16px',
    color: '#666',
    margin: 0,
  },
  estadoBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '14px',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  reservaInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  infoItem: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.6',
  },
  resumen: {
    marginTop: '30px',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    textAlign: 'center',
    fontSize: '16px',
    color: '#333',
  },
};

export default CalendarioReservas;