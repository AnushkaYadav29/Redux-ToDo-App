import React from 'react'
import AddTodo from './components/AddTodo'
import TodoFilter from './components/TodoFilter'
import TodoList from './components/TodoList'

const App = () => {
  return (
    <div className="app">
      <h1> Redux Todo App</h1>

      <AddTodo />

      <TodoFilter />

      <TodoList />
    </div>
  )
}

export default App