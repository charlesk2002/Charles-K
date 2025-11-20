import React from "react";
import "./Contact.css"; // We'll move the CSS styles here

const Contact = () => {
  return (
    <div>


      {/* Contact Section */}
      <section className="contact-container">
        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send us a Message</h2>
          <form action="sendmail.php" method="POST">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="Enter subject"
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            <strong>Phone:</strong> +256 701 043 332 / 0781945481
          </p>
          <p>
            <strong>Email:</strong> info@brianduuka.com
          </p>
          <p>
            <strong>Address:</strong> Mukono, Uganda
          </p>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1021358.0434354761!2d30.363550246874997!3d-0.477341799999986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31665467d85fbdd%3A0x18f754ecd5c3947f!2sBRYAN%20SOFT%20TECH%20COMPUTER%20AND%20ELECTRICAL%20SOLUTIONS!5e0!3m2!1sen!2sug!4v1757055746156!5m2!1sen!2sug"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Location Map"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
