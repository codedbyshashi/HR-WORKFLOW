import React from 'react';
import { Sidebar } from '../panels/Sidebar';
import { WorkflowCanvas } from '../canvas/WorkflowCanvas';
import { ConfigPanel } from '../panels/ConfigPanel';
import { SimulationPanel } from '../panels/SimulationPanel';
import { ActionBar } from './ActionBar';
import { useSimulation } from '../../hooks/useSimulation';

// ─── App Layout ──────────────────────────────────────────────────────────────

export const AppLayout: React.FC = () => {
  const { simState, simulate, resetSimulation } = useSimulation();

  return (
    <div className="app-layout">
      <ActionBar simState={simState} onSimulate={simulate} />
      <div className="app-layout__body">
        <Sidebar />
        <div className="app-layout__center">
          <WorkflowCanvas />
          <SimulationPanel simState={simState} onReset={resetSimulation} />
        </div>
        <ConfigPanel />
      </div>
    </div>
  );
};
