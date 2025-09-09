import React, { Component } from 'react';

class TaskList extends Component {
  render() {
    const { tasks, onToggleComplete, onDeleteTask } = this.props;
    return (
      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.description} — {task.deadline}
            <button onClick={() => onToggleComplete(task.id)}>
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button onClick={() => onDeleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    );
  }
}

export default TaskList;
