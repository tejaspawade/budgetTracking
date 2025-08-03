import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginForm from './components/auth/LoginForm'
import RegisterForm from './components/auth/RegisterForm'
import AddBudget from './components/AddBudget/AddBudget'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserProfile from './components/UserProfile/UserProfile'
import ExpenseList from './components/ExpenseList/ExpenseList'
import BudgetList from './components/BudgetList/BudgetList'
import NavBar from './components/NavBar/NavBar'

function App() {

  return (
    <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/budgets" element={<BudgetList />} />
        <Route path="/expenses" element={<ExpenseList />} />
        <Route path="/add-budget" element={<AddBudget />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
