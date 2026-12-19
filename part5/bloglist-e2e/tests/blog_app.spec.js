const { test, expect, beforeEach, describe } = require('@playwright/test')

const { loginWith, createBlog, createUser } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await createUser(request, 'Test User', 'testUser', 'password')

    await page.goto('/')
  })

  test('Login form is displayed properly', async ({ page }) => {
    await page.getByRole('link', { name: 'login' }).click()

    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'testUser', 'password')

      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'testUser', 'wrong-password')

      await expect(page.getByText('invalid username or password')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'testUser', 'password')

      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await expect(page.getByText('A new blog "Test blog" added')).toBeVisible()
      await expect(page.getByRole('link', { name: 'Test blog by Test author' })).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await page.getByRole('link', { name: 'Test blog by Test author' }).click()
      await expect(page.getByText('0 likes')).toBeVisible()

      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('1 likes')).toBeVisible()
    })

    test('the user who added the blog can delete it', async ({ page }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await page.getByRole('link', { name: 'Test blog by Test author' }).click()
      page.on('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(page.getByText('Blog "Test blog" removed')).toBeVisible()
      await expect(page.getByRole('link', { name: 'Test blog by Test author' })).toHaveCount(0)
    })

    test('only the user who added the blog sees the delete button', async ({ page, request }) => {
      await createBlog(page, 'Test blog', 'Test author', 'https://testblog.com')

      await page.getByRole('button', { name: 'logout' }).click()
      await createUser(request, 'Another User', 'anotherUser', 'password')
      await loginWith(page, 'anotherUser', 'password')
      await page.getByRole('link', { name: 'Test blog by Test author' }).click()

      await expect(page.getByRole('button', { name: 'remove' })).toHaveCount(0)
    })
  })
})