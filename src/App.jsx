import React, { useState } from 'react'
import AddExpenseForm from './components/AddExpenseForm'
import ExpenseList from './features/expenses/ExpenseList'
import Filter from './components/Filter'
import Landing from './Landing'

function App() {
  // Simple view toggle so we can add a landing page without adding a router
  const [view, setView] = useState('landing') // 'landing' | 'app'

  return (
    <div className="app-root">
      <nav style={{display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 18}}>
        <button onClick={() => setView('landing')} style={{padding: '8px 14px'}}>Home</button>
        <button onClick={() => setView('app')} style={{padding: '8px 14px'}}>Open App</button>
      </nav>

      {view === 'landing' ? (
        <Landing />
      ) : (
        <div className="max-w-xl mx-auto p-6">
          <h1 className="text-3xl font-bold mb-4 text-center">Expense Tracker</h1>
          <AddExpenseForm />
          <Filter />
          <ExpenseList />
        </div>
      )}
    </div>
  )
}

export default App


