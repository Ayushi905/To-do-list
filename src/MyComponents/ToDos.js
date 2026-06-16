import React from 'react'
import ToDoItem from "./ToDoItem"
const ToDos = (props) => {
  return (
    <div className="container">
      <h3 className="text-center my-3">To Dos List</h3>
      <ToDoItem todo={props.todos[0]}/>
    </div>
  )
}

export default ToDos
