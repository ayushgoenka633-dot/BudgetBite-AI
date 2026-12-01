
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import './App.css'

function Home() {
  return (
    <div className="app">
      <header className="navbar">
        <h2>🍱 BudgetBite AI</h2>
        <div>
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/register" className="nav-link">Register</Link>
        </div>
      </header>

      <main className="dashboard">
        <h1>Welcome to BudgetBite AI</h1>
        <p>Plan your meals. Manage your budget. Eat smarter.</p>

        <div className="cards">
          <div className="card">
            <h3>🍽️ Meal Planner</h3>
            <p>Plan your daily meals.</p>
            <button>Plan Meals</button>
          </div>

          <div className="card">
            <h3>🛒 Grocery List</h3>
            <p>Manage your grocery items.</p>
            <button>View Groceries</button>
          </div>

          <div className="card">
            <h3>💰 Expenses</h3>
            <p>Track your daily expenses.</p>
            <button>Track Expenses</button>
          </div>
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
