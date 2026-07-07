import { useState, useEffect } from 'react';

const Formulario = ({ guardarReserva, reservaEditando, setReservaEditando }) => {
  const estadoInicial = {
    numero: '', tipo: 'Suite Ejecutiva', precioNoche: '', disponible: false,
    caracteristicas: '', 
    cliente: { rut: '', nombre: '', telefono: '', correo: '' },
    estadia: { ingreso: '', salida: '', personas: '' }
  };

  const [form, setForm] = useState(estadoInicial);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (reservaEditando) {
      setForm({
        ...reservaEditando,
        caracteristicas: reservaEditando.caracteristicas.join(', ') 
      });
    } else {
      setForm(estadoInicial);
    }
  }, [reservaEditando]);

 
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [objeto, propiedad] = name.split('.');
      setForm(prev => ({
        ...prev,
        [objeto]: { ...prev[objeto], [propiedad]: value }
      }));
    } else {
      setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
  };

  
  const consumirAPI = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
      const data = await response.json();
      
      setForm(prev => ({
        ...prev,
        cliente: { ...prev.cliente, nombre: data.name, correo: data.email, telefono: data.phone.split(' ')[0] }
      }));
      alert("Datos consumidos de la API correctamente.");
    } catch (error) {
      console.error("Error en Fetch", error);
    }
  };


  const validar = () => {
    let nuevosErrores = {};
    const rutRegex = /^[0-9]+-[0-9kK]{1}$/; 
    
    if (!rutRegex.test(form.cliente.rut)) {
      nuevosErrores.rut = "Formato de RUT inválido (Ej: 17654321-8)";
    }
    if (form.estadia.ingreso >= form.estadia.salida) {
      nuevosErrores.fechas = "La salida debe ser posterior al ingreso";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    
    const reservaFinal = {
      ...form,
      numero: parseInt(form.numero),
      precioNoche: parseInt(form.precioNoche),
      caracteristicas: form.caracteristicas.split(',').map(c => c.trim()),
      estadia: { ...form.estadia, personas: parseInt(form.estadia.personas) }
    };

    guardarReserva(reservaFinal);
    setForm(estadoInicial);
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">{reservaEditando ? '✏️ Editar Reserva' : '🏨 Nueva Reserva'}</h5>
      </div>
      <div className="card-body bg-light">
        <form onSubmit={handleSubmit}>
          {/* HABITACIÓN */}
          <h6 className="text-secondary border-bottom pb-1">Habitación</h6>
          <div className="row g-2 mb-2">
            <div className="col-6">
              <input type="number" name="numero" className="form-control form-control-sm" placeholder="N° Hab." value={form.numero} onChange={handleChange} required />
            </div>
            <div className="col-6">
              <input type="number" name="precioNoche" className="form-control form-control-sm" placeholder="Precio $" value={form.precioNoche} onChange={handleChange} required />
            </div>
          </div>
          <input type="text" name="caracteristicas" className="form-control form-control-sm mb-2" placeholder="Características (separadas por coma)" value={form.caracteristicas} onChange={handleChange} required />

          {/* CLIENTE */}
          <h6 className="text-secondary border-bottom pb-1 mt-3">Cliente</h6>
          <button type="button" className="btn btn-outline-info btn-sm mb-2 w-100" onClick={consumirAPI}>
             <i className="bi bi-cloud-arrow-down"></i> Autocompletar Cliente (API Fetch)
          </button>
          
          <input type="text" name="cliente.rut" className={`form-control form-control-sm mb-2 ${errores.rut ? 'is-invalid' : ''}`} placeholder="RUT (Sin puntos, con guion)" value={form.cliente.rut} onChange={handleChange} required />
          {errores.rut && <div className="invalid-feedback mb-2">{errores.rut}</div>}
          
          <input type="text" name="cliente.nombre" className="form-control form-control-sm mb-2" placeholder="Nombre completo" value={form.cliente.nombre} onChange={handleChange} required />
          <input type="email" name="cliente.correo" className="form-control form-control-sm mb-2" placeholder="Correo" value={form.cliente.correo} onChange={handleChange} required />

          {/* ESTADÍA */}
          <h6 className="text-secondary border-bottom pb-1 mt-3">Estadía</h6>
          {errores.fechas && <div className="text-danger small mb-1">{errores.fechas}</div>}
          <div className="row g-2 mb-2">
            <div className="col-6"><label className="small text-muted">Ingreso</label><input type="date" name="estadia.ingreso" className={`form-control form-control-sm ${errores.fechas ? 'is-invalid' : ''}`} value={form.estadia.ingreso} onChange={handleChange} required /></div>
            <div className="col-6"><label className="small text-muted">Salida</label><input type="date" name="estadia.salida" className={`form-control form-control-sm ${errores.fechas ? 'is-invalid' : ''}`} value={form.estadia.salida} onChange={handleChange} required /></div>
          </div>
          <input type="number" name="estadia.personas" className="form-control form-control-sm mb-3" placeholder="Cant. Personas" value={form.estadia.personas} onChange={handleChange} required />

          <button type="submit" className="btn btn-success w-100 fw-bold">{reservaEditando ? 'Actualizar' : 'Guardar Reserva'}</button>
          {reservaEditando && <button type="button" className="btn btn-secondary w-100 mt-2" onClick={() => {setReservaEditando(null); setForm(estadoInicial)}}>Cancelar Edición</button>}
        </form>
      </div>
    </div>
  );
};
export default Formulario;