import { Paper, Typography, Button, Stack, Link } from '@mui/material'

const Blog = ({ blog, handleLike, handleDelete, user }) => {
  if (!blog) {
    return null
  }

  const isCreator = user && blog.user.username === user.username

  const mainStyle = { padding: 20, marginTop: 20 }
  const authorStyle = { color: 'grey.600' }
  const likesRowStyle = { alignItems: 'center' }

  return (
    <Paper className="blog" elevation={3} style={mainStyle}>
      <Stack spacing={1}>
        <div>
          <Typography variant="h4">{blog.title}</Typography>
          <Typography sx={authorStyle}>by {blog.author}</Typography>
        </div>
        <Link href={blog.url}>{blog.url}</Link>
        <Typography>Added by {blog.user.name}</Typography>

        <Stack direction="row" spacing={1} sx={likesRowStyle}>
          <Typography>{blog.likes} likes</Typography>
          {user && (
            <Button variant="contained" size="small" onClick={() => handleLike(blog)}>
              like
            </Button>
          )}
          {isCreator && (
            <Button
              variant="outlined"
              size="small"
              color="error"
              onClick={() => handleDelete(blog)}
            >
              remove
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  )
}

export default Blog