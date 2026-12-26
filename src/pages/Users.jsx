import { useEffect, useState } from 'react'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Ошибка загрузки пользователей:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p className="loading-text">Загрузка пользователей...</p>
  }

  return (
    <div className="page-container">
      <div className="cards-grid">
        {users.map((user) => (
          <div className="card" key={user.id}>
            <h3 className="card-title">Name: {user.name}</h3>
            <p className="card-accent">Email: {user.email}</p>
            <p className="card-text">Username: @{user.username}</p>
            <p className="card-text">Phone: {user.phone}</p>
            <p className="card-text">City: {user.address.city}</p>
            <p className="card-text">Company: {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}