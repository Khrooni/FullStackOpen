const Blog = ({ blog, handleLike, handleDelete, user }) => {
  if (!blog) {
    return null
  }

  return (
    <div className="blog">
      <h2>{blog.author}: {blog.title}</h2>

      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        {blog.likes} likes
        {user && <button onClick={() => handleLike(blog)}>like</button>}
      </div>
      <div>Added by {blog.user.name}</div>

      {user && blog.user.username === user.username && (
        <button onClick={() => handleDelete(blog)}>remove</button>
      )}
    </div>
  )
}

export default Blog