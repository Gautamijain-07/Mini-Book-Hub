// Navbar.js
import React from 'react';
import './Navbar.css';
import { useNavigate } from 'react-router-dom';
import { FiLogOut } from 'react-icons/fi'; // Install react-icons if not done

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">📘 MiniBookHub</div>
      <FiLogOut className="logout-icon" title="Logout" onClick={handleLogout} />
    </nav>
  );
}

export default Navbar;
