import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEvents } from '../api';

function Home() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleRegister = (track) => {
    navigate(`/register?track=${encodeURIComponent(track)}`);
  };

  const scrollToEvents = () => {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <h1>The Future of Tech is Here</h1>
          <p>
            Join industry leaders and innovators at the NexusTech Summit 2026.
            Explore our specialized tracks and secure your spot today.
          </p>
          <button className="btn-primary" onClick={scrollToEvents}>
            Explore Tracks
          </button>
        </div>
      </header>

      <main id="events" className="events-section">
        <div className="section-header">
          <h2>Upcoming Tracks</h2>
          <p>Select a track to tailor your summit experience</p>
        </div>

        <div className="events-grid">
          {loading ? (
            <div className="loading-spinner"></div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : (
            events.map((event) => (
              <div key={event.id} className="event-card">
                <div
                  className="event-image"
                  style={{ backgroundImage: `url(${event.image})` }}
                ></div>
                <div className="event-details">
                  <div className="event-date">{event.date}</div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <button
                    className="btn-secondary"
                    onClick={() => handleRegister(event.title)}
                  >
                    Register Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;
