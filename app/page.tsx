"use client"
import { useState } from "react"
export default function IndexPage() {
  const [text, setText] = useState("")
  const [todos, setTodos] = useState([
    { id: 1, title: "Todo1" },
    { id: 2, title: "Todo2" },
    { id: 3, title: "Todo3" }
  ])

  const addTodo = () => {
    if (text === "") return
    const newTodo = {
      id: todos.length + 1,
      title: text
    }
    setTodos([...todos, newTodo])
    setText("")
  }
  return (
    <div className="todo-container">
      <div className="todo-top">
        <input
          className="todo-input"
          placeholder="Todo4"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          className="todo-button"
          onClick={addTodo}
        >
          AddTodo
        </button>
      </div>
      
      <div className="todo-list">
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}