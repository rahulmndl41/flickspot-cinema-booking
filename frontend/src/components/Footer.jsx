import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>
            FLICK<span>SPOT</span>
          </h2>

          <p>Your Movie. Your Moment.</p>

          <p className="footer-description">
            Discover movies, explore cinemas, and book your next
            unforgettable movie experience.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/cinemas">Cinemas</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQs</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

        <div className="footer-social">
          <h3>Contact & Follow</h3>

          <div className="social-icons">
            <a
              href="mailto:rahulmndl4141@gmail.com"
              aria-label="Email"
            >
              Gmail
            </a>

            <a
              href="https://www.instagram.com/rahul.mndl_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>
          </div>

          <p className="footer-description">
            rahulmndl4141@gmail.com
          </p>

          <p className="footer-description">
            @rahul.mndl_
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FlickSpot. All rights reserved.</p>
        <p>Made for movie lovers in Nepal.</p>
      </div>
    </footer>
  );
}

export default Footer;