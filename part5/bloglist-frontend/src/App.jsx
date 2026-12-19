
import { useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate, useNavigate, useMatch } from 'react-router-dom'
import { Container } from '@mui/material'

import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'
import NavigationBar from './components/NavigationBar'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

  const navigate = useNavigate()

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })

    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  useEffect(() => {
    const getBlogs = async () => {
      const blogs = await blogService.getAll()
      setBlogs(blogs)
    }

    getBlogs()
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const loggedInUser = await loginService.login({ username, password })

      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(loggedInUser)
      )

      blogService.setToken(loggedInUser.token)
      setUser(loggedInUser)
      setUsername('')
      setPassword('')

      showNotification(`Successfully logged in as ${loggedInUser.name}`)
      navigate('/')
    } catch (error) {
      showNotification(
        error.response?.data?.error || 'Wrong username or password',
        'error'
      )
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    showNotification('Successfully logged out')
    navigate('/')
  }

  const handleLike = async (blog) => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user.id
    }

    const returnedBlog = await blogService.update(blog.id, updatedBlog)

    setBlogs(blogs.map(oldBlog =>
      oldBlog.id === blog.id ? returnedBlog : oldBlog
    ))
  }

  const handleDelete = async (blog) => {
    const confirmDelete = window.confirm(
      `Remove blog "${blog.title}" by ${blog.author}?`
    )

    if (confirmDelete) {
      try {
        await blogService.remove(blog.id)

        setBlogs(blogs.filter(oldBlog => oldBlog.id !== blog.id))

        showNotification(`Blog "${blog.title}" removed`)
        navigate('/')
      } catch (error) {
        showNotification(
          error.response?.data?.error || 'Failed to remove blog',
          'error'
        )
      }
    }
  }

  const addBlog = async (newBlog) => {
    try {
      const createdBlog = await blogService.create(newBlog)

      setBlogs(blogs.concat(createdBlog))

      showNotification(`A new blog "${createdBlog.title}" added`)
      navigate('/')
    } catch (error) {
      showNotification(
        error.response?.data?.error || 'Failed to create blog',
        'error'
      )
    }
  }

  return (
    <Container>
      <div>
        <NavigationBar user={user} handleLogout={handleLogout} />

        <Notification notification={notification} />

        <Routes>
          <Route path="/" element={<BlogList blogs={blogs} />} />

          <Route path="/create" element={
            user
              ? <BlogForm createBlog={addBlog} />
              : <Navigate replace to="/login" />
          } />

          <Route path="/login" element={
            user
              ? <Navigate replace to="/" />
              : <LoginForm
                username={username}
                password={password}
                handleUsernameChange={({ target }) => setUsername(target.value)}
                handlePasswordChange={({ target }) => setPassword(target.value)}
                handleSubmit={handleLogin}
              />
          } />

          <Route path="/blogs/:id" element={
            <Blog
              blog={blog}
              handleLike={handleLike}
              handleDelete={handleDelete}
              user={user}
            />
          } />
        </Routes>
      </div>
    </Container>
  )
}

export default App
