import {create} from 'zustand';
import {immer} from 'zustand/middleware/immer';

export interface DiagramNode {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
  opacity: number;
  zIndex: number;
}

export interface DiagramConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  type: string;
  strokeColor: string;
  strokeWidth: number;
  label?: string;
}

export interface CanvasState {
  zoom: number;
  panX: number;
  panY: number;
  selectedNodeIds: string[];
  selectedConnectionIds: string[];
}

interface DiagramStoreState {
  // Current editing state
  currentDiagramId: string | null;
  nodes: DiagramNode[];
  connections: DiagramConnection[];
  canvas: CanvasState;
  history: {
    past: Array<{nodes: DiagramNode[]; connections: DiagramConnection[]}>;
    future: Array<{nodes: DiagramNode[]; connections: DiagramNode[]}>;
  };

  // Actions
  setCurrentDiagram: (id: string | null) => void;
  addNode: (node: DiagramNode) => void;
  updateNode: (id: string, updates: Partial<DiagramNode>) => void;
  deleteNode: (id: string) => void;
  addConnection: (connection: DiagramConnection) => void;
  updateConnection: (id: string, updates: Partial<DiagramConnection>) => void;
  deleteConnection: (id: string) => void;
  setCanvasState: (updates: Partial<CanvasState>) => void;
  selectNodes: (ids: string[]) => void;
  selectConnections: (ids: string[]) => void;
  clearSelection: () => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
}

const initialCanvasState: CanvasState = {
  zoom: 1,
  panX: 0,
  panY: 0,
  selectedNodeIds: [],
  selectedConnectionIds: [],
};

export const useDiagramStore = create<DiagramStoreState>()(
  immer((set, get) => ({
    currentDiagramId: null,
    nodes: [],
    connections: [],
    canvas: initialCanvasState,
    history: {
      past: [],
      future: [],
    },

    setCurrentDiagram: id => {
      set(state => {
        state.currentDiagramId = id;
        state.nodes = [];
        state.connections = [];
        state.canvas = initialCanvasState;
        state.history = {past: [], future: []};
      });
    },

    addNode: node => {
      set(state => {
        state.history.past.push({
          nodes: [...state.nodes],
          connections: [...state.connections],
        });
        state.history.future = [];
        state.nodes.push(node);
      });
    },

    updateNode: (id, updates) => {
      set(state => {
        const index = state.nodes.findIndex(n => n.id === id);
        if (index !== -1) {
          state.history.past.push({
            nodes: [...state.nodes],
            connections: [...state.connections],
          });
          state.history.future = [];
          Object.assign(state.nodes[index], updates);
        }
      });
    },

    deleteNode: id => {
      set(state => {
        state.history.past.push({
          nodes: [...state.nodes],
          connections: [...state.connections],
        });
        state.history.future = [];
        state.nodes = state.nodes.filter(n => n.id !== id);
        state.connections = state.connections.filter(
          c => c.sourceNodeId !== id && c.targetNodeId !== id,
        );
      });
    },

    addConnection: connection => {
      set(state => {
        state.history.past.push({
          nodes: [...state.nodes],
          connections: [...state.connections],
        });
        state.history.future = [];
        state.connections.push(connection);
      });
    },

    updateConnection: (id, updates) => {
      set(state => {
        const index = state.connections.findIndex(c => c.id === id);
        if (index !== -1) {
          state.history.past.push({
            nodes: [...state.nodes],
            connections: [...state.connections],
          });
          state.history.future = [];
          Object.assign(state.connections[index], updates);
        }
      });
    },

    deleteConnection: id => {
      set(state => {
        state.history.past.push({
          nodes: [...state.nodes],
          connections: [...state.connections],
        });
        state.history.future = [];
        state.connections = state.connections.filter(c => c.id !== id);
      });
    },

    setCanvasState: updates => {
      set(state => {
        Object.assign(state.canvas, updates);
      });
    },

    selectNodes: ids => {
      set(state => {
        state.canvas.selectedNodeIds = ids;
      });
    },

    selectConnections: ids => {
      set(state => {
        state.canvas.selectedConnectionIds = ids;
      });
    },

    clearSelection: () => {
      set(state => {
        state.canvas.selectedNodeIds = [];
        state.canvas.selectedConnectionIds = [];
      });
    },

    undo: () => {
      const {past, future} = get().history;
      if (past.length === 0) return;

      set(state => {
        const previous = past[past.length - 1];
        state.history.past = past.slice(0, -1);
        state.history.future = [
          {nodes: [...state.nodes], connections: [...state.connections]},
          ...future,
        ];
        state.nodes = previous.nodes;
        state.connections = previous.connections;
      });
    },

    redo: () => {
      const {past, future} = get().history;
      if (future.length === 0) return;

      set(state => {
        const next = future[0];
        state.history.future = future.slice(1);
        state.history.past = [
          ...past,
          {nodes: [...state.nodes], connections: [...state.connections]},
        ];
        state.nodes = next.nodes;
        state.connections = next.connections;
      });
    },

    reset: () => {
      set(state => {
        state.currentDiagramId = null;
        state.nodes = [];
        state.connections = [];
        state.canvas = initialCanvasState;
        state.history = {past: [], future: []};
      });
    },
  })),
);
