import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';
import expenseImg from '../../assets/5501375.png';
import budgetImg from '../../assets/12634592.png';
import addBudget from '../../assets/add-budget1.png';
import insights from '../../assets/insights.png';

const UserProfile = () => {
  const navigate = useNavigate();

  const handleAddBudget = () => {
    navigate('/add-budget');
  };

  const handleViewExpenses = () => {
    navigate('/expenses');
  };

  const handleViewBudgets = () => {
    navigate('/budgets');
  };

  return (
    <div className="profile-container">
      <h2>Welcome to Your Profile!</h2>
      <div className="profile-cards">
        <div className="profile-card" onClick={handleAddBudget}>
          <img src={addBudget} alt="Add Budget" className="profile-card-img" />
          <h3>Add Budget</h3>
        </div>
        <div className="profile-card" onClick={handleViewExpenses}>
          <img src={expenseImg} alt="My Expenses" className="profile-card-img" />
          <h3>My Expenses</h3>
        </div>
        <div className="profile-card" onClick={handleViewBudgets}>
          <img src={budgetImg} alt="My Budgets" className="profile-card-img" />
          <h3>My Budgets</h3>
        </div>
        <div className="profile-card" onClick={handleViewBudgets}>
          <img src={insights} alt="My Budgets" className="profile-card-img" />
          <h3>Insights</h3>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;