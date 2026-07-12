import React from 'react';

export const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h3>{title}</h3>
        <p className="text-muted">This module will be implemented in a future approved sprint.

Current Sprint:
Sprint 5.1 – Navigation Only

Business logic has not yet been implemented.</p>
      </div>
    </div>
  );
};
