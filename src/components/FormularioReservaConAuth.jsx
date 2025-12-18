import React, { useState, useEffect } from 'react';
import { useReservas } from '../hooks/useReservas';
import { useAuth } from '../hooks/useAuth';

// Configuración de servicios - PERSONALIZA SEGÚN TU NEGOCIO
const SERVICIOS = [
  { id: 'masaje', nombre: 'Masaje Relajante', duracion: 60 },
  { id: 'facial', nombre: 'Tratamiento Facial', duracion: 45 },
  { id: 'manicura', nombre: 'Manicura', duracion: 30 },
  { id: 'peluqueria', nombre: 'Peluquería', duracion: 90 },
];

const FormularioReservaConAuth = ({ onReservaExitosa }) => {
  const { 
    crearReserva, 
    obtenerDisponibilidad, 
    disponibilidad,
    cargando, 
    error, 
    limpiarError 
  } = useReservas();

  const { isAuthenticated, user } = useAuth();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicio: '',
    notas: '',
  });

  const [mensajeExito, setMensajeExito] = useState('');
  const [validacionError, setValidacionError] = useState('');

  // Autocompletar datos si el usuario está autenticado
  useEffect(() => {
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        nombre: user.name || prev.nombre,
        email: user.email || prev.email,
      }));
    }
  }, [isAuthenticated, user]);

  // Obtener fecha mínima (hoy)
  const fechaMinima = new Date().toISOString().split('T')[0];

  // Cargar disponibilidad cuando cambia la fecha
  useEffect(() => {
    if (formData.fecha) {
      obtenerDisponibilidad(formData.fecha);
      // Resetear hora seleccionada si ya no está disponible
      setFormData(prev => ({ ...prev, hora: '' }));
    }
  }, [formData.fecha, obtenerDisponibilidad]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    limpiarError();
    setValidacionError('');
  };

  const validarFormulario = () => {
    if (!formData.nombre.trim()) {
      setValidacionError('Por favor, ingresa tu nombre');
      return false;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setValidacionError('Por favor, ingresa un email válido');
      return false;
    }

    if (!formData.telefono.trim()) {
      setValidacionError('Por favor, ingresa tu teléfono');
      return false;
    }

    if (!formData.fecha) {
      setValidacionError('Por favor, selecciona una fecha');
      return false;
    }

    if (!formData.hora) {
      setValidacionError('Por favor, selecciona un horario');
      return false;
    }

    if (!formData.servicio) {
      setValidacionError('Por favor, selecciona un servicio');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensajeExito('');
    setValidacionError('');

    if (!validarFormulario()) {
      return;
    }

    try {
      // Agregar userId si está autenticado
      const datosReserva = {
        ...formData,
        ...(isAuthenticated && user && { userId: user.id })
      };

      await crearReserva(datosReserva);
      setMensajeExito('¡Reserva creada exitosamente! Te contactaremos pronto para confirmar.');
      
      // Resetear solo los campos que no son del usuario
      setFormData(prev => ({
        ...prev,
        fecha: '',
        hora: '',
        servicio: '',
        notas: '',
      }));

      // Notificar al componente padre si existe
      if (onReservaExitosa) {
        onReservaExitosa();
      }

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setMensajeExito(''), 5000);
    } catch (err) {
      console.error('Error al crear reserva:', err);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>Reserva tu Cita</h2>

      {/* Mensaje si está autenticado */}
      {isAuthenticated && (
        <div style={styles.mensajeInfo}>
          ✓ Hola <strong>{user?.name}</strong>, tus datos están autocompletados
        </div>
      )}

      {/* Mensaje si NO está autenticado */}
      {!isAuthenticated && (
        <div style={styles.mensajeSugerencia}>
          💡 <strong>Tip:</strong> Si creas una cuenta, podrás gestionar tus reservas fácilmente
        </div>
      )}

      {mensajeExito && (
        <div style={styles.mensajeExito}>
          ✓ {mensajeExito}
        </div>
      )}

      {(error || validacionError) && (
        <div style={styles.mensajeError}>
          ✗ {error || validacionError}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.formulario}>
        <div style={styles.campo}>
          <label style={styles.label}>Nombre completo *</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            style={{
              ...styles.input,
              ...(isAuthenticated ? styles.inputReadonly : {})
            }}
            placeholder="Ej: María García"
            readOnly={isAuthenticated}
            required
          />
        </div>

        <div style={styles.campo}>
          <label style={styles.label}>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{
              ...styles.input,
              ...(isAuthenticated ? styles.inputReadonly : {})
            }}
            placeholder="ejemplo@email.com"
            readOnly={isAuthenticated}
            required
          />
        </div>

        <div style={styles.campo}>
          <label style={styles.label}>Teléfono *</label>
          <input
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            style={styles.input}
            placeholder="Ej: 612345678"
            required
          />
        </div>

        <div style={styles.campo}>
          <label style={styles.label}>Servicio *</label>
          <select
            name="servicio"
            value={formData.servicio}
            onChange={handleChange}
            style={styles.select}
            required
          >
            <option value="">Selecciona un servicio</option>
            {SERVICIOS.map(servicio => (
              <option key={servicio.id} value={servicio.nombre}>
                {servicio.nombre} ({servicio.duracion} min)
              </option>
            ))}
          </select>
        </div>

        <div style={styles.camposLinea}>
          <div style={styles.campoMitad}>
            <label style={styles.label}>Fecha *</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              min={fechaMinima}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.campoMitad}>
            <label style={styles.label}>Horario *</label>
            <select
              name="hora"
              value={formData.hora}
              onChange={handleChange}
              style={styles.select}
              disabled={!formData.fecha || cargando}
              required
            >
              <option value="">
                {!formData.fecha 
                  ? 'Primero selecciona fecha' 
                  : cargando 
                  ? 'Cargando...' 
                  : 'Selecciona horario'}
              </option>
              {disponibilidad.horarios.map(hora => (
                <option key={hora} value={hora}>
                  {hora}
                </option>
              ))}
            </select>
            {formData.fecha && disponibilidad.horarios.length === 0 && !cargando && (
              <small style={styles.textoAyuda}>No hay horarios disponibles para esta fecha</small>
            )}
          </div>
        </div>

        <div style={styles.campo}>
          <label style={styles.label}>Notas adicionales (opcional)</label>
          <textarea
            name="notas"
            value={formData.notas}
            onChange={handleChange}
            style={styles.textarea}
            placeholder="¿Algo que debamos saber?"
            rows="3"
          />
        </div>

        <button 
          type="submit" 
          style={{
            ...styles.boton,
            ...(cargando ? styles.botonDeshabilitado : {})
          }}
          disabled={cargando}
        >
          {cargando ? 'Procesando...' : 'Confirmar Reserva'}
        </button>

        <p style={styles.textoAyuda}>
          * Campos obligatorios. Te contactaremos para confirmar tu reserva.
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  titulo: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '24px',
    textAlign: 'center',
  },
  mensajeInfo: {
    padding: '12px',
    backgroundColor: '#d1ecf1',
    color: '#0c5460',
    border: '1px solid #bee5eb',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center',
  },
  mensajeSugerencia: {
    padding: '12px',
    backgroundColor: '#fff3cd',
    color: '#856404',
    border: '1px solid #ffeaa7',
    borderRadius: '4px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  camposLinea: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  campoMitad: {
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
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    transition: 'border-color 0.3s',
  },
  inputReadonly: {
    backgroundColor: '#f8f9fa',
    cursor: 'not-allowed',
  },
  select: {
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  textarea: {
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    resize: 'vertical',
    fontFamily: 'inherit',
  },
  boton: {
    padding: '14px 24px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    marginTop: '10px',
  },
  botonDeshabilitado: {
    backgroundColor: '#cccccc',
    cursor: 'not-allowed',
  },
  mensajeExito: {
    padding: '12px',
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb',
    borderRadius: '4px',
    marginBottom: '20px',
  },
  mensajeError: {
    padding: '12px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb',
    borderRadius: '4px',
    marginBottom: '20px',
  },
  textoAyuda: {
    fontSize: '13px',
    color: '#666',
    marginTop: '8px',
    textAlign: 'center',
  },
};

export default FormularioReservaConAuth;
