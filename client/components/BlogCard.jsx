
import { Link } from "react-router-dom";
import SERVER_URL from "../services/blogServices.jsx";

function BlogCard({ blog, onDelete }) {
    const imagePath = blog.image?.startsWith("/")
        ? blog.image
        : `/uploads/${blog.image}`;

    return (
        <article className="blog-card">
            <Link to={`/blog/${blog.id}`} className="blog-card-visual">
                <img
                    className="blog-card-image"
                    src={`${SERVER_URL}${imagePath}`}
                    alt={blog.title}
                />
                
            </Link>

            <div className="blog-card-content">
                <p className="blog-date">
                    <span className="date-dot"></span>
                    {String(blog.publish_date).slice(0, 10)}
                </p>

                <h3>
                    <Link to={`/blog/${blog.id}`}>
                        {blog.title}
                    </Link>
                </h3>

                <p className="blog-card-description">
                    {blog.description}
                </p>

                <div className="card-actions">
                    <Link
                        className="text-link"
                        to={`/blog/${blog.id}`}
                    >
                        Read article ↗
                    </Link>

                    <Link
                        className="edit-link"
                        to={`/edit/${blog.id}`}
                    >
                        Edit
                    </Link>

                    <button
                        type="button"
                        className="delete-btn"
                        onClick={() => onDelete(blog.id)}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </article>
    );
}

export default BlogCard;
