import { Link, Routes, Route, Navigate } from 'react-router-dom'
import Users from './pages/Users'
import Posts from './pages/Posts'
import ToDo from './pages/ToDo'

export default function App() {
  return (
    <div>
      <header className="header">
        <div className="logo">MyLogo</div>

        <nav className="nav">
          <Link to="/users">Users</Link>
          <Link to="/posts">Posts</Link>
          <Link to="/todo">ToDo</Link>
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/users" />} />
          <Route path="/users" element={<Users />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/todo" element={<ToDo />} />
        </Routes>
      </main>
    </div>
  )
}