import { useEffect, useState } from 'react'

export default function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 15))
        setLoading(false)
      })
      .catch((err) => {
        console.error('Ошибка загрузки постов:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p className="loading-text">Загрузка постов...</p>
  }

  return (
    <div className="page-container">
      <div className="cards-grid">
        {posts.map((post) => (
          <div className="card" key={post.id}>
            <h3 className="card-title">Title: {post.title}</h3>
            <p className="card-accent">
              Post #{post.id} | User ID: {post.userId}
            </p>
            <p className="card-text">Body: {post.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}