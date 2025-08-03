import React from 'react';
import Sidebar from '../components/Sidebar';
import BookList from '../components/BookList';
import '../assets/styles/Dashboard.css';

const DashboardPage = ({ onLogout }) => {
  return (
    <div className="dashboard">
      <Sidebar onLogout={onLogout} />
      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>Library Dashboard</h1>
        </header>
        <main className="dashboard-main">
          <BookList />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
