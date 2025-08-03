import React, { useState, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LoginForm.css';

const formReducer = (state, action) => {
    return {
        ...state,
        [action.name]: action.value
    }
}

const LoginForm = () => {
    const navigate = useNavigate();
    const [formData, dispatch] = useReducer(formReducer,{
        email: '',
        password: ''
    });
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        dispatch({name: e.target.name, value:e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
          const res = await axios.post(`${import.meta.env.VITE_SERVICE_URL}/auth/login`, formData);
          localStorage.setItem('userId', res.data.user.id);
          setMessage("Login successful!");
          navigate('/profile'); // Redirect to profile page after successful login
        } catch (error) {
          setMessage("Login failed.");
        }
        console.log(message)
    };

    return (
        <form onSubmit={handleSubmit}>
          <h2>Login</h2>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            value={formData.email}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            value={formData.password}
            required
          />
          <button type="submit">Login</button>
          <p>{message}</p>
        </form>
    );
}   


export default LoginForm;