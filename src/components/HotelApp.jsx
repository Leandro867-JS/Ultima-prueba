import React, { Fragment, useEffect, useState } from 'react';
import Formulario from './Formulario';
import ListaReservas from './ListaReservas';

const KEY = "hotelApp.reservas";

export default function HotelApp() {
  const [busqueda, setBusqueda] = useState('');
  const [reservaEditando, setReservaEditando] = useState(null);

  // Inicialización Perezosa: Lee el LocalStorage ANTES de iniciar el estado
  const [reservas, setReservas] = useState(() => {
    const storedReservas = localStorage.getItem(KEY);
    return storedReservas ? JSON.parse(storedReservas) : [];
  });
   
  
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(reservas));
  }, [reservas]);


  const guardarReserva = (reserva) => {
    console.log("Guardando", reserva);
    if (reservaEditando) {
      setReservas(reservas.map(r => r.id === reserva.id ? reserva : r));
      setReservaEditando(null);
    } else {
      const nuevaReserva = { ...reserva, id: crypto.randomUUID() }; 
      setReservas([...reservas, nuevaReserva]);
    }
  };

 
  const eliminarReserva = (id) => {
    if(window.confirm('¿Seguro que deseas eliminar esta reserva?')){
      setReservas(reservas.filter(r => r.id !== id));
    }
  };

  const reservasFiltradas = reservas.filter(r => {
    const termino = busqueda.toLowerCase();
    return (
      r.cliente.rut.toLowerCase().includes(termino) ||
      r.cliente.nombre.toLowerCase().includes(termino) ||
      r.numero.toString().includes(termino)
    );
  });

  return (
    <Fragment>
      <h2 className="text-center mb-4 text-primary"><i className="bi bi-building"></i> Sistema de Reservas de Hotel</h2>
      <div className="row">
        <div className="col-md-4">
          <Formulario 
            guardarReserva={guardarReserva} 
            reservaEditando={reservaEditando} 
            setReservaEditando={setReservaEditando} 
          />
        </div>
        <div className="col-md-8">
          <div className="input-group mb-3 shadow-sm">
            <span className="input-group-text bg-white"><i className="bi bi-search"></i></span>
            <input 
              type="search" 
              className="form-control" 
              placeholder="Buscar por RUT, Nombre o N° de Habitación..." 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <ListaReservas 
            reservas={reservasFiltradas} 
            eliminarReserva={eliminarReserva} 
            editarReserva={setReservaEditando} 
          />
        </div>
      </div>
    </Fragment>
  );
}