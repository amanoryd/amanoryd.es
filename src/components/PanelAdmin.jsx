import React, { useState, useEffect } from 'react';
import { useReservas } from '../hooks/useReservas';

const PanelAdmin = () => {
  const {
    obtenerReservas,
    actualizarReserva,
    cancelarReserva,
    eliminarReserva,
    reservas,
    cargando,
    error,
  } = useReservas();

  const [vistaActual, setVistaActual] = useState('todas'); // todas, hoy, proximas, pasadas
  const [reservaEditando, setReservaEditando] = useState(null);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(null);

  useEffect(() => {
    cargarReservas();
  }, [vistaActual]);

  const cargarReservas = () => {
    const hoy = new Date();
    const hoyStr = hoy.toISOString().split('T')[0];

    switch (vistaActual) {
      case 'hoy':
        obtenerReservas({ fecha: hoyStr });
        break;
      case 'proximas':
        obtenerReservas({
          fechaInicio: hoyStr,
          fechaFin: new Date(hoy.getFullYear(), hoy.getMonth() + 3, 0)
            .toISOString()
            .split('T')[0],
        });
        break;
      case 'pasadas':
        obtenerReservas({
          fechaInicio: new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1)
            .toISOString()
            .split('T')[0],
          fechaFin: hoyStr,
        });
        break;
      default:
        obtenerReservas({});
    }
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await actualizarReserva(id, { estado: nuevoEstado });
      cargarReservas();
      alert('Estado actualizado correctamente');
    } catch (err) {
      alert('Error al actualizar el estado');
    }
  };

  const handleCancelar = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres cancelar esta reserva?')) {
      try {
        await cancelarReserva(id);
        cargarReservas();
        alert('Reserva cancelada correctamente');
      } catch (err) {
        alert('Error al cancelar la reserva');
      }
    }
  };

  const handleEliminar = async (id) => {
    if (
      window.confirm(
        '¿Estás seguro de que quieres eliminar permanentemente esta reserva? Esta acción no se puede deshacer.'
      )
    ) {
      try {
        await eliminarReserva(id);
        cargarReservas();
        alert('Reserva eliminada correctamente');
      } catch (err) {
        alert('Error al eliminar la reserva');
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

  const estadisticas = {
    total: reservas.length,
    pendientes: reservas.filter((r) => r.estado === 'pendiente').length,
    confirmadas: reservas.filter((r) => r.estado === 'confirmada').length,
    completadas: reservas.filter((r) => r.estado === 'completada').length,
    canceladas: reservas.filter((r) => r.estado === 'cancelada').length,
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.titulo}>Panel de Administración - Reservas</h1>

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

      {/* Filtros de vista */}
      <div style={styles.filtrosVista}>
        <button
          onClick={() => setVistaActual('todas')}
          style={{
            ...styles.botonVista,
            ...(vistaActual === 'todas' ? styles.botonVistaActivo : {}),
          }}
        >
          Todas
        </button>
        <button
          onClick={() => setVistaActual('hoy')}
          style={{
            ...styles.botonVista,
            ...(vistaActual === 'hoy' ? styles.botonVistaActivo : {}),
          }}
        >
          Hoy
        </button>
        <button
          onClick={() => setVistaActual('proximas')}
          style={{
            ...styles.botonVista,
            ...(vistaActual === 'proximas' ? styles.botonVistaActivo : {}),
          }}
        >
          Próximas
        </button>
        <button
          onClick={() => setVistaActual('pasadas')}
          style={{
            ...styles.botonVista,
            ...(vistaActual === 'pasadas' ? styles.botonVistaActivo : {}),
          }}
        >
          Pasadas
        </button>
      </div>

      {error && <div style={styles.mensajeError}>Error: {error}</div>}

      {cargando ? (
        <div style={styles.cargando}>Cargando reservas...</div>
      ) : reservas.length === 0 ? (
        <div style={styles.sinReservas}>No hay reservas para mostrar</div>
      ) : (
        <div style={styles.tabla}>
          <table style={styles.tableElement}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Fecha/Hora</th>
                <th style={styles.th}>Cliente</th>
                <th style={styles.th}>Contacto</th>
                <th style={styles.th}>Servicio</th>
                <th style={styles.th}>Estado</th>
                <th style={styles.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((reserva) => (
                <tr key={reserva.id} style={styles.tableRow}>
                  <td style={styles.td}>
                    <div>{formatearFecha(reserva.fecha)}</div>
                    <div style={styles.hora}>{reserva.hora}</div>
                  </td>
                  <td style={styles.td}>
                    <strong>{reserva.nombre}</strong>
                  </td>
                  <td style={styles.td}>
                    <div>{reserva.email}</div>
                    <div>{reserva.telefono}</div>
                  </td>
                  <td style={styles.td}>{reserva.servicio}</td>
                  <td style={styles.td}>
                    <select
                      value={reserva.estado}
                      onChange={(e) => handleCambiarEstado(reserva.id, e.target.value)}
                      style={{
                        ...styles.selectEstado,
                        backgroundColor: getEstadoColor(reserva.estado),
                      }}
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="confirmada">Confirmada</option>
                      <option value="completada">Completada</option>
                      <option value="cancelada">Cancelada</option>
                    </select>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.acciones}>
                      <button
                        onClick={() => handleCancelar(reserva.id)}
                        style={styles.botonCancelar}
                        title="Cancelar reserva"
                      >
                        ✖
                      </button>
                      <button
                        onClick={() => handleEliminar(reserva.id)}
                        style={styles.botonEliminar}
                        title="Eliminar permanentemente"
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '20px',
  },
  titulo: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '30px',
    textAlign: 'center',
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
  filtrosVista: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  botonVista: {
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
  botonVistaActivo: {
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
  tabla: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'auto',
  },
  tableElement: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#f8f9fa',
  },
  th: {
    padding: '16px',
    textAlign: 'left',
    fontWeight: 'bold',
    color: '#333',
    borderBottom: '2px solid #dee2e6',
  },
  tableRow: {
    borderBottom: '1px solid #dee2e6',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '16px',
    color: '#555',
  },
  hora: {
    fontSize: '14px',
    color: '#666',
    marginTop: '4px',
  },
  selectEstado: {
    padding: '6px 12px',
    borderRadius: '20px',
    border: 'none',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer',
  },
  acciones: {
    display: 'flex',
    gap: '8px',
  },
  botonCancelar: {
    padding: '6px 12px',
    backgroundColor: '#ffc107',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  botonEliminar: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
};

export default PanelAdmin;
