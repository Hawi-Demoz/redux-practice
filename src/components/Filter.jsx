import React from 'react'
import { useDispatch } from 'react-redux'
import { setFilter } from '../features/expenses/expensesSlice'

export default function Filter() {
  const dispatch = useDispatch()

  return (
    <div className="p-4">
      <select
        onChange={(e) => dispatch(setFilter(e.target.value))}
        className="p-2 border rounded"
      >
        <option value="all">All</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Other">Other</option>
      </select>
    </div>
  )
}


