
import {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog
} from "../models/Blog.js";
import fs from "node:fs/promises";
import path from "node:path";

// Get all blogs
export const fetchBlogs = async (req, res) => {
    try {
        const blogs = await getAllBlogs();

        res.status(200).json({
            success: true,
            count: blogs.length,
            data: blogs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch blogs",
            error: error.message
        });
    }
};

// Get blog by ID
export const fetchBlogById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        const blog = await getBlogById(id);
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        res.status(200).json({
            success: true,
            data: blog
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch blog",
            error: error.message
        });
    }
};

// Create blog
export const addBlog = async (req, res) => {
    try {
        const { title, description, publish_date } = req.body;

        const image = req.file
            ? `/uploads/${req.file.filename}`
            : req.body.image;

        if (!title || !description || !image || !publish_date) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const blogId = await createBlog({
            title,
            description,
            image,
            publish_date
        });

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            blogId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create blog",
            error: error.message
        });
    }
};

// Update blog
export const editBlog = async (req, res) => {
    try {
        const { id } = req.params;
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }
        const { title, description, publish_date } = req.body;

        const existingBlog = await getBlogById(id);
        if (!existingBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        const image = req.file
            ? `/uploads/${req.file.filename}`
            : req.body.image || existingBlog.image;

        if (typeof title !== "string" || !title.trim() ||
            typeof description !== "string" || !description.trim() ||
            !publish_date){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const updatedBlog = await updateBlog(id, {
            title: title.trim(),
            description: description.trim(),
            image,
            publish_date
        });

        if (updatedBlog === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

         // Delete previous image after successful update
        if (req.file && existingBlog.image?.startsWith("/uploads/")) {
            const oldImage = path.join(
                process.cwd(),
                existingBlog.image.replace(/^\/+/, "")
            );

            await fs.unlink(oldImage).catch(() => {});
        }

        res.status(200).json({
            success: true,
            message: "Blog updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update blog",
            error: error.message
        });
    }
};

// Delete blog
export const removeBlog = async (req, res) => {
    try {
        const { id } = req.params;
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

        const existingBlog = await getBlogById(id);

        if (!existingBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }
        const affectedRows = await deleteBlog(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

         if (existingBlog.image?.startsWith("/uploads/")) {
            const imagePath = path.join(
                process.cwd(),
                existingBlog.image.replace(/^\/+/, "")
            );

            await fs.unlink(imagePath).catch(() => {});
        }

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
