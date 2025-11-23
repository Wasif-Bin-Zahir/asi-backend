import { StatusCodes } from 'http-status-codes'
import AppError from '../../errors/AppError'
import { Blog } from './blog.model'
import { IBlog } from './blog.interface'

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Create Blog
const createBlog = async (blogData: IBlog) => {
  const slug = slugify(blogData.title)
  const blog = await Blog.create({ ...blogData, slug })
  return blog
}

// Get All Blogs
const getAllBlogs = async () => {
  const blogs = await Blog.find().sort({ createdAt: -1 })
  return blogs
}

// Get Blog by ID
const getBlogById = async (id: string) => {
  const blog = await Blog.findById(id)

  if (!blog) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Blog not found')
  }

  return blog
}

// Update Blog
const updateBlog = async (id: string, updateData: Partial<IBlog>) => {
  const blog = await Blog.findById(id)

  if (!blog) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Blog not found')
  }

  const updatedBlog = await Blog.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  })

  return updatedBlog
}

// Delete Blog
const deleteBlog = async (id: string) => {
  const blog = await Blog.findByIdAndDelete(id)

  if (!blog) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Blog not found')
  }

  return blog
}

const getBlogBySlug = async (slug: string) => {
  const blog = await Blog.findOne({ slug })

  if (!blog) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Blog not found')
  }

  return blog
}

export const BlogService = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  getBlogBySlug,
}
