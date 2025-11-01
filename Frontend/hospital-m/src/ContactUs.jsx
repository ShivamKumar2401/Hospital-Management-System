import React from 'react';
import Header from './Common/Header';
import Navbar from './Common/Navbar';
import Footer from './Common/Footer';

export default function ContactUs() {
  return (
    <div>
      <Header />
      <Navbar />
      <div className="container my-5">
        <h2 className="text-center text-success mb-4">📞 Contact Us</h2>
        <p className="text-center text-muted mb-5">
          We're here to assist you with appointments, emergencies, or general inquiries — 24/7.
        </p>

        <div className="row g-4 align-items-stretch">
          {/* Left: Contact Information */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-4 h-100">
              <h4 className="text-success mb-3 text-center">🏥 Get in Touch</h4>
              <p><strong>📍 Address:</strong><br /> Nexcure Hospital, Chetganj, Varanasi, Uttar Pradesh, India</p>
              <p><strong>📞 Phone:</strong><br /> +91 12345 67890</p>
              <p><strong>📧 Email:</strong><br /> info@nexcurehospital.com</p>
              <p><strong>🕒 Hours:</strong><br /> Open 24/7</p>
              <hr />
              <p className="text-muted mb-0">
                We are committed to providing exceptional healthcare with compassion, care, and cutting-edge technology.
              </p>
            </div>
          </div>

          {/* Right: Google Map */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14429.012654719094!2d83.00390660000001!3d25.295697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1760603804480!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '10px', minHeight: '350px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hospital Location"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
