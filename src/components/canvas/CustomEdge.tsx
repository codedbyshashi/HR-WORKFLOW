import React, { useCallback } from 'react';
import { getBezierPath, type EdgeProps } from '@xyflow/react';
import { useWorkflowContext } from '../../context/WorkflowContext';

const CustomEdgeComponent: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  selected,
}) => {
  const { edges } = useWorkflowContext();
  const { onEdgesChange } = useWorkflowContext();

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const handleDelete = useCallback(() => {
    onEdgesChange([{ type: 'remove', id }]);
  }, [id, onEdgesChange]);

  void edges;

  return (
    <>
      {/* Fat invisible hitbox */}
      <path
        d={edgePath}
        fill="none"
        stroke="transparent"
        strokeWidth={20}
        style={{ cursor: 'pointer' }}
      />
      {/* Visible edge */}
      <path
        d={edgePath}
        fill="none"
        stroke={selected ? 'var(--color-primary)' : 'var(--color-edge)'}
        strokeWidth={selected ? 3 : 2}
        className={`custom-edge ${selected ? 'custom-edge--selected' : ''}`}
        markerEnd="url(#workflow-arrowhead)"
      />
      {/* Delete button on select */}
      {selected && (
        <foreignObject
          x={labelX - 12}
          y={labelY - 12}
          width={24}
          height={24}
          className="edge-delete-wrapper"
        >
          <button
            className="edge-delete"
            onClick={handleDelete}
            title="Delete edge"
          >
            ×
          </button>
        </foreignObject>
      )}
    </>
  );
};

export const CustomEdge = React.memo(CustomEdgeComponent);
