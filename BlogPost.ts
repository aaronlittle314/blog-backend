import { Schema, model } from 'mongoose'


export interface BlogPost {
  title: string
  body: string
  author: string
  date: Date
}

const BlogPostSchema = new Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: String, required: true },
  date: { type: Date, default: Date.now }
})

// ✅ Export the model with a distinct name
export const BlogPostModel = model('BlogPost', BlogPostSchema)