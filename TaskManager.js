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
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (storedTasks) {
      this.setState({ tasks: storedTasks });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.tasks !== this.state.tasks) {
      localStorage.setItem('tasks', JSON.stringify(this.state.tasks));
    }
  }

  addTask = (task) => {
    const newTask = {
      id: Date.now(),
      description: task.description,
      deadline: task.deadline,
      completed: false
    };
    this.setState({ tasks: [...this.state.tasks, newTask] });
  };

  toggleComplete = (id) => {
    const updated = this.state.tasks.map(task => {
      if (task.id === id) task.completed = !task.completed;
      return task;
    });
    this.setState({ tasks: updated });
  };

  deleteTask = (id) => {
    const filtered = this.state.tasks.filter(task => task.id !== id);
    this.setState({ tasks: filtered });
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