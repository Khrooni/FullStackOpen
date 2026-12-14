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
describe('Blog component', () => {
  test('renders title and author, but not URL or likes by default', () => {
    render(
      <Blog
        blog={blog}
        user={user}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    expect(screen.getAllByText('Test blog Test author')[0]).toBeVisible()
    expect(screen.getByText('https://testblog.com')).not.toBeVisible()
    expect(screen.getByText('5 likes')).not.toBeVisible()
  })

  test('blog\'s URL and number of likes are shown when the button controlling the shown details has been clicked', async () => {
    render(
      <Blog
        blog={blog}
        user={user}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    const userEventClicker = userEvent.setup()
    const button = screen.getByText('view')

    await userEventClicker.click(button)

    expect(screen.getByText('https://testblog.com')).toBeVisible()
    expect(screen.getByText('5 likes')).toBeVisible()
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
    await userEventClicker.click(screen.getByText('view'))

    const likeButton = screen.getByText('like')
    await userEventClicker.click(likeButton)
    await userEventClicker.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})