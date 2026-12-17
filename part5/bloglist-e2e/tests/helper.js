const { expect } = require('@playwright/test')

const loginWith = async (page, username, password) => {
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('button', { name: 'create new blog' }).click()
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill(author)
  await page.getByLabel('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
}

const createUser = async (request, name, username, password) => {
  await request.post('/api/users', {
    data: {
      name,
      username,
      password
    }
  })
}

const likeBlog = async (page, title, numberOfLikes) => {
  const blog = page.locator('.blog').filter({ hasText: title })
  await blog.getByRole('button', { name: 'view' }).click()

  for (let i = 0; i < numberOfLikes; i++) {
    await blog.getByRole('button', { name: 'like' }).click()
    // Sometimes like was attempted before rendering changes, which caused problems
    await expect(blog).toContainText(`${i + 1} likes`)
  }
}

module.exports = { loginWith, createBlog, createUser, likeBlog }