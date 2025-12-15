// Utilidades para comunicarse con las funciones serverless de Netlify

const API_BASE = '/.netlify/functions';

class ReservasAPI {
  /**
   * Crear una nueva reserva
   */
  static async crearReserva(datosReserva) {
    try {
      const response = await fetch(`${API_BASE}/crear-reserva`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datosReserva),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al crear la reserva');
      }

      return data;
    } catch (error) {
      console.error('Error en crearReserva:', error);
      throw error;
    }
  }

  /**
   * Obtener reservas con filtros opcionales
   */
  static async obtenerReservas(filtros = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filtros.fecha) params.append('fecha', filtros.fecha);
      if (filtros.fechaInicio) params.append('fechaInicio', filtros.fechaInicio);
      if (filtros.fechaFin) params.append('fechaFin', filtros.fechaFin);
      if (filtros.estado) params.append('estado', filtros.estado);
      if (filtros.email) params.append('email', filtros.email);

      const queryString = params.toString();
      const url = `${API_BASE}/obtener-reservas${queryString ? `?${queryString}` : ''}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al obtener las reservas');
      }

      return data;
    } catch (error) {
      console.error('Error en obtenerReservas:', error);
      throw error;
    }
  }

  /**
   * Obtener disponibilidad para una fecha específica
   */
  static async obtenerDisponibilidad(fecha) {
    try {
      const response = await fetch(
        `${API_BASE}/obtener-disponibilidad?fecha=${fecha}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al obtener la disponibilidad');
      }

      return data;
    } catch (error) {
      console.error('Error en obtenerDisponibilidad:', error);
      throw error;
    }
  }

  /**
   * Actualizar una reserva existente
   */
  static async actualizarReserva(id, actualizaciones) {
    try {
      const response = await fetch(`${API_BASE}/actualizar-reserva`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, ...actualizaciones }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al actualizar la reserva');
      }

      return data;
    } catch (error) {
      console.error('Error en actualizarReserva:', error);
      throw error;
    }
  }

  /**
   * Cancelar una reserva (cambia el estado a 'cancelada')
   */
  static async cancelarReserva(id) {
    try {
      const response = await fetch(
        `${API_BASE}/eliminar-reserva?id=${id}`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al cancelar la reserva');
      }

      return data;
    } catch (error) {
      console.error('Error en cancelarReserva:', error);
      throw error;
    }
  }

  /**
   * Eliminar permanentemente una reserva (solo admin)
   */
  static async eliminarReserva(id) {
    try {
      const response = await fetch(
        `${API_BASE}/eliminar-reserva?id=${id}&permanente=true`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al eliminar la reserva');
      }

      return data;
    } catch (error) {
      console.error('Error en eliminarReserva:', error);
      throw error;
    }
  }
}

export default ReservasAPI;
