
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { createBlog } from "../services/blogServices.jsx";

function CreateBlog() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        description: "",
        publish_date: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleImage = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("Please select a valid image");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("Image must be below 2 MB");
            return;
        }

        setError("");
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !form.title.trim() ||
            !form.description.trim() ||
            !form.publish_date ||
            !image
        ) {
            setError("Please fill all required fields");
            return;
        }

        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("description", form.description);
        formData.append("publish_date", form.publish_date);
        formData.append("image", image);

        try {
            await createBlog(formData);

            alert("Blog created successfully!");
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section className="form-page">

            <div className="form-intro">
                <Link to="/" className="back-link">
                    ← Back to journal
                </Link>

                <p className="eyebrow">
                    THE WRITER'S DESK
                </p>

                <h1>
                    Publish a new story.
                </h1>

                <p className="page-subtitle">
                    Share something useful, explain what you learned,
                    or document what you built.
                </p>
            </div>

            <form
                className="blog-form"
                onSubmit={handleSubmit}
            >

                <div className="form-card-heading">
                    <div>
                        

                        <div>
                            <h2>Article details</h2>
                            <p>Start with the essentials of your story.</p>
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
                        type="text"
                        name="title"
                        placeholder="e.g. Building my first React application"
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
                        placeholder="Write your article, tutorial or project story here..."
                        value={form.description}
                        onChange={handleChange}
                        required
                    />

                    <p className="form-note">
                        Tip: Keep paragraphs clear and explain your key learnings.
                    </p>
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
                            Cover image <span>*</span>
                        </label>

                        <label
                            className="upload-box"
                            htmlFor="image"
                        >
                            <span className="upload-symbol">↑</span>

                            <strong>
                                {image
                                    ? image.name
                                    : "Choose a cover image"}
                            </strong>

                            <small>
                                JPG, PNG or WEBP · Max 2 MB
                            </small>
                        </label>

                        <input
                            className="file-input-hidden"
                            id="image"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImage}
                            required
                        />
                    </div>

                </div>

                {preview && (
                    <div className="preview-wrap">
                        <img
                            className="image-preview"
                            src={preview}
                            alt="Selected cover preview"
                        />

                        <span>Image preview</span>
                    </div>
                )}

                {error && (
                    <p className="form-error">{error}</p>
                )}

                <div className="form-footer">
                    <p>
                        Your article will be added to the journal.
                    </p>

                    <button
                        className="form-submit"
                        type="submit"
                    >
                        Publish article ↗
                    </button>
                </div>

            </form>
        </section>
    );
}

export default CreateBlog;
