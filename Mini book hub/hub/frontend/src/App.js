import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Signup from './Signup';
import Dashboard from './Dashboard';
import Home from './Home';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="logo">📖 MiniBookHub</div>
          <div className="nav-buttons">
            <Link to="/login"><button className="nav-btn">Login</button></Link>
            <Link to="/signup"><button className="nav-btn">Sign Up</button></Link>
          </div>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}


export default App;
