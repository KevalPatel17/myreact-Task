import React, { useState } from "react";
import { ListGroup, Form } from "react-bootstrap";
import ButtonComponent from "./ButtonComponent";
import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, removeTodo, updateTodo } from "../slice/toDoSlice";

const ToDoList = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleUpdate = (id) => {
    if (editText.trim() === "") return;
    dispatch(updateTodo({ id, newName: editText }));
    setEditId(null);
    setEditText("");
  };

  return (
    <ListGroup>
      {todos.map((todo) => (
        <ListGroup.Item
          key={todo.id}
          className="d-flex justify-content-between align-items-center"
        >
          <div>
            {editId === todo.id ? (
              <Form.Control
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleUpdate(todo.id)}
              />
            ) : (
              <span className={todo.completed ? "completed" : ""}>
                {todo.name}
              </span>
            )}
          </div>

          <div>
            <ButtonComponent
              variant={todo.completed ? "secondary" : "success"}
              onClick={() => dispatch(toggleTodo(todo.id))}
            >
              {todo.completed ? "Incomplete" : "Complete"}
            </ButtonComponent>

            {editId === todo.id ? (
              <>
                <ButtonComponent variant="success" onClick={() => handleUpdate(todo.id)}>
                  Save
                </ButtonComponent>
                <ButtonComponent variant="secondary" onClick={() => setEditId(null)}>
                  Cancel
                </ButtonComponent>
              </>
            ) : (
              <>
                <ButtonComponent
                  variant="warning"
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.name);
                  }}
                >
                  Edit
                </ButtonComponent>
                <ButtonComponent
                  variant="danger"
                  onClick={() => dispatch(removeTodo(todo.id))}
                >
                  Delete
                </ButtonComponent>
              </>
            )}
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default ToDoList;
