import React, { Component } from 'react';

class TaskForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      description: '',
      deadline: ''
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { description, deadline } = this.state;
    if (!description || !deadline) return; // валидация
    const task = {
      id: Date.now(),
      description,
      deadline,
      completed: false
    };
    this.props.onAddTask(task);
    this.setState({ description: '', deadline: '' });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input 
          type="text" 
          name="description" 
          placeholder="Task description"
          value={this.state.description}
          onChange={this.handleChange}
        />
        <input 
          type="date" 
          name="deadline" 
          value={this.state.deadline}
          onChange={this.handleChange}
        />
        <button type="submit">Add Task</button>
      </form>
    );
  }
}

export default TaskForm;
