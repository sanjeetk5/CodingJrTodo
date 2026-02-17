"use client";

import { PlaylistAdd } from '@mui/icons-material';
import { Box, Container, Divider, Paper, Typography } from '@mui/material';
import React from 'react'
import TodoForm from './TodoForm';
import TodoStats from './TodoStats';
import TodoList from './TodoList';

const TodoApp = () => {
  return (
    <Box sx={{minHeight:"100vh" , display:"flex" , justifyContent:"center" , alignItems:"center" , py:5}}>
<Container maxWidth="sm">
<Paper elevation={8}>
<Box>
    <PlaylistAdd color='primary'/>
    <Typography variant='h4' fontWeight="bold" sx={{fontSize:35}}/>
    <Typography>Todo Manager</Typography>
</Box>

<Divider/>

<TodoForm/>

<Box>
    <TodoStats/>
</Box>

<Divider/>

<TodoList/>

</Paper>
</Container>
    </Box>
  )
}

export default TodoApp