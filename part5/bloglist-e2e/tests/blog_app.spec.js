const { test, expect, beforeEach, describe } = require('@playwright/test')

const { loginWith, createBlog, createUser, likeBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await createUser(request, 'Test User', 'testUser', 'password')

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'testUser', 'password')

      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'testUser', 'wrong-password')

      await expect(page.getByText('invalid username or password')).toBeVisible()
      await expect(page.getByText('Test User logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'testUser', 'password')

      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await expect(page.getByText('Test blog Test author').first()).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByText('0 likes')).toBeVisible()

      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('1 likes')).toBeVisible()
    })

    test('the user who added the blog can delete it', async ({ page }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await page.getByRole('button', { name: 'view' }).click()
      page.on('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(page.getByText('Test blog Test author')).toHaveCount(0)
      await expect(page.getByText('Blog "Test blog" removed')).toBeVisible()
    })

    test('only the user who added the blog sees the delete button', async ({ page, request }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await page.getByRole('button', { name: 'logout' }).click()
      await createUser(request, 'Another User', 'anotherUser', 'password')
      await loginWith(page, 'anotherUser', 'password')
      await page.getByRole('button', { name: 'view' }).click()

      await expect(page.getByRole('button', { name: 'remove' })).toHaveCount(0)
    })

    test('blogs are arranged in the order according to the likes', async ({ page }) => {
      await createBlog(page, 'Blog with most likes', 'Author 1', 'https://blog1.com')
      // Sometimes new blog was attempted to be created before rendering changes, which caused problems
      await expect(page.locator('.blog').filter({ hasText: 'Blog with most likes' })).toBeVisible()

      await createBlog(page, 'Blog with second most likes', 'Author 2', 'https://blog2.com')
      await expect(page.locator('.blog').filter({ hasText: 'Blog with second most likes' })).toBeVisible()

      await createBlog(page, 'Blog with least likes', 'Author 3', 'https://blog3.com')
      await expect(page.locator('.blog').filter({ hasText: 'Blog with least likes' })).toBeVisible()

      await likeBlog(page, 'Blog with most likes', 3)
      await likeBlog(page, 'Blog with second most likes', 1)

      const blogs = page.locator('.blog')
      // console.log('Number of blogs:', await blogs.count())

      await expect(blogs.nth(0)).toContainText('Blog with most likes')
      await expect(blogs.nth(1)).toContainText('Blog with second most likes')
      await expect(blogs.nth(2)).toContainText('Blog with least likes')
    })
  })
})