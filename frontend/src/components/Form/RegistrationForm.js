import React, { useState } from 'react';
import axios from 'axios';
import './RegistrationForm.css';  // အသစ်ဖန်တီးရမယ်

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/register', formData)
      .then(() => {
        alert('Registration successful! 🚀');
        setFormData({ name: '', email: '', position: '' });
      })
      .catch((err) => alert('Error: ' + err.message));
  };

  return (
    <div className="cyber-form-container">
      <h2 className="cyber-title">Register</h2>
      <form onSubmit={handleSubmit} className="cyber-form">
        <div className="input-group">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <span className="glow"></span>
        </div>

        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <span className="glow"></span>
        </div>

        <div className="input-group">
          <input
            type="text"
            name="position"
            placeholder="Position"
            value={formData.position}
            onChange={handleChange}
            required
          />
          <span className="glow"></span>
        </div>

        <button type="submit" className="cyber-button">
          <span>Register</span>
          <div className="button-glow"></div>
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;