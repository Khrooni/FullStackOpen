const Blog = require('../models/blog')
const User = require('../models/user')

const initialBlogs = [
  {
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7
  },
  {
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
    likes: 5
  }
]

const newBlog = {
  title: 'Test blog',
  author: 'Test author',
  url: 'https://reactpatterns.com/',
  likes: 10
}

const newBlogWithoutLikes = {
  title: 'Test blog',
  author: 'Test author',
  url: 'https://reactpatterns.com/'
}

const newBlogWithoutTitle = {
  author: 'Test author',
  url: 'https://reactpatterns.com/',
  likes: 10
}

const newBlogWithoutUrl = {
  title: 'Test blog',
  author: 'Test author',
  likes: 10
}

const nonExistingId = async () => {
  const blog = new Blog({
    title: 'Deleted blog',
    author: 'Test Author',
    url: 'https://delete.com',
    likes: 0
  })

  await blog.save()
  await blog.deleteOne()

  return blog._id.toString()
}

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map(user => user.toJSON())
}

module.exports = {
  initialBlogs,
  blogsInDb,
  nonExistingId,
  usersInDb,
  newBlog,
  newBlogWithoutLikes,
  newBlogWithoutTitle,
  newBlogWithoutUrl,
}