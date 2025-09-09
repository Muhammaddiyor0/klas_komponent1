import React from 'react';

class TaskList extends React.Component {
  render() {
    const { tasks, onToggleComplete, onDeleteTask } = this.props;

    return (
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li
            key={task.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '10px',
              background: '#f0f0f0',
              padding: '10px',
              borderRadius: '5px',
              textDecoration: task.completed ? 'line-through' : 'none'
            }}
          >
            <span
              onClick={() => onToggleComplete(task.id)}
              style={{ cursor: 'pointer' }}
            >
              {task.description} (Deadline: {task.deadline})
            </span>
            <button onClick={() => onDeleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    );
  }
}

export default TaskList;
