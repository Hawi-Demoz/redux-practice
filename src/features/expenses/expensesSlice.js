// create a slice for expenses
import { createSlice } from "@reduxjs/toolkit";

const expensesSlice = createSlice({
    name: "expenses",
    initialState: {
        list: [],
        filter: "all",
    },
    reducers: {
        addExpense: (state, action) => {
            state.list.push(action.payload);
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        deleteExpense: (state, action) => {
            state.list = state.list.filter(expense => expense.id !== action.payload);
        },
    },
});

export const { addExpense, setFilter, deleteExpense } = expensesSlice.actions;
export default expensesSlice.reducer;