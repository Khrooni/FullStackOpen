import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('BlogForm', () => {
  test('calls the event handler it received as props with the right details when a new blog is created', async () => {
    const mockHandler = vi.fn()
    const userEventClicker = userEvent.setup()

    render(<BlogForm createBlog={mockHandler} />)

    const titleInput = screen.getByLabelText('Title:')
    const authorInput = screen.getByLabelText('Author:')
    const urlInput = screen.getByLabelText('URL:')

    await userEventClicker.type(titleInput, 'Test blog')
    await userEventClicker.type(authorInput, 'Test author')
    await userEventClicker.type(urlInput, 'https://testblog.com')

    await userEventClicker.click(screen.getByText('create'))

    expect(mockHandler.mock.calls).toHaveLength(1)
    expect(mockHandler.mock.calls[0][0]).toEqual({
      title: 'Test blog',
      author: 'Test author',
      url: 'https://testblog.com'
    })
  })
})