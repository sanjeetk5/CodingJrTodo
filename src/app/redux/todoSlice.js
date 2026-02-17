import { loadTodosFromStorage } from "./localStorage"

const { createSlice } = require("@reduxjs/toolkit")

const initialState = {
    todoList : loadTodosFromStorage()
}


const todoSlice = createSlice({
    name : "todos",
    initialState,
    reducers:{
        addTodo : (state , action) => {
            state.todoList.push(action.payload)
        },

        deleteTodo : (state , action ) => {
            state.todoList = state.todoList.filter((todo) => todo.id !== action.payload)
        },

        toggleTodo : (state , action ) => {
            const clickedTodo = state.todoList.find((t) => t.id === action.payload);

            if(!clickedTodo) return;


            if(!clickedTodo.completed){
                state.todoList.forEach((todo)=> {
                    todo.completed = false;
                });
                clickedTodo.completed = true;
            }else{
                clickedTodo.completed = false;
            }
        }
    }
})


export const { addTodo , deleteTodo , toggleTodo } = todoSlice.actions;
export default todoSlice.reducer; 