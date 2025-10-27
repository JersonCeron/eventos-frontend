import React, { useState, useEffect } from 'react';
import api from '../api';

function EventForm({ onEventCreated, editingEvent, onEventUpdated }) {
  const [form, setForm] = useState({
    name: '',
    datetime: '',
    location: '',
    total_tickets: '',
    ticket_price: '',
    image_url: '',
  });

  useEffect(() => {
    if (editingEvent) {
      setForm({
        name: editingEvent.name,
        datetime: editingEvent.datetime.slice(0, 16),
        location: editingEvent.location,
        total_tickets: editingEvent.total_tickets,
        ticket_price: editingEvent.ticket_price,
      });
    }
  }, [editingEvent]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    const { name, datetime, location, total_tickets, ticket_price } = form;
    if (!name || !datetime || !location || !total_tickets || !ticket_price) {
      alert('Por favor completa todos los campos.');
      return;
    }

    const payload = {
      name,
      datetime,
      location,
      total_tickets: parseInt(total_tickets),
      ticket_price: parseFloat(ticket_price),
    };

    if (editingEvent) {
      api.put(`/events/${editingEvent.id}`, payload)
        .then(() => {
          onEventUpdated();
          setForm({
            name: '',
            datetime: '',
            location: '',
            total_tickets: '',
            ticket_price: '',
          });
        })
        .catch(err => console.error(err));
    } else {
      api.post('/events', payload)
        .then(() => {
          onEventCreated();
          setForm({
            name: '',
            datetime: '',
            location: '',
            total_tickets: '',
            ticket_price: '',
          });
        })
        .catch(err => console.error(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4">
      <h2 className="mb-3">
        {editingEvent ? 'Editar evento' : 'Crear nuevo evento'}
      </h2>
      <input
        className="form-control mb-2"
        name="name"
        placeholder="Nombre"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="datetime"
        type="datetime-local"
        value={form.datetime}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="location"
        placeholder="Ubicación"
        value={form.location}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="total_tickets"
        type="number"
        placeholder="Boletos"
        value={form.total_tickets}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="ticket_price"
        type="number"
        step="0.01"
        placeholder="Precio"
        value={form.ticket_price}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="image_url"
        placeholder="URL de la imagen (opcional)"
        value={form.image_url || ''}
        onChange={handleChange}
        />

      <button className="btn btn-primary">
        {editingEvent ? 'Actualizar evento' : 'Crear evento'}
      </button>
    </form>
  );
}

export default EventForm;