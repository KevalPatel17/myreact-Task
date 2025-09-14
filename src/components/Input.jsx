import React, { useState } from "react";
import { Form, InputGroup } from "react-bootstrap";
import ButtonComponent from "./ButtonComponent";
import { useDispatch } from "react-redux";
import { addTodo } from "../slice/toDoSlice";

const Input = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addTodo(text));
    setText("");
  };

  return (
    <InputGroup className="mb-3">
      <Form.Control
        placeholder="Enter todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <ButtonComponent onClick={handleAdd}>Add</ButtonComponent>
    </InputGroup>
  );
};

export default Input;
