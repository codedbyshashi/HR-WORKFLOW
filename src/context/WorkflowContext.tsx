import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
  type PropsWithChildren,
} from 'react';
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type Edge,
  type NodeChange,
} from '@xyflow/react';
import type { WorkflowNode } from '../types/workflow';
import type { NodeConfig } from '../types/nodes';
import type { WorkflowAction } from './actions';

// ─── State ───────────────────────────────────────────────────────────────────

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: Edge[];
  selectedNodeId: string | null;
}

const initialState: WorkflowState = {
  nodes: [],
  edges: [],
  selectedNodeId: null,
};

// ─── Reducer ─────────────────────────────────────────────────────────────────

function workflowReducer(state: WorkflowState, action: WorkflowAction): WorkflowState {
  switch (action.type) {
    case 'ADD_NODE':
      return { ...state, nodes: [...state.nodes, action.payload] };

    case 'UPDATE_NODE_CONFIG': {
      const { id, config } = action.payload;
      const nodeIndex = state.nodes.findIndex(n => n.id === id);
      if (nodeIndex === -1) return state;

      const updatedNode: WorkflowNode = {
        ...state.nodes[nodeIndex],
        data: { ...state.nodes[nodeIndex].data, config },
      };

      const newNodes = [...state.nodes];
      newNodes[nodeIndex] = updatedNode;
      return { ...state, nodes: newNodes };
    }

    case 'DELETE_NODE_WITH_CLEANUP': {
      const id = action.payload;
      return {
        ...state,
        nodes: state.nodes.filter(n => n.id !== id),
        edges: state.edges.filter(e => e.source !== id && e.target !== id),
        selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
      };
    }

    case 'SET_NODES':
      return { ...state, nodes: action.payload };

    case 'SET_EDGES':
      return { ...state, edges: action.payload };

    case 'SELECT_NODE':
      return { ...state, selectedNodeId: action.payload };

    case 'SET_VALIDATION_ERRORS': {
      const errorsByNodeId = action.payload;
      const updatedNodes = state.nodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          validationErrors: errorsByNodeId[node.id] ?? [],
        },
      }));
      return { ...state, nodes: updatedNodes };
    }

    case 'CLEAR_VALIDATION_ERRORS': {
      const clearedNodes = state.nodes.map(node => ({
        ...node,
        data: { ...node.data, validationErrors: [] },
      }));
      return { ...state, nodes: clearedNodes };
    }

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

// ─── Context Type ────────────────────────────────────────────────────────────

interface WorkflowContextType {
  nodes: WorkflowNode[];
  edges: Edge[];
  selectedNodeId: string | null;
  selectedNode: WorkflowNode | null;
  addNode: (node: WorkflowNode) => void;
  updateNodeConfig: (id: string, config: NodeConfig) => void;
  deleteNode: (id: string) => void;
  selectNode: (id: string | null) => void;
  setValidationErrors: (errors: Record<string, string[]>) => void;
  clearValidationErrors: () => void;
  onNodesChange: OnNodesChange<WorkflowNode>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  reset: () => void;
  importWorkflow: (nodes: WorkflowNode[], edges: Edge[]) => void;
}

const WorkflowContext = createContext<WorkflowContextType | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export function WorkflowProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(workflowReducer, initialState);

  const addNode = useCallback((node: WorkflowNode) => {
    dispatch({ type: 'ADD_NODE', payload: node });
  }, []);

  const updateNodeConfig = useCallback((id: string, config: NodeConfig) => {
    dispatch({ type: 'UPDATE_NODE_CONFIG', payload: { id, config } });
  }, []);

  const deleteNode = useCallback((id: string) => {
    dispatch({ type: 'DELETE_NODE_WITH_CLEANUP', payload: id });
  }, []);

  const selectNode = useCallback((id: string | null) => {
    dispatch({ type: 'SELECT_NODE', payload: id });
  }, []);

  const setValidationErrors = useCallback((errors: Record<string, string[]>) => {
    dispatch({ type: 'SET_VALIDATION_ERRORS', payload: errors });
  }, []);

  const clearValidationErrors = useCallback(() => {
    dispatch({ type: 'CLEAR_VALIDATION_ERRORS' });
  }, []);

  const onNodesChange: OnNodesChange<WorkflowNode> = useCallback((changes: NodeChange<WorkflowNode>[]) => {
    const updated = applyNodeChanges(changes, state.nodes) as WorkflowNode[];
    dispatch({ type: 'SET_NODES', payload: updated });
  }, [state.nodes]);

  const onEdgesChange: OnEdgesChange = useCallback((changes) => {
    dispatch({
      type: 'SET_EDGES',
      payload: applyEdgeChanges(changes, state.edges),
    });
  }, [state.edges]);

  const onConnect: OnConnect = useCallback((connection) => {
    dispatch({
      type: 'SET_EDGES',
      payload: addEdge({ ...connection, type: 'custom' }, state.edges),
    });
  }, [state.edges]);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const importWorkflow = useCallback((nodes: WorkflowNode[], edges: Edge[]) => {
    dispatch({ type: 'SET_NODES', payload: nodes });
    dispatch({ type: 'SET_EDGES', payload: edges });
    dispatch({ type: 'SELECT_NODE', payload: null });
  }, []);

  const selectedNode = useMemo(
    () => state.nodes.find(n => n.id === state.selectedNodeId) ?? null,
    [state.nodes, state.selectedNodeId],
  );

  const contextValue = useMemo<WorkflowContextType>(
    () => ({
      nodes: state.nodes,
      edges: state.edges,
      selectedNodeId: state.selectedNodeId,
      selectedNode,
      addNode,
      updateNodeConfig,
      deleteNode,
      selectNode,
      setValidationErrors,
      clearValidationErrors,
      onNodesChange,
      onEdgesChange,
      onConnect,
      reset,
      importWorkflow,
    }),
    [
      state.nodes,
      state.edges,
      state.selectedNodeId,
      selectedNode,
      addNode,
      updateNodeConfig,
      deleteNode,
      selectNode,
      setValidationErrors,
      clearValidationErrors,
      onNodesChange,
      onEdgesChange,
      onConnect,
      reset,
      importWorkflow,
    ],
  );

  return React.createElement(WorkflowContext.Provider, { value: contextValue }, children);
}

// ─── Consumer Hook ───────────────────────────────────────────────────────────

export function useWorkflowContext(): WorkflowContextType {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflowContext must be used within a WorkflowProvider');
  }
  return context;
}
