import { Request, Response } from 'express'
import { IBlog } from './blog.interface'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { BlogService } from './blog.services'

// Create Blog
const createBlog = catchAsync(async (req: Request, res: Response) => {
  const blogData: IBlog = req.body
  const result = await BlogService.createBlog(blogData)

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'Blog created successfully',
    data: result,
  })
})

// Get All Blogs
const getAllBlogs = catchAsync(async (_req: Request, res: Response) => {
  const result = await BlogService.getAllBlogs()

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'All blogs retrieved successfully',
    data: result,
  })
})

// Get Blog by ID
const getBlogById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params
  const result = await BlogService.getBlogById(id)

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Blog retrieved successfully',
    data: result,
  })
})

// Update Blog
const updateBlog = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params
  const updateData: Partial<IBlog> = req.body

  const result = await BlogService.updateBlog(id, updateData)

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Blog updated successfully',
    data: result,
  })
})

// Delete Blog
const deleteBlog = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params
  const result = await BlogService.deleteBlog(id)

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Blog deleted successfully',
    data: result,
  })
})

const getBlogBySlug = catchAsync(async (req: Request, res: Response) => {
  const { slug } = req.params
  const result = await BlogService.getBlogBySlug(slug)

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Blog retrieved successfully',
    data: result,
  })
})

export const BlogController = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  getBlogBySlug,
}
