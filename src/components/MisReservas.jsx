import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useReservas } from '../hooks/useReservas';

const MisReservas = () => {
  const { user } = useAuth();
  const { obtenerReservas, cancelarReserva, reservas, cargando, error } = useReservas();
  const [filtroEstado, setFiltroEstado] = useState('activas'); // activas, todas, pasadas

  useEffect(() => {
    if (user?.email) {
      // Obtener solo las reservas del usuario actual
      cargarMisReservas();
    }
  }, [user, filtroEstado]);

  const cargarMisReservas = () => {
    const hoy = new Date().toISOString().split('T')[0];
    
    let filtros = { email: user.email };

    if (filtroEstado === 'activas') {
      // Solo reservas futuras que no están canceladas
      filtros = {
        ...filtros,
        fechaInicio: hoy,
      };
    } else if (filtroEstado === 'pasadas') {
      // Solo reservas pasadas
      filtros = {
        ...filtros,
        fechaFin: hoy,
      };
    }

    obtenerReservas(filtros);
  };

  const handleCancelar = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres cancelar esta reserva?')) {
      try {
        await cancelarReserva(id);
        cargarMisReservas();
        alert('Reserva cancelada correctamente');
      } catch (err) {
        alert('Error al cancelar la reserva');
      }
    }
  };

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
  };

  const reservasFiltradas = reservas.filter(reserva => {
    if (filtroEstado === 'activas') {
      return reserva.estado !== 'cancelada' && reserva.estado !== 'completada';
    } else if (filtroEstado === 'pasadas') {
      const fechaReserva = new Date(reserva.fecha);
      const hoy = new Date();
      return fechaReserva < hoy || reserva.estado === 'completada';
    }
    return true; // 'todas'
  });

  const estadisticas = {
    total: reservas.length,
    pendientes: reservas.filter(r => r.estado === 'pendiente').length,
    confirmadas: reservas.filter(r => r.estado === 'confirmada').length,
    completadas: reservas.filter(r => r.estado === 'completada').length,
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>Mis Reservas</h2>
      
      <p style={styles.bienvenida}>
        Hola <strong>{user?.name}</strong>, aquí puedes ver y gestionar tus reservas.
      </p>

      {/* Estadísticas */}
      <div style={styles.estadisticas}>
        <div style={styles.estatCard}>
          <div style={styles.estatNumero}>{estadisticas.total}</div>
          <div style={styles.estatLabel}>Total</div>
        </div>
        <div style={{ ...styles.estatCard, borderTop: '4px solid #ffc107' }}>
          <div style={styles.estatNumero}>{estadisticas.pendientes}</div>
          <div style={styles.estatLabel}>Pendientes</div>
        </div>
        <div style={{ ...styles.estatCard, borderTop: '4px solid #28a745' }}>
          <div style={styles.estatNumero}>{estadisticas.confirmadas}</div>
          <div style={styles.estatLabel}>Confirmadas</div>
        </div>
        <div style={{ ...styles.estatCard, borderTop: '4px solid #6c757d' }}>
          <div style={styles.estatNumero}>{estadisticas.completadas}</div>
          <div style={styles.estatLabel}>Completadas</div>
        </div>
      </div>

      {/* Filtros */}
      <div style={styles.filtros}>
        <button
          onClick={() => setFiltroEstado('activas')}
          style={{
            ...styles.botonFiltro,
            ...(filtroEstado === 'activas' ? styles.botonFiltroActivo : {}),
          }}
        >
          Activas
        </button>
        <button
          onClick={() => setFiltroEstado('todas')}
          style={{
            ...styles.botonFiltro,
            ...(filtroEstado === 'todas' ? styles.botonFiltroActivo : {}),
          }}
        >
          Todas
        </button>
        <button
          onClick={() => setFiltroEstado('pasadas')}
          style={{
            ...styles.botonFiltro,
            ...(filtroEstado === 'pasadas' ? styles.botonFiltroActivo : {}),
          }}
        >
          Pasadas
        </button>
      </div>

      {error && (
        <div style={styles.mensajeError}>
          Error: {error}
        </div>
      )}

      {cargando ? (
        <div style={styles.cargando}>
          <p>Cargando tus reservas...</p>
        </div>
      ) : reservasFiltradas.length === 0 ? (
        <div style={styles.sinReservas}>
          <p>No tienes reservas {filtroEstado === 'activas' ? 'activas' : filtroEstado === 'pasadas' ? 'pasadas' : ''}</p>
          <p style={styles.subTexto}>¿Por qué no haces una nueva reserva?</p>
        </div>
      ) : (
        <div style={styles.listaReservas}>
          {reservasFiltradas.map((reserva) => (
            <div key={reserva.id} style={styles.tarjetaReserva}>
              <div style={styles.reservaHeader}>
                <div>
                  <h3 style={styles.reservaServicio}>{reserva.servicio}</h3>
                  <p style={styles.reservaFecha}>{formatearFecha(reserva.fecha)}</p>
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
                <div style={styles.infoItem}>
                  <strong>📅 Creada:</strong> {new Date(reserva.fechaCreacion).toLocaleDateString('es-ES')}
                </div>
              </div>

              {/* Acciones */}
              {reserva.estado !== 'cancelada' && reserva.estado !== 'completada' && (
                <div style={styles.acciones}>
                  <button
                    onClick={() => handleCancelar(reserva.id)}
                    style={styles.botonCancelar}
                  >
                    Cancelar Reserva
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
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
    marginBottom: '16px',
    textAlign: 'center',
  },
  bienvenida: {
    fontSize: '16px',
    color: '#666',
    textAlign: 'center',
    marginBottom: '30px',
  },
  estadisticas: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  estatCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
    borderTop: '4px solid #007bff',
  },
  estatNumero: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px',
  },
  estatLabel: {
    fontSize: '14px',
    color: '#666',
    textTransform: 'uppercase',
  },
  filtros: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  botonFiltro: {
    padding: '10px 20px',
    fontSize: '14px',
    border: '2px solid #007bff',
    backgroundColor: 'white',
    color: '#007bff',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontWeight: '600',
  },
  botonFiltroActivo: {
    backgroundColor: '#007bff',
    color: 'white',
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
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    color: '#666',
  },
  subTexto: {
    marginTop: '10px',
    fontSize: '14px',
    color: '#999',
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
  reservaServicio: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 4px 0',
  },
  reservaFecha: {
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
    marginBottom: '16px',
  },
  infoItem: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.6',
  },
  acciones: {
    display: 'flex',
    gap: '10px',
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #e0e0e0',
  },
  botonCancelar: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    fontWeight: '600',
  },
};

export default MisReservas;
