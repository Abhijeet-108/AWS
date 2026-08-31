import React from 'react';
import './EmployeeCard.css';

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const initials = employee.name
    ? employee.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '??';

  return (
    <div className="employee-card">
      <div className="card-header">
        <div className="card-avatar">{initials}</div>
        <div className="card-identity">
          <h3 className="card-name">{employee.name}</h3>
          <span className="card-position">{employee.position}</span>
        </div>
      </div>

      <div className="card-details">
        <div className="card-detail-row">
          <span className="detail-label">Email</span>
          <span className="detail-value">{employee.email}</span>
        </div>
        <div className="card-detail-row">
          <span className="detail-label">Department</span>
          <span className="detail-value">{employee.department}</span>
        </div>
        <div className="card-detail-row">
          <span className="detail-label">Salary</span>
          <span className="detail-value salary">₹{Number(employee.salary).toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="card-actions">
        <button className="btn-card btn-edit" onClick={() => onEdit(employee)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
          Edit
        </button>
        <button className="btn-card btn-delete" onClick={() => onDelete(employee.id)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
