import React from 'react';
import TaskManager from './TaskManager';

function App() {
  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
      <h1>To-Do List (Class Components)</h1>
      <TaskManager />
    </div>
  );
}

export default App;