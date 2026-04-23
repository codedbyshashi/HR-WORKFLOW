import React, { useState, useCallback, useEffect } from 'react';
import { useWorkflowContext } from '../../context/WorkflowContext';
import { configSchemaRegistry } from '../../registry/configSchemaRegistry';
import { FormRenderer } from '../forms/FormRenderer';
import type { NodeConfig } from '../../types/nodes';

// ─── Config Panel (Right Panel) ──────────────────────────────────────────────

export const ConfigPanel: React.FC = () => {
  const { selectedNode, updateNodeConfig, deleteNode, selectNode } = useWorkflowContext();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Clear errors when switching nodes
  useEffect(() => {
    setFieldErrors({});
  }, [selectedNode?.id]);

  const handleChange = useCallback(
    (key: string, value: unknown) => {
      if (!selectedNode) return;

      const updated = { ...selectedNode.data.config, [key]: value } as NodeConfig;
      updateNodeConfig(selectedNode.id, updated);

      // Live inline validation
      const schema = configSchemaRegistry[updated.type];
      const errors = schema.validate(updated);
      setFieldErrors(errors);
    },
    [selectedNode, updateNodeConfig],
  );

  const handleDelete = useCallback(() => {
    if (!selectedNode) return;
    deleteNode(selectedNode.id);
  }, [selectedNode, deleteNode]);

  if (!selectedNode) {
    return (
      <div className="config-panel config-panel--empty">
        <div className="config-panel__empty-state">
          <span className="config-panel__empty-icon">👆</span>
          <p>Select a node to configure</p>
        </div>
      </div>
    );
  }

  const nodeType = selectedNode.data.config.type;
  const schema = configSchemaRegistry[nodeType];
  const config = selectedNode.data.config;

  return (
    <div className="config-panel">
      <div className="config-panel__header">
        <div className="config-panel__title-row">
          <span
            className="config-panel__icon"
            style={{ '--node-color': schema.color } as React.CSSProperties}
          >
            {schema.icon}
          </span>
          <h3 className="config-panel__title">{schema.label} Configuration</h3>
        </div>
        <div className="config-panel__actions">
          <button
            className="config-panel__close"
            onClick={() => selectNode(null)}
            title="Close panel"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="config-panel__body">
        <FormRenderer
          schema={schema.fields}
          values={config as unknown as Record<string, unknown>}
          errors={fieldErrors}
          onChange={handleChange}
        />
      </div>

      <div className="config-panel__footer">
        <button
          className="config-panel__delete"
          onClick={handleDelete}
        >
          🗑 Delete Node
        </button>
      </div>
    </div>
  );
};
