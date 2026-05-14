import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRegistrations, deleteRegistration } from '../api';

function Registrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getRegistrations()
      .then(setRegistrations)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete registration for ${name}?`)) return;
    try {
      await deleteRegistration(id);
      setRegistrations((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const stats = useMemo(() => {
    const total = registrations.length;
    const totalTickets = registrations.reduce((s, r) => s + r.tickets, 0);
    const uniqueTracks = new Set(registrations.map((r) => r.eventTrack)).size;
    return { total, totalTickets, uniqueTracks };
  }, [registrations]);

  return (
    <div className="page page-list">
      <div className="registrations-container">
        <div className="table-container">
          <div className="table-header">
            <h2>Event Registrations</h2>
            <p>All confirmed attendees for NexusTech Summit 2026</p>
          </div>

          {registrations.length > 0 && (
            <div className="stats-bar">
              <div className="stat-pill">
                <div className="stat-pill-label">Total Registrations</div>
                <div className="stat-pill-value">{stats.total}</div>
              </div>
              <div className="stat-pill">
                <div className="stat-pill-label">Total Tickets</div>
                <div className="stat-pill-value">{stats.totalTickets}</div>
              </div>
              <div className="stat-pill">
                <div className="stat-pill-label">Active Tracks</div>
                <div className="stat-pill-value">{stats.uniqueTracks}</div>
              </div>
            </div>
          )}

          {loading ? (
            <div className="loading-spinner"></div>
          ) : error ? (
            <div className="message error">{error}</div>
          ) : registrations.length === 0 ? (
            <div className="no-data-message">
              No registrations yet.{' '}
              <Link to="/register" style={{ color: '#a5b4fc' }}>
                Be the first to register →
              </Link>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Track</th>
                    <th>Tickets</th>
                    <th>Diet</th>
                    <th>Registered</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((r) => (
                    <tr key={r._id}>
                      <td>{r.fullName}</td>
                      <td>{r.email}</td>
                      <td>{r.phone}</td>
                      <td>
                        <span className="track-badge">{r.eventTrack}</span>
                      </td>
                      <td>{r.tickets}</td>
                      <td>{r.dietaryPreference}</td>
                      <td>
                        {new Date(r.registrationDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(r._id, r.fullName)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Registrations;
