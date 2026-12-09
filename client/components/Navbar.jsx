
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header className="site-header">
            <nav className="navbar">
                <Link to="/" className="logo">
                    <span className="logo-mark">&lt;/&gt;</span>
                    <span>devjournal<span className="logo-dot">.</span></span>
                </Link>

                <div className="nav-links">
                    <NavLink to="/" end>Home</NavLink>
                    <a href="/#recent-posts">Explore</a>
                    <Link to="/create" className="create-btn">
                        + Write an article
                    </Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
