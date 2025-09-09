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
    if (!this.state.description.trim() || !this.state.deadline.trim()) return;
    this.props.onAddTask({
      description: this.state.description,
      deadline: this.state.deadline
    });
    this.setState({ description: '', deadline: '' });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          name="description"
          placeholder="Task description"
          value={this.state.description}
          onChange={this.handleChange}
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <input
          type="date"
          name="deadline"
          value={this.state.deadline}
          onChange={this.handleChange}
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button type="submit">Add Task</button>
      </form>
    );
  }
}

export default TaskForm;