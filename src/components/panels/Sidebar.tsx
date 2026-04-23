import React, { type DragEvent } from 'react';
import { configSchemaRegistry } from '../../registry/configSchemaRegistry';
import type { NodeType } from '../../types/nodes';

// ─── Sidebar / Node Palette ──────────────────────────────────────────────────

const nodeTypes = Object.entries(configSchemaRegistry) as Array<[NodeType, typeof configSchemaRegistry[NodeType]]>;

export const Sidebar: React.FC = () => {
  const handleDragStart = (event: DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/workflow-node-type', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="sidebar">
      <div className="sidebar__header">
        <h2 className="sidebar__title">Node Palette</h2>
        <p className="sidebar__subtitle">Drag nodes to canvas</p>
      </div>
      <div className="sidebar__nodes">
        {nodeTypes.map(([type, schema]) => (
          <div
            key={type}
            className="sidebar__node"
            draggable
            onDragStart={e => handleDragStart(e, type)}
            style={{ '--node-color': schema.color } as React.CSSProperties}
          >
            <span className="sidebar__node-icon">{schema.icon}</span>
            <span className="sidebar__node-label">{schema.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
