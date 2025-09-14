import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./slice/toDoSlice";

const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
});

export default store;
