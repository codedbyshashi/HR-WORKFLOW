import React, { useCallback, useMemo, type DragEvent } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type NodeTypes,
  type EdgeTypes,
  type DefaultEdgeOptions,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflowContext } from '../../context/WorkflowContext';
import { nodeRegistry } from '../../registry/nodeRegistry';
import { configSchemaRegistry } from '../../registry/configSchemaRegistry';
import { CustomEdge } from './CustomEdge';
import { EmptyCanvasOverlay } from './EmptyCanvasOverlay';
import type { NodeType } from '../../types/nodes';
import type { WorkflowNode, WorkflowNodeData } from '../../types/workflow';

// Defined OUTSIDE component — prevents recreation on render
const nodeTypes: NodeTypes = { ...(nodeRegistry as unknown as NodeTypes) };
const edgeTypes: EdgeTypes = { custom: CustomEdge as unknown as EdgeTypes['custom'] };
const defaultEdgeOptions: DefaultEdgeOptions = {
  type: 'custom',
  animated: false,
};

export const WorkflowCanvas: React.FC = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectNode,
    addNode,
  } = useWorkflowContext();

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: WorkflowNode) => {
      selectNode(node.id);
    },
    [selectNode],
  );

  const handlePaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  const handleDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData('application/workflow-node-type') as NodeType;
      if (!nodeType || !configSchemaRegistry[nodeType]) return;

      const reactFlowBounds = (event.target as HTMLElement).closest('.react-flow')?.getBoundingClientRect();
      if (!reactFlowBounds) return;

      const position = {
        x: event.clientX - reactFlowBounds.left - 75,
        y: event.clientY - reactFlowBounds.top - 25,
      };

      const schema = configSchemaRegistry[nodeType];
      const newNode: WorkflowNode = {
        id: crypto.randomUUID(),
        type: nodeType,
        position,
        data: {
          config: { ...schema.defaultConfig },
        },
      };

      addNode(newNode);
    },
    [addNode],
  );

  // Arrow marker definition
  const markerDefs = useMemo(
    () => (
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <marker
            id="workflow-arrowhead"
            markerWidth="12"
            markerHeight="12"
            refX="10"
            refY="6"
            orient="auto"
          >
            <path
              d="M 0 0 L 12 6 L 0 12 z"
              fill="var(--color-edge)"
              strokeWidth="0"
            />
          </marker>
        </defs>
      </svg>
    ),
    [],
  );

  return (
    <div className="canvas-container">
      {markerDefs}
      {nodes.length === 0 && <EmptyCanvasOverlay />}
      <ReactFlow<WorkflowNode>
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        deleteKeyCode="Delete"
        multiSelectionKeyCode="Shift"
        snapToGrid
        snapGrid={[15, 15]}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="var(--color-grid)" />
        <Controls className="canvas-controls" />
        <MiniMap
          className="canvas-minimap"
          nodeColor={(node) => {
            const data = node.data as WorkflowNodeData;
            const schema = configSchemaRegistry[data?.config?.type];
            return schema?.color ?? '#666';
          }}
          maskColor="rgba(0, 0, 0, 0.15)"
        />
      </ReactFlow>
    </div>
  );
};
