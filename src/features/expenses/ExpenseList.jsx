import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteExpense } from './expensesSlice'

export default function ExpenseList() {
  const { list, filter } = useSelector((state) => state.expenses)
  const dispatch = useDispatch()

  const filtered = filter === 'all' ? list : list.filter(e => e.category === filter)
  const total = filtered.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-2">Expenses</h2>
      {filtered.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul>
          {filtered.map((exp) => (
            <li key={exp.id} className="flex justify-between p-2 border-b">
              <span>{exp.title} - {exp.category}</span>
              <span>${exp.amount.toFixed(2)}</span>
              <button
                onClick={() => dispatch(deleteExpense(exp.id))}
                className="text-red-500"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
      <h3 className="mt-4 font-bold">Total: ${total.toFixed(2)}</h3>
    </div>
  )
}


