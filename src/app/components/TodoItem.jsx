"use client";

import { Delete } from "@mui/icons-material";
import {
  Checkbox,
  IconButton,
  ListItem,
  ListItemText,
  Paper,
} from "@mui/material";
import React from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo } from "../redux/todoSlice";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <Paper>
      <ListItem
        secondaryAction={
          <IconButton
            edge="end"
            color="end"
            onClick={() => dispatch(deleteTodo(todo.id))}
          >
            {" "}
            <Delete />{" "}
          </IconButton>
        }
      >
        <Checkbox
          checked={Boolean(todo.completed)}
          onChange={() => dispatch(toggleTodo(todo.id))}
        />

        <ListItemText
          primary={todo.text}
          secondary={todo.id}
          sx={{
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "gray" : "black",
          }}
        />
      </ListItem>
    </Paper>
  );
};

export default TodoItem;
