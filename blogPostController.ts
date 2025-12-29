import { NextFunction, Request, Response } from "express"
import { 
    getBlogPost, 
    getBlogPosts, 
    createBlogPost, 
    deleteBlogPost, 
    editBlogPost 
} from "../services "

// GET single blog post by ID
export const getBlogPostController = async (
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    console.log(req.params.id)
    const id = req.params.id

    const result = await getBlogPost(id)

    if (!result) {
        console.log('NOT FOUND')
        res.status(404).send('Not found')
        next()
        return 
    }

    res.send(result)
    next()
}

// GET all blog posts
export const getBlogPostsController = async (
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    const result = await getBlogPosts()
    res.send(result)
}

// CREATE a new blog post
export const createBlogPostController = async (
    req: Request, 
    res: Response, 
    next: NextFunction,
) => {
    const blogPost = req.body

    const result = await createBlogPost(blogPost)

    res.send({
        blogPost: result,
        success: true, 
        msg: ''
    })
}

// DELETE blog post by ID
export const deleteBlogPostController = async (
    req: Request, 
    res: Response, 
    next: NextFunction,
) => {
    const id = req.params.id
    const result = await deleteBlogPost(id)

    if (result) {
        res.send('Success')
    } else {
        res.send('Not found').status(404)
    }
}

// EDIT blog post by ID
export const editBlogPostController = async (
    req: Request, 
    res: Response, 
    next: NextFunction,
) => {
    const id = req.params.id
    const blogPost = req.body

    const result = await editBlogPost(id, blogPost)

    if (result) {
        res.send(result)
    } else {
        res.send('Not found').status(404)
    }
}