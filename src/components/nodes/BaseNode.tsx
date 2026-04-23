import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { WorkflowNodeData } from '../../types/workflow';
import type { NodeConfig } from '../../types/nodes';
import { configSchemaRegistry } from '../../registry/configSchemaRegistry';

// ─── BaseNode ────────────────────────────────────────────────────────────────
// Single canvas node component for all types. Visual variety from registry metadata.

function BaseNodeComponent({ data, selected }: NodeProps) {
  const nodeData = data as unknown as WorkflowNodeData;
  const config = nodeData.config as NodeConfig;
  const schema = configSchemaRegistry[config.type];
  const errors = nodeData.validationErrors as string[] | undefined;
  const hasErrors = errors && errors.length > 0;
  const title = ('title' in config ? (config as { title: string }).title : '') || schema.label;
  const isTerminal = config.type === 'start' || config.type === 'end';

  return (
    <div
      className={[
        'workflow-node',
        selected ? 'workflow-node--selected' : '',
        hasErrors ? 'workflow-node--error' : '',
      ].filter(Boolean).join(' ')}
      style={{ '--node-color': schema.color } as React.CSSProperties}
    >
      {config.type !== 'start' && (
        <Handle type="target" position={Position.Top} className="workflow-node__handle" />
      )}

      <div className="workflow-node__header">
        <span className="workflow-node__icon">{schema.icon}</span>
        <span className="workflow-node__title">{title}</span>
      </div>

      {!isTerminal && (
        <div className="workflow-node__type-label">{schema.label}</div>
      )}

      {hasErrors && (
        <span className="workflow-node__error-badge">
          {errors!.length}
        </span>
      )}

      {config.type !== 'end' && (
        <Handle type="source" position={Position.Bottom} className="workflow-node__handle" />
      )}
    </div>
  );
}

const BaseNode = React.memo(BaseNodeComponent);
export default BaseNode;
