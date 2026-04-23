import React from 'react';
import type { SimulationState } from '../../types/simulation';
import { StatusBadge } from '../shared/StatusBadge';
import { Spinner } from '../shared/Spinner';

interface SimulationPanelProps {
  simState: SimulationState;
  onReset: () => void;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
  simState,
  onReset,
}) => {
  if (simState.phase === 'idle') return null;

  // Error state
  if (simState.phase === 'error') {
    return (
      <div className="sim-panel sim-panel--error">
        <div className="sim-panel__header">
          <h3 className="sim-panel__title">⚠️ Simulation Failed</h3>
          <button className="sim-panel__close" onClick={onReset}>✕</button>
        </div>
        <div className="sim-panel__error">
          <p>{simState.error}</p>
          <button className="sim-panel__retry" onClick={onReset}>
            Dismiss
          </button>
        </div>
      </div>
    );
  }

  // Loading states
  if (simState.phase === 'validating' || simState.phase === 'serializing') {
    return (
      <div className="sim-panel">
        <div className="sim-panel__header">
          <h3 className="sim-panel__title">
            <Spinner size={14} />
            {simState.phase === 'validating' ? 'Validating workflow...' : 'Preparing simulation...'}
          </h3>
        </div>
      </div>
    );
  }

  // Execution & Complete
  return (
    <div className="sim-panel">
      <div className="sim-panel__header">
        <h3 className="sim-panel__title">
          {simState.phase === 'complete' ? '✅ Simulation Complete' : ''}
          {simState.phase === 'executing' && <><Spinner size={14} /> Executing...</>}
        </h3>
        <button className="sim-panel__close" onClick={onReset}>✕</button>
      </div>

      <div className="sim-timeline">
        {simState.steps.map((step, i) => (
          <div
            key={`${step.nodeId}-${i}`}
            className={[
              'sim-step',
              `sim-step--${step.status}`,
              i === simState.currentStepIndex && simState.phase === 'executing'
                ? 'sim-step--active'
                : '',
            ].filter(Boolean).join(' ')}
          >
            <div className="sim-step__connector" />
            <div className="sim-step__dot" />
            <div className="sim-step__content">
              <div className="sim-step__header">
                <span className="sim-step__type">{step.nodeType}</span>
                <span className="sim-step__title">{step.nodeTitle}</span>
                <StatusBadge status={step.status} />
              </div>
              <p className="sim-step__message">{step.message}</p>
              <span className="sim-step__time">{step.duration}ms</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
