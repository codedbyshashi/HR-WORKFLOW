import React from 'react';
import type { ExecutionStatus } from '../../types/simulation';

const statusConfig: Record<ExecutionStatus, { label: string; className: string }> = {
  success: { label: 'Success', className: 'status-badge--success' },
  warning: { label: 'Warning', className: 'status-badge--warning' },
  error: { label: 'Error', className: 'status-badge--error' },
  skipped: { label: 'Skipped', className: 'status-badge--skipped' },
};

interface StatusBadgeProps {
  status: ExecutionStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status];
  return (
    <span className={`status-badge ${config.className}`}>
      {config.label}
    </span>
  );
};
