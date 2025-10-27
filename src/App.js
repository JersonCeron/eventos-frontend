import logo from './logo.svg';
import './App.css';
import EventList from './components/EventList';
import EventForm from './components/EventForm';
import api from './api';
import React, { useState, useEffect } from 'react';

function App() {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);

  const fetchEvents = () => {
    api.get('/events')
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  };

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <div className="text-center my-4">
          <img  src="ticket-icon.png"  alt="Ícono de eventos"  style={{ width: '300px' }}  className="mb-3"/>
          {/* <h1 className="fw-bold">Gestor de Eventos</h1>
          <p className="text-muted">Bienvenido, crea y administra tus eventos de forma rápida y sencilla.</p> */}
        </div>
        <button className="btn btn-outline-primary mb-3"  onClick={() => setShowForm(!showForm)}>  {showForm ? 'Cancelar' : 'Crear nuevo evento'}</button>
        {showForm && (
          <EventForm
            onEventCreated={() => {
              fetchEvents();
              setShowForm(false); // ocultar después de guardar
            }}
            editingEvent={editingEvent}
            onEventUpdated={() => {
              fetchEvents();
              setEditingEvent(null);
              setShowForm(false);
            }}
          />
        )}
        <EventList
          events={events}
          onEventDeleted={fetchEvents}
          onEventEdited={setEditingEvent}
        />
      </div>
    </div>
  );
}

export default App;
