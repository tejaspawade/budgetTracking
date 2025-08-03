import React, { useState, useReducer} from "react";
import axios from "axios";
import "./LoginForm.css"; // Reusing the same styles

const formReducer = (state, action) => {
    return {
        ...state,
        [action.name]: action.value
    }
}

const RegisterForm = () => {
  const [formData, dispatch] = useReducer(formReducer, {
    name: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    dispatch({ name: e.target.name, value: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/auth/register`, formData);
      setMessage("Registered successfully!");
      dispatch({ name: "name"});
    } catch (error) {
        setMessage("Registration failed.");
    }
  };

  return (
    <div className="login-form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          value={formData.name}
          required
        />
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
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default RegisterForm;
