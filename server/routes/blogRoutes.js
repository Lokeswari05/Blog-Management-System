import { Router } from "express";
import { addBlog, editBlog, fetchBlogById, fetchBlogs, removeBlog } from "../controller/blogController.js";
import upload from "../middleware/uploadMiddleware.js";

const blogRouter = Router();

blogRouter.get("/", fetchBlogs);
blogRouter.get("/:id", fetchBlogById);

blogRouter.post("/", upload.single("image"), addBlog);

blogRouter.put("/:id", upload.single("image"), editBlog);

blogRouter.delete("/:id", removeBlog);

export default blogRouter;