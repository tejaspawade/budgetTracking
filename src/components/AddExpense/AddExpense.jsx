import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AddExpense.css';

const categoryOptions = ['Food', 'Rent', 'Entertainment', 'Travel', 'Shopping', 'Other'];

const AddExpense = ({ onExpenseAdded, expense, onExpenseUpdated, onClose }) => {
  const [form, setForm] = useState({
    category: '',
    amount: '',
    date: '',
    note: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (expense) {
      setForm({
        category: expense.category || '',
        amount: expense.amount || '',
        date: expense.date ? expense.date.slice(0, 10) : '',
        note: expense.note || '',
      });
    } else {
      setForm({ category: '', amount: '', date: '', note: '' });
    }
  }, [expense]);

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userId = localStorage.getItem('userId');
      if (expense) {
        const res = await axios.put(
          `${import.meta.env.VITE_SERVICE_URL}/expenses/${expense._id}`,
          { ...form, userId }
        );
        setSuccess('Expense updated successfully!');
        setError(null);
        if (onExpenseUpdated) onExpenseUpdated(res.data);
      } else {
        const res = await axios.post(`${import.meta.env.VITE_SERVICE_URL}/expenses`, {
          ...form,
          userId,
        });
        setSuccess('Expense added successfully!');
        setError(null);
        setForm({ category: '', amount: '', date: '', note: '' });
        if (onExpenseAdded) onExpenseAdded(res.data);
      }
      if (onClose) onClose();
    } catch (err) {
      setError('Failed to save expense.');
      setSuccess(null);
    }
  };

  return (
    <div className="add-expense-container">
      <h2>{expense ? 'Edit Expense' : 'Add New Expense'}</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <form className="add-expense-form" onSubmit={handleSubmit}>
        <select
          value={form.category}
          onChange={(e) => handleInputChange('category', e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => handleInputChange('amount', e.target.value)}
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => handleInputChange('date', e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={form.note}
          onChange={(e) => handleInputChange('note', e.target.value)}
        />
        <button type="submit" className="add-expense-btn">
          {expense ? 'Update Expense' : 'Add Expense'}
        </button>
      </form>
    </div>
  );
};

export default AddExpense;