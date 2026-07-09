import React from 'react'
import { useDispatch } from "react-redux";
import { setFilter } from "../features/todo/todoSlice";

const TodoFilter = () => {
    const dispatch=useDispatch();
      return (
        <div className="filter">
        <select
            onChange={(e) =>
                dispatch(setFilter(e.target.value))
            }
        >

            <option value="all">
                All
            </option>

            <option value="completed">
                Completed
            </option>

            <option value="pending">
                Pending
            </option>

        </select>
    </div>
    );
}

export default TodoFilter