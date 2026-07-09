import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'
const AddTodo = () => {
    const[title,setTitle]=useState("");
    const dispatch=useDispatch();

    const handleSubmit=()=>{
        if(title==="")return;
        dispatch(addTodo(title));
        setTitle(" ");
    };
  return (
    <>
    <div className="addTodo">
            <input
                type="text"
                placeholder="Enter Todo"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button onClick={handleSubmit}>
                Add
            </button>
    </div>
    
    </>
  )
}

export default AddTodo