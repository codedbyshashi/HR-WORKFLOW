import React, { useCallback, useRef } from 'react';
import { useWorkflowContext } from '../../context/WorkflowContext';
import { useValidation } from '../../hooks/useValidation';
import { exportWorkflowJSON, importWorkflowJSON } from '../../utils/serialization';
import { Spinner } from '../shared/Spinner';
import type { SimulationState } from '../../types/simulation';

interface ActionBarProps {
  simState: SimulationState;
  onSimulate: () => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  simState,
  onSimulate,
}) => {
  const { nodes, edges, reset, importWorkflow } = useWorkflowContext();
  const { validate } = useValidation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isSimulating = simState.phase === 'executing' || simState.phase === 'validating' || simState.phase === 'serializing';
  const hasNodes = nodes.length > 0;

  const handleValidate = useCallback(() => {
    const result = validate();
    if (result.isValid) {
      alert('✅ Workflow is valid!');
    } else {
      alert(`⚠️ ${result.totalErrorCount} issue(s) found. Check node error badges.`);
    }
  }, [validate]);

  const handleExport = useCallback(() => {
    const json = exportWorkflowJSON(nodes, edges);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  const handleImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const json = event.target?.result as string;
        const result = importWorkflowJSON(json);
        if (result) {
          importWorkflow(result.nodes, result.edges);
        } else {
          alert('Invalid workflow file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    },
    [importWorkflow],
  );

  return (
    <div className="action-bar">
      <div className="action-bar__left">
        <h1 className="action-bar__title">HR Workflow Designer</h1>
      </div>

      <div className="action-bar__right">
        <button
          className="action-bar__btn action-bar__btn--secondary"
          onClick={handleValidate}
          disabled={!hasNodes}
          title="Validate workflow"
        >
          ✓ Validate
        </button>

        <button
          className="action-bar__btn action-bar__btn--primary"
          onClick={onSimulate}
          disabled={!hasNodes || isSimulating}
          title={!hasNodes ? 'Add nodes to simulate' : 'Run simulation'}
        >
          {isSimulating ? <Spinner size={14} /> : '▶'}
          {isSimulating ? ' Simulating...' : ' Simulate'}
        </button>

        <div className="action-bar__divider" />

        <button
          className="action-bar__btn action-bar__btn--ghost"
          onClick={handleExport}
          disabled={!hasNodes}
          title="Export workflow as JSON"
        >
          📥 Export
        </button>

        <button
          className="action-bar__btn action-bar__btn--ghost"
          onClick={handleImport}
          title="Import workflow from JSON"
        >
          📤 Import
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <button
          className="action-bar__btn action-bar__btn--ghost action-bar__btn--danger"
          onClick={reset}
          disabled={!hasNodes}
          title="Reset canvas"
        >
          🗑 Reset
        </button>
      </div>
    </div>
  );
};
