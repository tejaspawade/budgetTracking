import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import AddExpense from '../AddExpense/AddExpense';
import ExpensePdf from '../ExpensePdf/ExpensePdf';
import './ExpenseList.css';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');

  // Fetch expenses from the backend
  const fetchExpenses = useCallback(async () => {
    try {
      const userId = localStorage.getItem('userId');
      const res = await axios.get(`${import.meta.env.VITE_SERVICE_URL}/expenses/${userId}`);
      setExpenses(res.data);
    } catch (err) {
      setError('Failed to fetch expenses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  // Handle new expense addition
  const handleExpenseAdded = (newExpense) => {
    setExpenses((prev) => [...prev, newExpense]);
    setShowAddModal(false);
  };

  // Handle expense update
  const handleExpenseUpdated = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((exp) => (exp._id === updatedExpense._id ? updatedExpense : exp))
    );
    setEditingExpense(null);
  };

  // Handle expense deletion
  const handleDeleteExpense = async (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_SERVICE_URL}/expenses/${expenseId}`);
        setExpenses((prev) => prev.filter((exp) => exp._id !== expenseId));
      } catch (err) {
        setError('Failed to delete expense.');
      }
    }
  };

  // Get unique categories from expenses
  const categories = ['All', ...Array.from(new Set(expenses.map(exp => exp.category)))];

  // Filter expenses based on selected category
  const filteredExpenses =
    filterCategory === 'All'
      ? expenses
      : expenses.filter(e => e.category === filterCategory);

  return (
    <div>
      <div className={`expense-container ${showAddModal || editingExpense ? 'blur-background' : ''}`}>
        <h2>Your Expenses</h2>
        <select
          className="expense-filter"
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button className="expense-btn-add" onClick={() => setShowAddModal(true)}>
          Add Expense
        </button>

        {loading ? (
          <p>Loading expenses...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : filteredExpenses.length === 0 ? (
          <p>No expenses found.</p>
        ) : (
          <div className="expense-list">
            {filteredExpenses.map((expense) => (
              <div key={expense._id} className="expense-card">
                <ExpensePdf expense={expense} />
                <p>
                  <strong>Category:</strong> {expense.category}
                </p>
                <p>
                  <strong>Amount:</strong> ₹{expense.amount}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(expense.date).toLocaleDateString()}
                </p>
                <p>
                  <strong>Description:</strong> {expense.note || 'N/A'}
                </p>
                <button className="expense-btn" onClick={() => setEditingExpense(expense)}>
                  Edit
                </button>
                <button className="expense-btn delete" onClick={() => handleDeleteExpense(expense._id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-modal-btn" onClick={() => setShowAddModal(false)}>
              &times;
            </button>
            <AddExpense onExpenseAdded={handleExpenseAdded} onClose={() => setShowAddModal(false)} />
          </div>
        </div>
      )}

      {editingExpense && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-modal-btn" onClick={() => setEditingExpense(null)}>
              &times;
            </button>
            <AddExpense
              expense={editingExpense}
              onExpenseUpdated={handleExpenseUpdated}
              onClose={() => setEditingExpense(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;