import React, { useState } from 'react';
import type { SectionProps } from '../../styles';
import emailjs from 'emailjs-com';
import { FaLinkedin, FaGithub, FaFacebook } from 'react-icons/fa';

const ContactSection: React.FC<SectionProps> = ({ id }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.send(
      'service_hatsw4b',
      'template_ozd1pgw',
      {
        form_name: formData.name,
        form_email: formData.email,
        form_message: formData.message
      },
      'JMOGZZsWlNi0_XaWJ'
    )
    .then(() => {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch(() => {
      alert('Failed to send message.');
    })
    .finally(() => setIsSubmitting(false));
  };

  return (
    <section id={id} className="section contact-section">
      <div className="container">
        <h2 className="section-title text-center">Contact</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>
              I'm always open to discussing new opportunities or answering any questions you might have.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>uhphuc.it.611@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div>
                  <h4>Phone</h4>
                  <p>+84 785 972 604</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Address</h4>
                  <p>Go Vap, Ho Chi Minh City, Vietnam</p>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <a href="https://www.linkedin.com/in/unghuynhphuc" className="social-link" target="_blank" rel="noopener noreferrer">
                <FaLinkedin /> 
              </a>
              <a href="https://github.com/uhphuc" className="social-link" target="_blank" rel="noopener noreferrer">
                <FaGithub /> 
              </a>
              <a href="https://www.facebook.com/hwiifoo.611.03/" className="social-link" target="_blank" rel="noopener noreferrer">
                <FaFacebook /> 
              </a>
            </div>
          </div>
          
          <div className="contact-form-container">
            <h3>Send Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Enter your message..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .contact-section {
          background-color: var(--light-gray);
        }
        
        .contact-content {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        
        .contact-info h3,
        .contact-form-container h3 {
          font-size: 1.8rem;
          color: var(--secondary-color);
          margin-bottom: 1.5rem;
        }
        
        .contact-info p {
          color: #555;
          line-height: 1.7;
          margin-bottom: 2rem;
        }
        
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }
        
        .contact-icon {
          font-size: 1.5rem;
          width: 50px;
          height: 50px;
          background-color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow);
        }
        
        .contact-item h4 {
          color: var(--primary-color);
          margin-bottom: 0.3rem;
        }
        
        .contact-item p {
          margin: 0;
          color: var(--dark-color);
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
        }
        
        .social-link {
          padding: 0.5rem 1.5rem;
          background-color: white;
          color: var(--primary-color);
          text-decoration: none;
          border-radius: var(--border-radius);
          font-weight: 500;
          transition: var(--transition);
          box-shadow: var(--shadow);
        }
        
        .social-link:hover {
          background-color: var(--primary-color);
          color: white;
          transform: translateY(-3px);
        }
        
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
        }
        
        .form-group label {
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--dark-color);
        }
        
        .form-group input,
        .form-group textarea {
          padding: 0.8rem 1rem;
          border: 1px solid #ddd;
          border-radius: var(--border-radius);
          font-family: inherit;
          font-size: 1rem;
          transition: var(--transition);
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
        }
        
        @media (min-width: 992px) {
          .contact-content {
            flex-direction: row;
            gap: 5rem;
          }
          
          .contact-info {
            flex: 1;
          }
          
          .contact-form-container {
            flex: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;