
import db from "../config/db.js";

// Get all blogs
export const getAllBlogs = async () => {
    const [rows] = await db.query(
        "SELECT * FROM blogs ORDER BY created_at DESC"
    );

    return rows;
};

// Get blog by ID
export const getBlogById = async (id) => {
    const [rows] = await db.query(
        "SELECT * FROM blogs WHERE id = ?",
        [id]
    );

    return rows[0];
};

// Create a new blog
export const createBlog = async (blogData) => {
    const { title, description, image, publish_date } = blogData;

    const [result] = await db.query(
        `INSERT INTO blogs
        (title, description, image, publish_date)
        VALUES (?, ?, ?, ?)`,
        [title, description, image, publish_date]
    );

    return result.insertId;
};

// Update blog
export const updateBlog = async (id, blogData) => {
    const { title, description, image, publish_date } = blogData;

    const [result] = await db.query(
        `UPDATE blogs
        SET title = ?, description = ?, image = ?, publish_date = ?
        WHERE id = ?`,
        [title, description, image, publish_date, id]
    );

    return result.affectedRows;
};

// Delete blog
export const deleteBlog = async (id) => {
    const [result] = await db.query(
        "DELETE FROM blogs WHERE id = ?",
        [id]
    );

    return result.affectedRows;
};
