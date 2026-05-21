import React from 'react';
import { dummyPGs } from '../data/dummyPGs';
import './Dashboard.css';

const AdminDashboard = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage users and properties across the platform.</p>
      </div>

      <div className="dashboard-content">
        <div className="admin-stats">
          <div className="stat-card">
            <h3>Total PGs</h3>
            <p className="stat-value">{dummyPGs.length}</p>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <p className="stat-value">124</p>
          </div>
          <div className="stat-card">
            <h3>Pending Approvals</h3>
            <p className="stat-value">5</p>
          </div>
        </div>

        <section className="dashboard-section">
          <h2>Manage Properties</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Property Name</th>
                <th>Location</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {dummyPGs.map(pg => (
                <tr key={pg.id}>
                  <td>{pg.name}</td>
                  <td>{pg.location}</td>
                  <td>{pg.type}</td>
                  <td>
                    <span className={`status-badge ${pg.status}`}>
                      {pg.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-edit">Edit</button>
                    <button className="btn-delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
