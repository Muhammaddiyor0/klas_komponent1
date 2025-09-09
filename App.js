import React, { Component } from 'react';
import TaskManager from './TaskManager';

class App extends Component {
  render() {
    return (
      <div>
        <h1>To-Do List (Class Components)</h1>
        <TaskManager />
      </div>
    );
  }
}

export default App;
