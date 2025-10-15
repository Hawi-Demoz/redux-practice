import { configureStore } from '@reduxjs/toolkit'
import expensesReducer from '../features/expenses/expensesSlice'

const saveToLocalStorage = (state) => {
  localStorage.setItem('expenses', JSON.stringify(state.expenses.list))
}

const loadFromLocalStorage = () => {
  const data = localStorage.getItem('expenses')
  return data ? JSON.parse(data) : []
}

const store = configureStore({
  reducer: {
    expenses: expensesReducer,
  },
  preloadedState: {
    expenses: { list: loadFromLocalStorage(), filter: 'all' },
  },
})

store.subscribe(() => saveToLocalStorage(store.getState()))

export { store }
