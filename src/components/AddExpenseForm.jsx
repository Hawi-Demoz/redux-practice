import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addExpense } from '../features/expenses/expensesSlice'
import { v4 as uuidv4 } from 'uuid'

export default function AddExpenseForm() {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !amount) return
    dispatch(addExpense({ id: uuidv4(), title, amount: parseFloat(amount), category }))
    setTitle('')
    setAmount('')
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded-md shadow-md">
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 m-2 border rounded"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="p-2 m-2 border rounded"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 m-2 border rounded"
      >
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>
      <button type="submit" className="bg-blue-500 text-white p-2 rounded m-2">
        Add Expense
      </button>
    </form>
  )
}


