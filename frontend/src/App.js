import React from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './components/Home';
import Register from './components/Register';
import Registrations from './components/Registrations';

function BackgroundShapes() {
  return (
    <div className="background-shapes">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/" className="logo">NexusTech</Link>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/registrations">Registrations</NavLink>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <>
      <BackgroundShapes />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/registrations" element={<Registrations />} />
      </Routes>
    </>
  );
}

export default App;
