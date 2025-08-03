import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './NavBar.css'; // Import the CSS for styling

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get the current route

  const handleHome = () => {
    navigate('/profile'); // Redirect to the UserProfile page
  };

  const handleLogout = () => {
    localStorage.removeItem('userId'); // Clear user data
    navigate('/'); // Redirect to the home page after logout
  };

  const isLoggedIn = !!localStorage.getItem('userId'); // Check if the user is logged in
  const isOnUserProfile = location.pathname === '/profile'; // Check if the current route is UserProfile

  return (
    <div className="navbar">
      <h1 className="navbar-title">FinTracker</h1>
      <div className="navbar-buttons">
        {isLoggedIn && !isOnUserProfile && ( // Conditionally render the Home button
          <button className="navbar-btn" onClick={handleHome}>
            Home
          </button>
        )}
        {isLoggedIn && ( // Conditionally render the Logout button
          <button className="navbar-btn logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default NavBar;