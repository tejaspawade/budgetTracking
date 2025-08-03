import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddBudget from '../AddBudget/AddBudget';
import './BudgetList.css';

const BudgetList = () => {
  const [budgets, setBudgets] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // For modal and editing
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const res = await axios.get(`${import.meta.env.VITE_SERVICE_URL}/budgets/${userId}`);
      const groupedBudgets = res.data.reduce((acc, budget) => {
        const { month } = budget;
        if (!acc[month]) acc[month] = [];
        acc[month].push(budget);
        return acc;
      }, {});
      setBudgets(groupedBudgets);
    } catch (err) {
      setError('Failed to fetch budgets.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (budget) => {
    setEditingBudget(budget);
    setShowBudgetModal(true);
  };

  const handleBudgetUpdated = (updatedBudget) => {
    setBudgets((prev) => {
      const newBudgets = { ...prev };
      const month = updatedBudget.month;
      newBudgets[month] = newBudgets[month].map((b) =>
        b._id === updatedBudget._id ? updatedBudget : b
      );
      return newBudgets;
    });
    setShowBudgetModal(false);
    setEditingBudget(null);
  };

  const handleDelete = async (budgetId) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_SERVICE_URL}/budgets/${budgetId}`);
        fetchBudgets();
      } catch (err) {
        setError('Failed to delete budget.');
      }
    }
  };

  return (
    <div className="budgets-container">
      {loading ? (
        <p>Loading budgets...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : Object.keys(budgets).length === 0 ? (
        <p>No budgets found. Add your first budget!</p>
      ) : (
        Object.keys(budgets).map((month) => (
          <div key={month} className="month-section">
            <h3>{month}</h3>
            <div className="budgets-list">
              {budgets[month].map((budget, index) => (
                <div key={index} className="budget-card">
                  <p>
                    <strong>Total Amount:</strong> ₹{budget.totalAmount}
                  </p>
                  <p>
                    <strong>Categories:</strong>
                  </p>
                  <ul>
                    {budget.categoryLimits &&
                      Object.entries(budget.categoryLimits).map(([category, limit], idx) => (
                        <li key={idx}>
                          {category}: ₹{limit}
                        </li>
                      ))}
                  </ul>
                  <button className="budget-btn edit" onClick={() => handleEdit(budget)}>
                    Edit
                  </button>
                  <button className="budget-btn delete" onClick={() => handleDelete(budget._id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {showBudgetModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              className="close-modal-btn"
              onClick={() => {
                setShowBudgetModal(false);
                setEditingBudget(null);
              }}
            >
              &times;
            </button>
            <AddBudget
              budget={editingBudget}
              onBudgetUpdated={handleBudgetUpdated}
              onClose={() => {
                setShowBudgetModal(false);
                setEditingBudget(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetList;