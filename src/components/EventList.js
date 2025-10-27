import React from 'react';
import api from '../api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faMapMarkerAlt, faTicketAlt, faMoneyBillWave, faEdit, faTrash, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

function EventList({ events, onEventDeleted, onEventEdited }) {
  const handleDelete = id => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      api.delete(`/events/${id}`)
        .then(() => {
          onEventDeleted();
        })
        .catch(err => console.error(err));
    }
  };

  const handleBuy = id => {
    api.post(`/events/${id}/sell`)
        .then(res => {
        alert(res.data.message);
        onEventDeleted();
        })
        .catch(err => {
        if (err.response?.status === 400) {
            alert('No hay boletos disponibles');
        } else {
            console.error(err);
        }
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
                <h4 className="card-title text-center text-primary fw-semibold">
                  {event.name}
                </h4>
                <hr />
                <p className="text-muted">
                  <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
                  {new Date(event.datetime).toLocaleString()}
                </p>
                <p className="text-muted">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />
                  {event.location}
                </p>
                <p className="text-muted">
                  <FontAwesomeIcon icon={faTicketAlt} className="me-2" />
                  Boletos disponibles: {event.remaining_tickets}
                </p>
                <p className="text-muted">
                  <FontAwesomeIcon icon={faMoneyBillWave} className="me-2" />
                  Precio: ${event.ticket_price}
                </p>
              </div>
              <div className="d-flex justify-content-between mt-3">
                <button className="btn btn-outline-warning btn-sm"  onClick={() => onEventEdited(event)}>  <FontAwesomeIcon icon={faEdit} className="me-1" />  Editar</button>
                <button  className="btn btn-outline-danger btn-sm"  onClick={() => handleDelete(event.id)}>  <FontAwesomeIcon icon={faTrash} className="me-1" />  Eliminar</button>
                <button  className="btn btn-outline-success btn-sm"  onClick={() => handleBuy(event.id)}>  <FontAwesomeIcon icon={faShoppingCart} className="me-1" />  Comprar</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EventList;