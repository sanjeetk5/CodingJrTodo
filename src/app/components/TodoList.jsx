"use client";


import { List, Typography } from '@mui/material';
import React from 'react'
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

const TodoList = () => {
    const todos = useSelector((state)=> state.todos.todoList);

    if(!todos || todos.length === 0){
        return(
            <Typography>
                No Todos to show
            </Typography>
        )
    }
  return (
    <List>
{todos.map((todo)=>(
    <TodoItem key={todo.id} todo = {todo} />
))}
    </List>
  )
}

export default TodoList