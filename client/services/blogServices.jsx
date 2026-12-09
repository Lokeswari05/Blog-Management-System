
const SERVER_URL = "http://localhost:5000";
const API_URL = `${SERVER_URL}/api/blog`;

// Get all blogs
export const getBlogs = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch blogs");
    }

    const result = await response.json();
    return result.data;
};

// Get single blog
export const getBlog = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch blog");
    }

    const result = await response.json();
    return result.data;
};

// Create blog
export const createBlog = async (formData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to create blog");
    }

    return response.json();
};

// Update blog
export const updateBlog = async (id, formData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to update blog");
    }

    return response.json();
};

// Delete blog
export const deleteBlog = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete blog");
    }

    return response.json();
};

export default SERVER_URL;
