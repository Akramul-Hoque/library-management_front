import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/styles/Sidebar.css';

const Sidebar = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored tokens or user data
    localStorage.removeItem('authToken'); // Clear any stored tokens
    // Call the logout function passed from parent component
    if (onLogout) {
      onLogout();
    }
    // Navigate to login page
    navigate('/login');
  };

  const handleNavigation = (path) => {
    // In a real app, you might want to implement actual navigation
    // For now, we'll just log the navigation
    console.log('Navigate to:', path);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Library Pro</h2>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li>
            <a href="#" className="nav-link active" onClick={(e) => { e.preventDefault(); handleNavigation('/dashboard'); }}>
              <span className="nav-icon">📚</span>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavigation('/my-books'); }}>
              <span className="nav-icon">📚</span>
              <span>My Books</span>
            </a>
          </li>
          <li>
            <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavigation('/add-book'); }}>
              <span className="nav-icon">➕</span>
              <span>Add New Book</span>
            </a>
          </li>
          <li>
            <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavigation('/members'); }}>
              <span className="nav-icon">👥</span>
              <span>Members</span>
            </a>
          </li>
          <li>
            <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavigation('/settings'); }}>
              <span className="nav-icon">⚙️</span>
              <span>Settings</span>
            </a>
          </li>
          <li>
            <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
              <span className="nav-icon">🚪</span>
              <span>Logout</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
