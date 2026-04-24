import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = `Portfolio Contact from ${formData.name || 'Website Visitor'}`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    const mailtoUrl = `mailto:hariharpradeepjaybal@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    window.location.href = mailtoUrl;
  };

  return (
    <div className="contact-container">
      <h2>Contact Me</h2>
      <p className="contact-subtitle">
        Have an idea, project, or opportunity? Send me a message and I&apos;ll get back to you soon.
      </p>
      <form onSubmit={handleSubmit} className="contact-form-card">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="6"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn contact-btn">Send Message</button>
      </form>
      <p className="contact-direct-mail">
        Or email directly: <a href="mailto:hariharpradeepjaybal@gmail.com">hariharpradeepjaybal@gmail.com</a>
      </p>
    </div>
  );
};

export default Contact;
