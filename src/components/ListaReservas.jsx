const ListaReservas = ({ reservas, eliminarReserva, editarReserva }) => {
  if (reservas.length === 0) {
    return <div className="alert alert-warning text-center">No hay reservas registradas.</div>;
  }

  return (
    <div className="row">
      {reservas.map(reserva => (
        <div className="col-md-6 mb-3" key={reserva.id}>
          <div className="card h-100 shadow-sm border-0 border-start border-primary border-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="card-title text-primary mb-0">Habitación {reserva.numero}</h5>
                <span className="badge bg-secondary">{reserva.tipo}</span>
              </div>
              
              <p className="card-text small mb-1">
                <strong>Cliente:</strong> {reserva.cliente.nombre} ({reserva.cliente.rut})
              </p>
              <p className="card-text small mb-1">
                <strong>Ingreso:</strong> {reserva.estadia.ingreso} | <strong>Salida:</strong> {reserva.estadia.salida}
              </p>
              <p className="card-text small mb-2">
                <strong>Precio x Noche:</strong> ${reserva.precioNoche.toLocaleString('es-CL')}
              </p>
              
              <div className="mb-3">
                {reserva.caracteristicas.map((carac, index) => (
                  <span key={index} className="badge bg-light text-dark border me-1 mb-1">{carac}</span>
                ))}
              </div>

              <div className="d-flex gap-2">
                <button className="btn btn-outline-primary btn-sm w-50" onClick={() => editarReserva(reserva)}>
                  <i className="bi bi-pencil-square"></i> Editar
                </button>
                <button className="btn btn-outline-danger btn-sm w-50" onClick={() => eliminarReserva(reserva.id)}>
                  <i className="bi bi-trash"></i> Eliminar
                </button>
              </div>
            </div>
            <div className="card-footer bg-transparent text-muted text-end" style={{fontSize: '0.75rem'}}>
              Registrado: {reserva.fechaRegistro}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default ListaReservas;