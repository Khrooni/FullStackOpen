import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

const blog = {
  title: 'Test blog',
  author: 'Test author',
  url: 'https://testblog.com',
  likes: 5,
  user: {
    name: 'Test user',
    username: 'testUser'
  }
}

const user = {
  username: 'testUser'
}

const otherUser = {
  username: 'otherUser'
}

describe('Blog component', () => {
  test('renders blog information and likes to unauthenticated users, but no buttons', () => {
    render(
      <Blog
        blog={blog}
        user={null}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    expect(screen.getByText('Test blog')).toBeVisible()
    expect(screen.getByText('by Test author')).toBeVisible()
    expect(screen.getByText('https://testblog.com')).toBeVisible()
    expect(screen.getByText('5 likes')).toBeVisible()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('renders only the like button to an authenticated user who is not the creator', () => {
    render(
      <Blog
        blog={blog}
        user={otherUser}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    expect(screen.getByText('like')).toBeVisible()
    expect(screen.queryByText('remove')).not.toBeInTheDocument()
  })

  test('renders the delete button to the creator of the blog', () => {
    render(
      <Blog
        blog={blog}
        user={user}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    expect(screen.getByText('like')).toBeVisible()
    expect(screen.getByText('remove')).toBeVisible()
  })

  test('like button is clicked twice', async () => {
    const mockHandler = vi.fn()

    render(
      <Blog
        blog={blog}
        user={user}
        handleLike={mockHandler}
        handleDelete={() => {}}
      />
    )

    const userEventClicker = userEvent.setup()

    const likeButton = screen.getByText('like')
    await userEventClicker.click(likeButton)
    await userEventClicker.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})