import express from 'express';
import { BlogController } from './blog.controller';

const router = express.Router();

// Blog Routes
router.post('/', BlogController.createBlog);
router.get('/', BlogController.getAllBlogs);
router.get('/slug/:slug', BlogController.getBlogBySlug)
router.get('/:id', BlogController.getBlogById);
router.patch('/:id', BlogController.updateBlog);
router.delete('/:id', BlogController.deleteBlog);

export const BlogRoutes = router;
