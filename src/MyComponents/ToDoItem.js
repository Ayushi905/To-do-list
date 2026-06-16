import React from 'react'
import './ToDoItem.css'

const ToDoItem = ({todo}) => {
  return (
    <div>
      <h4>{todo.title}</h4>
      <p>{todo.desc}</p>
      <div className='buttons'>
        <button className="danger">Delete</button>
        <button className="success">Complete Task</button>
      </div>
      
    </div>
    
   
  )
}

export default ToDoItem
