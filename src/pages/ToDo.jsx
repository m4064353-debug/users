import { useEffect, useState } from 'react'
import '../scss/todo.scss'

export default function ToDo() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((res) => res.json())
      .then((data) => {
        setTodos(data.slice(0, 15))
        setLoading(false)
      })
      .catch((err) => {
        console.error('Oshibka zagruzki todo:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p className="loading-text">Zagruzka zadach...</p>
  }

  return (
    <div className="page-container">
      <div className="cards-grid">
        {todos.map((todo) => (
          <div className="card todo-card" key={todo.id}>
            <h3 className="card-title">Task: {todo.title}</h3>
            <p className="card-accent">
              ToDo #{todo.id} | User ID: {todo.userId}
            </p>
            <p className={`todo-status ${todo.completed ? 'is-done' : 'is-pending'}`}>
              Status: {todo.completed ? 'Completed' : 'Pending'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}