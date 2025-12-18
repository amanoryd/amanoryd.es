import React, { useState, useEffect } from 'react';
import { useReservas } from '../hooks/useReservas';
import { useAuth } from '../hooks/useAuth';

// Configuración de servicios
const SERVICIOS = [
  { id: 'medicion', nombre: 'Medición para presupuesto de reforma', duracion: 60 }
];

const FormularioReserva = ({ onReservaExitosa }) => {
  const { 
    crearReserva, 
    obtenerDisponibilidad, 
    disponibilidad,
    cargando, 
    error, 
    limpiarError 
  } = useReservas();

  const { user, isAuthenticated, login } = useAuth();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicio: '',
    notas: '',
  });

  // Pre-llenar datos del usuario si está autenticado
  useEffect(() => {
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        nombre: user.name || '',
        email: user.email || '',
      }));
    }
  }, [isAuthenticated, user]);

  const [mensajeExito, setMensajeExito] = useState('');
  const [validacionError, setValidacionError] = useState('');

  // Obtener fecha mínima (hoy)
  const fechaMinima = new Date().toISOString().split('T')[0];

  // Función para validar si un día es permitido (martes, miércoles, jueves)
  const esDiaPermitido = (fecha) => {
    const date = new Date(fecha + 'T00:00:00');
    const diaSemana = date.getDay(); // 0=Domingo, 1=Lunes, 2=Martes, 3=Miércoles, 4=Jueves, 5=Viernes, 6=Sábado
    return diaSemana >= 2 && diaSemana <= 4; // Solo martes, miércoles y jueves
  };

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
    
    // Si se está cambiando la fecha, validar que sea un día permitido
    if (name === 'fecha' && value) {
      if (!esDiaPermitido(value)) {
        setValidacionError('Solo se pueden hacer reservas los martes, miércoles y jueves.');
        return;
      }
    }
    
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
      await crearReserva(formData);
      setMensajeExito('¡Reserva creada exitosamente! Te contactaremos pronto para confirmar.');
      
      // Resetear formulario
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        fecha: '',
        hora: '',
        servicio: '',
        notas: '',
      });

      // Notificar al componente padre si existe
      if (onReservaExitosa) {
        onReservaExitosa();
      }

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setMensajeExito(''), 5000);
    } catch (err) {
      // El error ya se maneja en el hook
      console.error('Error al crear reserva:', err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={styles.container}>
        <h2 style={styles.titulo}>Reserva tu Cita</h2>
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <p style={{ marginBottom: '20px', fontSize: '16px', color: '#666' }}>
            Necesitas iniciar sesión para realizar una reserva.
          </p>
          <button 
            onClick={() => login()}
            style={styles.boton}
          >
            Iniciar Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>Reserva tu Cita</h2>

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
            style={styles.input}
            placeholder="Ej: María García"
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
            style={styles.input}
            placeholder="ejemplo@email.com"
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
            <small style={styles.textoAyuda}>
              Solo martes, miércoles y jueves. Horarios: 10:30-14:00 y 16:00-18:00
            </small>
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

export default FormularioReserva;
