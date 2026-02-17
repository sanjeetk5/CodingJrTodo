"use client";

import { CheckCircle, FormatListBulleted, PendingActions } from '@mui/icons-material';
import { Box, Chip } from '@mui/material';

import React from 'react'
import { useSelector } from 'react-redux';

const TodoStats = () => {
const todos = useSelector((state) => state.todos.todoList);

const total = todos.length;
const completed = todos.filter((todo) => todo.completed).length
const pending = total - completed

  return (
    <Box>
        <Chip icon={<FormatListBulleted/>} label={total}  />
        <Chip icon={<CheckCircle/>} label={completed} />
        <Chip icon={<PendingActions/>} label={pending} />
    </Box>
  )
}

export default TodoStats