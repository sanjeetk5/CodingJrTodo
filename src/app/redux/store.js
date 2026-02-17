import { configureStore } from "@reduxjs/toolkit";
import { saveTodosToStorage } from "./localStorage";
import todoReducer from "./todoSlice"

export const store  = configureStore({
    reducer : {
        todos : todoReducer,
    }
});

store.subscribe(() => {
    const state = store.getState();
    saveTodosToStorage(state.todos.todoList)
})