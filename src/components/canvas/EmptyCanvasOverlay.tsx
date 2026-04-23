import React from 'react';

export const EmptyCanvasOverlay: React.FC = () => (
  <div className="empty-canvas">
    <div className="empty-canvas__icon">🔧</div>
    <h3 className="empty-canvas__title">Design Your Workflow</h3>
    <p className="empty-canvas__text">
      Drag nodes from the left panel to start building your HR workflow
    </p>
    <div className="empty-canvas__hint">
      <span className="empty-canvas__step">▶ Start</span>
      <span className="empty-canvas__arrow">→</span>
      <span className="empty-canvas__step">📋 Task / ✅ Approval</span>
      <span className="empty-canvas__arrow">→</span>
      <span className="empty-canvas__step">⏹ End</span>
    </div>
  </div>
);
