import React, { Component } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

class TaskManager extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: []
    };
  }

  componentDidMount() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    this.setState({ tasks });
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.tasks !== this.state.tasks) {
      localStorage.setItem('tasks', JSON.stringify(this.state.tasks));
    }
  }

  addTask = (task) => {
    this.setState({ tasks: [...this.state.tasks, task] });
  };

  toggleComplete = (id) => {
    const tasks = this.state.tasks.map(task => {
      if (task.id === id) task.completed = !task.completed;
      return task;
    });
    this.setState({ tasks });
  };

  deleteTask = (id) => {
    const tasks = this.state.tasks.filter(task => task.id !== id);
    this.setState({ tasks });
  };

  render() {
    return (
      <div>
        <TaskForm onAddTask={this.addTask} />
        <TaskList 
          tasks={this.state.tasks} 
          onToggleComplete={this.toggleComplete} 
          onDeleteTask={this.deleteTask} 
        />
      </div>
    );
  }
}

export default TaskManager;
