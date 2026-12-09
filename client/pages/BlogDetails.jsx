
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import SERVER_URL, {
    getBlog
} from "../services/blogServices.jsx";

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const data = await getBlog(id);
                setBlog(data);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchBlog();
    }, [id]);

    if (error) {
        return (
            <p className="status-message error">
                {error}
            </p>
        );
    }

    if (!blog) {
        return (
            <p className="status-message loading">
                Loading article...
            </p>
        );
    }

    const imagePath = blog.image?.startsWith("/")
        ? blog.image
        : `/uploads/${blog.image}`;

    return (
        <article className="blog-details">

            <Link to="/" className="back-link">
                ← Back to journal
            </Link>

            <header className="detail-header">
                <p className="eyebrow">
                    DEVELOPER JOURNAL · FIELD NOTES
                </p>

                <h1>{blog.title}</h1>

                <p className="detail-date">
                    Published on{" "}
                    {String(blog.publish_date).slice(0, 10)}
                </p>
            </header>

            <img
                className="blog-detail-image"
                src={`${SERVER_URL}${imagePath}`}
                alt={blog.title}
            />

            <div className="detail-body">
                <p className="detail-kicker">THE STORY</p>

                <p className="blog-detail-description">
                    {blog.description}
                </p>
            </div>

            <div className="detail-actions">
                <Link
                    className="primary-btn"
                    to={`/edit/${blog.id}`}
                >
                    Edit article ↗
                </Link>

                <Link
                    className="secondary-link"
                    to="/"
                >
                    Explore more stories
                </Link>
            </div>

        </article>
    );
}

export default BlogDetails;
