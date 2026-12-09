
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard.jsx";
import heroImage from "../src/assets/hero.png";
import {
    getBlogs,
    deleteBlog
} from "../services/blogServices.jsx";

function Home() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchBlogs = async () => {
        try {
            const data = await getBlogs();

            // Ensure the response is an array
            setBlogs(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || "Unable to load blogs.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    // Delete blog
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) return;

        try {
            await deleteBlog(id);

            setBlogs((prevBlogs) =>
                prevBlogs.filter((blog) => blog.id !== id)
            );
        } catch (err) {
            alert(err.message || "Failed to delete blog.");
        }
    };

    return (
        <div className="home-page">

            {/* HERO SECTION */}

            <section className="hero-section">

                <div className="hero-copy">

                    <p className="eyebrow">
                        A JOURNAL FOR CURIOUS DEVELOPERS
                    </p>

                    <h1>
                        Ideas worth
                        <br />
                        <span>building on..</span>
                    </h1>

                    <p className="hero-description">
                        Discover software development stories,
                        practical tutorials and fresh perspectives
                        from the world of technology.
                    </p>

                    <div className="hero-actions">

                        <a
                            href="#recent-posts"
                            className="hero-primary"
                        >
                            Explore the journal ↗
                        </a>

                        <Link
                            to="/create"
                            className="hero-secondary"
                        >
                            Share your story
                        </Link>

                    </div>

                    <div className="hero-note">
                        <span></span>
                        Build with curiosity. Share what you learn.
                    </div>

                </div>


                <div className="hero-visual">

                    <div className="hero-image-card">
                        <img
                            src={heroImage}
                            alt="Developer workspace illustration"
                            className="hero-image"
                        />
                    </div>

                </div>

            </section>

            {/* ALL BLOGS SECTION */}

            <section
                className="recent-section"
                id="recent-posts"
            >

                <div className="section-heading">

                    <div>
                        <p className="eyebrow">
                            FRESH FROM THE COMMUNITY
                        </p>

                        <h2>
                            Explore all stories
                        </h2>

                        <p className="section-description">
                            Discover articles, tutorials and
                            experiences shared by developers.
                        </p>
                    </div>

                    <Link
                        to="/create"
                        className="write-blog-link"
                    >
                        + Write an article
                    </Link>

                </div>

                {/* LOADING */}

                {loading && (
                    <p className="status-message">
                        Loading articles...
                    </p>
                )}

                {/* ERROR */}

                {!loading && error && (
                    <p className="status-message error">
                        {error}
                    </p>
                )}

                {/* EMPTY STATE */}

                {!loading && !error && blogs.length === 0 && (
                    <div className="empty-state">

                        <h3>Your journal starts here.</h3>

                        <p>
                            There are no blog posts yet.
                            Be the first to share your story.
                        </p>

                        <Link
                            to="/create"
                            className="hero-primary"
                        >
                            Create your first post ↗
                        </Link>

                    </div>
                )}

                {/* DISPLAY ALL BLOGS */}

                {!loading && !error && blogs.length > 0 && (

                    <div className="blog-grid">

                        {blogs.map((blog) => (

                            <BlogCard
                                key={blog.id}
                                blog={blog}
                                onDelete={handleDelete}
                            />

                        ))}

                    </div>

                )}

            </section>

            {/* FOOTER */}

            <footer className="site-footer">

                <div className="footer-brand">
                    <span className="logo-mark">&lt;/&gt;</span>
                    devjournal.
                </div>

                <p>
                    Made for people who love to build and share.
                </p>

                <span>© DevJournal</span>

            </footer>

        </div>
    );
}

export default Home;
