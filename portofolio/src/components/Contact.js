import React, { useRef, useEffect, useState } from 'react';

const Contact = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active-reveal');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      const container = sectionRef.current.querySelector('.contact-content');
      if (container) {
        container.classList.add('reveal');
        observer.observe(container);
      }
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('✅ Thank you for reaching out! Your message has been recorded.');
    setFormData({
      user_name: '',
      user_email: '',
      message: ''
    });
  };

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <p>CONTACT</p>
      <h1>Get in Touch</h1>
      <div className="contact-content">
        <div className="contact-info slide-in-left">
          <p>
            I’m always open to discussing exciting collaborations, freelance opportunities, or
            innovative ideas in full-stack development. Let’s connect and build something impactful!
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <i className="fa-solid fa-envelope"></i>
              <span>mayurpawar1219@gmail.com</span>
            </div>
            <div className="contact-item">
              <i className="fa-solid fa-phone"></i>
              <span>+91 70206 17928</span>
            </div>
            <div className="contact-item">
              <i className="fa-solid fa-location-dot"></i>
              <span>Nashik, Maharashtra, India</span>
            </div>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/mayurpawar1219"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-github"></i>
            </a>
            <a
              href="https://linkedin.com/in/mayur-pawar-0047a2322"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a
              href="https://www.instagram.com/_mayurr___03?igsh=c3c4Mjd1N3EwZjM3"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="contact-form slide-in-right">
          <form id="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                required
                name="user_name"
                value={formData.user_name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                required
                name="user_email"
                value={formData.user_email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn-send">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
