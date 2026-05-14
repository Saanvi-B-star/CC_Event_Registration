import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getEvents, createRegistration } from '../api';

function Register() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preselected = searchParams.get('track') || '';
  const [tracks, setTracks] = useState([]);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    tickets: 1,
    eventTrack: preselected,
    dietaryPreference: 'None',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    getEvents()
      .then((events) => {
        setTracks(events.map((e) => e.title));
        if (preselected && !form.eventTrack) {
          setForm((f) => ({ ...f, eventTrack: preselected }));
        }
      })
      .catch(() => {});
    // eslint-disable-next-line
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'tickets' ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await createRegistration(form);
      setMessage({ type: 'success', text: '✓ Registration successful! Redirecting...' });
      setTimeout(() => navigate('/registrations'), 1500);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.error || err.message,
      });
      setSubmitting(false);
    }
  };

  return (
    <div className="page page-register">
      <div className="container">
        <div className="registration-card">
          <div className="card-header">
            <h1>Register for the Summit</h1>
            <p>Secure your spot at NexusTech Summit 2026</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Jane Doe"
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
              />
            </div>
            <div className="form-group">
              <label>Event Track</label>
              <select
                name="eventTrack"
                value={form.eventTrack}
                onChange={handleChange}
                required
              >
                <option value="">Select a track...</option>
                {tracks.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Number of Tickets</label>
              <input
                type="number"
                name="tickets"
                value={form.tickets}
                onChange={handleChange}
                min="1"
                max="10"
                required
              />
            </div>
            <div className="form-group">
              <label>Dietary Preference</label>
              <select
                name="dietaryPreference"
                value={form.dietaryPreference}
                onChange={handleChange}
              >
                <option value="None">None</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Gluten-Free">Gluten-Free</option>
                <option value="Halal">Halal</option>
              </select>
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? <div className="spinner"></div> : 'Complete Registration'}
            </button>

            {message && (
              <div className={`message ${message.type}`}>{message.text}</div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
