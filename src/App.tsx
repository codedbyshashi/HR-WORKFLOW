import React from 'react';
import { WorkflowProvider } from './context/WorkflowContext';
import { AppLayout } from './components/layout/AppLayout';

function App() {
  return (
    <WorkflowProvider>
      <AppLayout />
    </WorkflowProvider>
  );
}

export default App;
