import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:rahulmndl4141@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page">
      <div className="contact-heading">
        <span>GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>Have a question or need help? Send us a message.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Let's Talk</h2>
          <p>
            We'd love to hear from you. Reach out through email
            or Instagram.
          </p>

          <div className="contact-detail">
            <Mail size={20} />
            <div>
              <h4>Email</h4>
              <a href="mailto:rahulmndl4141@gmail.com">
                rahulmndl4141@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <div className="instagram-text">IG</div>
            <div>
              <h4>Instagram</h4>
              <a
                href="https://www.instagram.com/rahul.mndl_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @rahul.mndl_
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin size={20} />
            <div>
              <h4>Location</h4>
              <p>Nepal</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a Message</h2>

          <div className="contact-input-group">
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-input-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-input-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            Send Message <Send size={16} />
          </button>
        </form>
      </div>
    </main>
  );
}

export default Contact;