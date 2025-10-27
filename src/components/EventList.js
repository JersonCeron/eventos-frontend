import React, { useState } from 'react';
import api from '../api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faMapMarkerAlt, faTicketAlt, faMoneyBillWave, faEdit, faTrash, faShoppingCart
} from '@fortawesome/free-solid-svg-icons';

function EventList({ events, onEventDeleted, onEventEdited }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [buyer, setBuyer] = useState({ name: '', email: '', quantity: 1 });

  const handleDelete = id => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      api.delete(`/events/${id}`)
        .then(() => onEventDeleted())
        .catch(err => console.error(err));
    }
  };

  const openModal = event => {
    setSelectedEvent(event);
    setBuyer({ name: '', email: '', quantity: 1 });
    setShowModal(true);
  };

  const handleConfirmPurchase = () => {
    if (!buyer.name || !buyer.email || buyer.quantity < 1) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    api.post(`/events/${selectedEvent.id}/sell`)
      .then(res => {
        alert(`¡Gracias ${buyer.name}! Compra confirmada: ${buyer.quantity} boleto(s).`);
        setShowModal(false);
        onEventDeleted();
      })
      .catch(err => {
        alert('No se pudo completar la compra.');
        console.error(err);
      });
  };

  return (
    <div className="row">
      {events.map(event => (
        <div key={event.id} className="col-md-6 mb-4">
          <div className="card shadow-sm border-0 h-100">
            {event.image_url && (
              <img
                src={event.image_url}
                alt={`Imagen de ${event.name}`}
                className="card-img-top rounded-top"
                style={{ objectFit: 'cover', height: '200px' }}
              />
            )}
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h4 className="card-title text-center text-dark fw-semibold"> {event.name}</h4><hr />
                <p className="text-muted"> <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />  {new Date(event.datetime).toLocaleString()}</p>
                <p className="text-muted"> <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />  {event.location}</p>
                <p className="text-muted"> <FontAwesomeIcon icon={faTicketAlt} className="me-2" />  Boletos disponibles: {event.remaining_tickets}</p>
                <p className="text-muted"> <FontAwesomeIcon icon={faMoneyBillWave} className="me-2" />  Precio: ${event.ticket_price}</p>
              </div>
              <div className="d-flex justify-content-between mt-3">
                <button className="btn btn-outline-warning btn-sm" onClick={() => onEventEdited(event)}><FontAwesomeIcon icon={faEdit} className="me-1" /> Editar</button>
                <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(event.id)}><FontAwesomeIcon icon={faTrash} className="me-1" /> Eliminar</button>
                <button className="btn btn-outline-success btn-sm" onClick={() => openModal(event)}><FontAwesomeIcon icon={faShoppingCart} className="me-1" /> Comprar</button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              {/* Encabezado */}
              <div className="modal-header">
                <h5 className="modal-title">Comprar boletos para {selectedEvent.name}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              {/* Cuerpo */}
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input
                      type="text"
                      className="form-control"
                      value={buyer.name}
                      onChange={e => setBuyer({ ...buyer, name: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Correo electrónico</label>
                    <input
                      type="email"
                      className="form-control"
                      value={buyer.email}
                      onChange={e => setBuyer({ ...buyer, email: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Cantidad de boletos</label>
                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      max={selectedEvent.remaining_tickets}
                      value={buyer.quantity}
                      onChange={e => setBuyer({ ...buyer, quantity: parseInt(e.target.value) })}
                    />
                  </div>
                </form>
              </div>

              {/* Pie */}
              <div className="modal-footer">
                <button className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                <button className="btn btn-outline-success" onClick={handleConfirmPurchase}>Confirmar compra</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventList;
