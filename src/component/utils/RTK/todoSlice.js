import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [
    { id: 0, todo: "Wake up", completed: false },
    { id: 1, todo: "Code", completed: false },
    { id: 2, todo: "Eat", completed: false },
    { id: 3, todo: "Sleep", completed: false },
    { id: 4, todo: "repeat", completed: false },
  ],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: state.todos.length,
        todo: action.payload,
        completed: false,
      };
      state.todos = [...state.todos, newTodo];
    },
    todoDelete: (state, action) => {
      const id = action.payload;

      state.todos = state.todos.filter((todo) => {
        return todo.id !== id;
      });
    },
    todoToggle: (state, action) => {
      const id = action.payload;
      state.todos = state.todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        } else {
          return todo;
        }
      });
    },
  },
});

export const todoActions = todoSlice.actions;

export default todoSlice.reducer;
