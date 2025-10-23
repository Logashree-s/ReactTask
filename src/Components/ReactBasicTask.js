import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function ReactBasicTask() {
     const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        const existing = JSON.parse(localStorage.getItem('users')) || [];
        existing.push(formData);
        localStorage.setItem('users', JSON.stringify(existing));
        setFormData({ name: '', email: '', password: '' });
        // window.dispatchEvent(new Event("storage")); 
      };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h1></h1>
      <div>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required/>
      </div>
      <div>
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} type="email" required/>
      </div>
      <div>
        <input name="password" placeholder="Password" value={formData.password} onChange={handleChange} type="password" required/>
      </div>
      <button type="submit">Register</button>
    </form>
  )
}

export default ReactBasicTask
