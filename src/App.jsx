import React from "react";
import Input from "./components/Input";
import { Container } from "react-bootstrap";
import TodoList from "./components/TodoList";
import './app.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Todo App</h2>
      <Input />
      <TodoList />
    </Container>
  );
};

export default App;
