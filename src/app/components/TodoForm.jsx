"use client";

import { Add } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todoSlice";

const TodoForm = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === "") return;

    dispatch(
      addTodo({
        id: Date.now(),
        text: text.trim(),
        completed: false,
      }),
    );
    setText("");
  };
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <TextField
        fullWidth
        label="Add a new Task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd}
      />

      <Button variant="contained" startIcon={<Add/>} onClick={handleAdd}>Add</Button>
    </Box>
  );
};

export default TodoForm;
