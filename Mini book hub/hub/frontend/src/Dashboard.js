import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// import { FiLogOut } from 'react-icons/fi';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) navigate('/login');
  }, [navigate, user]);

  if (!user) return null;

  // const handleLogout = () => {
  //   localStorage.removeItem("user");
  //   navigate("/login");
  // };

  const sections = [
    "fictional", "historical", "horror", "romantic", "scientific", "comedy", "kids"
  ];

  return (
    <div>
      {/* <nav className="navbar">
        <div className="logo">📚 MiniBookHub</div>
        <FiLogOut className="logout-icon" title="Logout" onClick={handleLogout} />
      </nav> */}

      <div className="form-container">
        <h2>Welcome, {user.name} 👋</h2>
        <p>Email: {user.email}</p>

        <div className="sections">
          {sections.map(section => (
            <Link key={section} to={`/section/${section}`} className="section-link">
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;