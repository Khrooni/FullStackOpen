const lodash = require('lodash')

// eslint-disable-next-line no-unused-vars
const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  const sum = (item1, item2) => {
    return item1 + item2.likes
  }

  return blogs.reduce(sum, 0)
}

const favoriteBlog = (blogs) => {
  const highestLikes = (favorite, blog) => {
    return favorite.likes > blog.likes ? favorite : blog
  }

  return blogs.reduce(highestLikes)
}

const mostBlogs = (blogs) => {
  const authorBlogCounts = lodash.countBy(blogs, 'author')

  const getBlogCount = (author) => {
    return authorBlogCounts[author]
  }

  const authorWithMostBlogs = lodash.maxBy(
    Object.keys(authorBlogCounts),
    getBlogCount
  )

  return {
    author: authorWithMostBlogs,
    blogs: authorBlogCounts[authorWithMostBlogs]
  }
}

const mostLikes = (blogs) => {
  const authorLikes = lodash.groupBy(blogs, 'author')

  const getTotalLikes = (author) => {
    return lodash.sumBy(authorLikes[author], 'likes')
  }

  const authorWithMostLikes = lodash.maxBy(
    Object.keys(authorLikes),
    getTotalLikes
  )

  return {
    author: authorWithMostLikes,
    likes: getTotalLikes(authorWithMostLikes)
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}