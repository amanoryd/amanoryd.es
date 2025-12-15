import { useState, useCallback } from 'react';
import ReservasAPI from '../utils/api';

/**
 * Hook personalizado para gestionar reservas
 */
export const useReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [disponibilidad, setDisponibilidad] = useState({ horarios: [], ocupados: [] });
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Crear una nueva reserva
   */
  const crearReserva = useCallback(async (datosReserva) => {
    setCargando(true);
    setError(null);
    
    try {
      const resultado = await ReservasAPI.crearReserva(datosReserva);
      return resultado;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setCargando(false);
    }
  }, []);

  /**
   * Obtener reservas con filtros
   */
  const obtenerReservas = useCallback(async (filtros = {}) => {
    setCargando(true);
    setError(null);
    
    try {
      const resultado = await ReservasAPI.obtenerReservas(filtros);
      setReservas(resultado.reservas || []);
      return resultado;
    } catch (err) {
      setError(err.message);
      setReservas([]);
      throw err;
    } finally {
      setCargando(false);
    }
  }, []);

  /**
   * Obtener disponibilidad para una fecha
   */
  const obtenerDisponibilidad = useCallback(async (fecha) => {
    setCargando(true);
    setError(null);
    
    try {
      const resultado = await ReservasAPI.obtenerDisponibilidad(fecha);
      setDisponibilidad({
        horarios: resultado.horarios || [],
        ocupados: resultado.ocupados || []
      });
      return resultado;
    } catch (err) {
      setError(err.message);
      setDisponibilidad({ horarios: [], ocupados: [] });
      throw err;
    } finally {
      setCargando(false);
    }
  }, []);

  /**
   * Actualizar una reserva
   */
  const actualizarReserva = useCallback(async (id, actualizaciones) => {
    setCargando(true);
    setError(null);
    
    try {
      const resultado = await ReservasAPI.actualizarReserva(id, actualizaciones);
      
      // Actualizar el estado local
      setReservas(prev => prev.map(r => 
        r.id === id ? { ...r, ...actualizaciones } : r
      ));
      
      return resultado;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setCargando(false);
    }
  }, []);

  /**
   * Cancelar una reserva
   */
  const cancelarReserva = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    
    try {
      const resultado = await ReservasAPI.cancelarReserva(id);
      
      // Actualizar el estado local
      setReservas(prev => prev.map(r => 
        r.id === id ? { ...r, estado: 'cancelada' } : r
      ));
      
      return resultado;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setCargando(false);
    }
  }, []);

  /**
   * Eliminar permanentemente una reserva
   */
  const eliminarReserva = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    
    try {
      const resultado = await ReservasAPI.eliminarReserva(id);
      
      // Actualizar el estado local
      setReservas(prev => prev.filter(r => r.id !== id));
      
      return resultado;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setCargando(false);
    }
  }, []);

  /**
   * Limpiar errores
   */
  const limpiarError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // Estado
    reservas,
    disponibilidad,
    cargando,
    error,
    
    // Métodos
    crearReserva,
    obtenerReservas,
    obtenerDisponibilidad,
    actualizarReserva,
    cancelarReserva,
    eliminarReserva,
    limpiarError,
  };
};
