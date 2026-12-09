
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import SERVER_URL, {
    getBlog,
    updateBlog
} from "../services/blogServices.jsx";

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        description: "",
        publish_date: ""
    });

    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const data = await getBlog(id);

                setForm({
                    title: data.title,
                    description: data.description,
                    publish_date: String(data.publish_date).slice(0, 10)
                });

                setOldImage(data.image || "");
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !form.title.trim() ||
            !form.description.trim() ||
            !form.publish_date
        ) {
            setError("All fields are required");
            return;
        }

        if (
            image &&
            !["image/jpeg", "image/png", "image/webp"].includes(image.type)
        ) {
            setError("Invalid image format");
            return;
        }

        if (image && image.size > 2 * 1024 * 1024) {
            setError("Image must be below 2 MB");
            return;
        }

        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("description", form.description);
        formData.append("publish_date", form.publish_date);

        if (image) {
            formData.append("image", image);
        }

        try {
            await updateBlog(id, formData);

            alert("Blog updated successfully!");
            navigate(`/blog/${id}`);
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return (
            <p className="status-message loading">
                Loading article...
            </p>
        );
    }

    if (error && !form.title) {
        return (
            <p className="status-message error">
                {error}
            </p>
        );
    }

    const oldImagePath = oldImage.startsWith("/")
        ? oldImage
        : `/uploads/${oldImage}`;

    return (
        <section className="form-page">

            <div className="form-intro">
                <Link to="/" className="back-link">
                    ← Back to journal
                </Link>

                <p className="eyebrow">
                    REFINE YOUR STORY
                </p>

                <h1>
                    Edit your <span>article.</span>
                </h1>

                <p className="page-subtitle">
                    Make your updates and keep your readers in the loop.
                </p>
            </div>

            <form
                className="blog-form"
                onSubmit={handleSubmit}
            >

                <div className="form-card-heading">
                    <div>
                        <span className="form-step">✎</span>

                        <div>
                            <h2>Article details</h2>
                            <p>Update the content you want readers to see.</p>
                        </div>
                    </div>

                    <span className="required-note">
                        * Required fields
                    </span>
                </div>

                <div className="form-group">
                    <label htmlFor="title">
                        Article title <span>*</span>
                    </label>

                    <input
                        id="title"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">
                        Your story <span>*</span>
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">

                    <div className="form-group">
                        <label htmlFor="publish_date">
                            Publish date <span>*</span>
                        </label>

                        <input
                            id="publish_date"
                            type="date"
                            name="publish_date"
                            value={form.publish_date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">
                            Replace cover image
                        </label>

                        <label
                            className="upload-box"
                            htmlFor="image"
                        >
                            <span className="upload-symbol">↑</span>

                            <strong>
                                {image
                                    ? image.name
                                    : "Choose a new image"}
                            </strong>

                            <small>
                                Leave empty to keep current image
                            </small>
                        </label>

                        <input
                            className="file-input-hidden"
                            id="image"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) =>
                                setImage(e.target.files[0] || null)
                            }
                        />
                    </div>

                </div>

                {oldImage && (
                    <div className="preview-wrap">
                        <img
                            className="image-preview"
                            src={`${SERVER_URL}${oldImagePath}`}
                            alt="Current article cover"
                        />

                        <span>
                            {image
                                ? "New image selected"
                                : "Current cover image"}
                        </span>
                    </div>
                )}

                {error && (
                    <p className="form-error">{error}</p>
                )}

                <div className="form-footer">
                    <p>
                        Your existing article will be updated.
                    </p>

                    <button
                        className="form-submit"
                        type="submit"
                    >
                        Save changes ↗
                    </button>
                </div>

            </form>
        </section>
    );
}

export default EditBlog;
