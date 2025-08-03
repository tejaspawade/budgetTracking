import React, { useState, useCallback, useEffect } from 'react';
import axios from 'axios';
import './AddBudget.css';

const categoryOptions = ['Food', 'Rent', 'Entertainment', 'Travel', 'Shopping', 'Other'];

const AddBudget = ({ budget, onBudgetUpdated, onBudgetAdded, onClose }) => {
  const [month, setMonth] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [categories, setCategories] = useState([{ category: '', limit: '' }]);

  useEffect(() => {
    if (budget) {
      setMonth(budget.month || '');
      setTotalAmount(budget.totalAmount || '');
      setCategories(
        budget.categoryLimits
        ? Object.entries(budget.categoryLimits).map(([category, limit]) => ({
            // Capitalize first letter to match categoryOptions
            category: category.charAt(0).toUpperCase() + category.slice(1).toLowerCase(),
            limit: limit.toString(),
          }))
        : [{ category: '', limit: '' }]
      );
    } else {
      setMonth('');
      setTotalAmount('');
      setCategories([{ category: '', limit: '' }]);
    }
  }, [budget]);

  const handleCategoryChange = useCallback((index, field, value) => {
    setCategories(prev => {
      const updated = [...prev];
      updated[index][field] = value;
      return updated;
    });
  }, []);

  const addCategory = useCallback(() => {
    setCategories(prev => [...prev, { category: '', limit: '' }]);
  }, []);

  const removeCategory = useCallback((index) => {
    setCategories(prev => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const userId = localStorage.getItem('userId');
      if (!userId) {
        alert('User not logged in.');
        return;
      }

      const categoryLimits = {};
      categories.forEach(item => {
        if (item.category && item.limit) {
          categoryLimits[item.category.toLowerCase()] = Number(item.limit);
        }
      });

      const budgetData = {
        userId,
        month,
        totalAmount: Number(totalAmount),
        categoryLimits,
      };

      try {
        let response;
        if (budget && budget._id) {
          // Edit mode
          response = await axios.put(
            `${import.meta.env.VITE_SERVICE_URL}/budgets/${budget._id}`,
            budgetData
          );
          alert('Budget updated successfully!');
          if (onBudgetUpdated) onBudgetUpdated(response.data);
        } else {
          // Add mode
          response = await axios.post(
            `${import.meta.env.VITE_SERVICE_URL}/budgets`,
            budgetData
          );
          alert('Budget added successfully!');
          if (onBudgetAdded) onBudgetAdded(response.data);
        }
        if (onClose) onClose();
      } catch (error) {
        console.error('Error saving budget:', error);
        alert('Failed to save budget.');
      }
    },
    [month, totalAmount, categories, budget, onBudgetUpdated, onBudgetAdded, onClose]
  );

  const sumLimits = categories.reduce((sum, item) => {
    const limit = Number(item.limit);
    return sum + (isNaN(limit) ? 0 : limit);
  }, 0);

  const isOverLimit = Number(totalAmount) > 0 && sumLimits > Number(totalAmount);

  return (
    <div className="add-budget-container">
      <h2>{budget ? 'Edit Budget' : 'Add Budget'}</h2>
      <form onSubmit={handleSubmit} className="add-budget-form">
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          required
          disabled={!!budget}
        />
        <input
          type="number"
          placeholder="Total Amount"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
          required
        />
        {isOverLimit && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            Warning: Total of category limits exceeds the total amount!
          </div>
        )}
        {categories.map((cat, index) => (
          <div key={index} className="category-row">
            <select
              value={cat.category}
              onChange={(e) => handleCategoryChange(index, 'category', e.target.value)}
              required
            >
              <option value="">Select Category</option>
              {categoryOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Limit"
              value={cat.limit}
              onChange={(e) => handleCategoryChange(index, 'limit', e.target.value)}
              required
            />
            {categories.length > 1 && (
              <button type="button" onClick={() => removeCategory(index)} className="remove-btn">Remove</button>
            )}
          </div>
        ))}

        <button type="button" onClick={addCategory} className="add-btn">Add Another Category</button>
        <button type="submit" className="submit-btn" disabled={isOverLimit}>
          {budget ? 'Update Budget' : 'Add Budget'}
        </button>
      </form>
    </div>
  );
};

export default AddBudget;