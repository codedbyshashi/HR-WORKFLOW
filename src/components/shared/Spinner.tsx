import React from 'react';

export const Spinner: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <span
    className="spinner"
    style={{ width: size, height: size }}
    role="status"
    aria-label="Loading"
  />
);
