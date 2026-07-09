import React from 'react'
import { useDispatch } from 'react-redux'
import{
    deleteTodo,
    toggleTodo,
    editTodo
}from "../features/todo/todoSlice"

const TodoItem = ({todo}) => {
  const dispatch = useDispatch();

    const handleEdit = () => {

        const newTitle = prompt("Edit Todo", todo.title);

        if (newTitle) {
            dispatch(editTodo({
                id: todo.id,
                title: newTitle
            }));
        }
    };

    return (

        <li>

  <div>

    <div
      className={
        todo.completed
          ? "todo-title completed"
          : "todo-title"
      }
    >
      {todo.title}
    </div>

    <div className="status">
      {todo.completed ? " Completed" : " Pending"}
    </div>

  </div>

  <div className="buttons">

    <button
      className="complete"
      onClick={() => dispatch(toggleTodo(todo.id))}
    >
      {todo.completed ? "Undo" : "Complete"}
    </button>

    <button
      className="edit"
      onClick={handleEdit}
    >
      Edit
    </button>

    <button
      className="delete"
      onClick={() => dispatch(deleteTodo(todo.id))}
    >
      Delete
    </button>

  </div>

</li>
    );
}

export default TodoItem;