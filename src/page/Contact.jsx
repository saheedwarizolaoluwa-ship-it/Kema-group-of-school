import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate form submission
    setFormStatus({
      submitted: true,
      success: true,
      message: 'Thank you for your message! We will get back to you soon.'
    });

    // Reset form after 5 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setFormStatus({
        submitted: false,
        success: false,
        message: ''
      });
    }, 5000);
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroTag}>Contact Us</span>
          <h1 style={styles.heroTitle}>Get in <span style={styles.heroHighlight}>Touch</span></h1>
          <p style={styles.heroSubtitle}>
            We would love to hear from you! Reach out to us with any questions, 
            concerns, or feedback about Kema Group of School.
          </p>
        </div>
      </div>

      {/* Contact Information & Form Section */}
      <div style={styles.contactSection}>
        <div style={styles.contactContainer}>
          {/* Contact Info */}
          <div style={styles.infoSection}>
            <h2 style={styles.infoTitle}>Contact Information</h2>
            <p style={styles.infoSubtitle}>
              Feel free to reach out to us through any of the following channels.
            </p>

            <div style={styles.infoItems}>
              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>📍</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoLabel}>Address</h4>
                  <p style={styles.infoText}>123 Education Street, City, Nigeria</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>📞</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoLabel}>Phone</h4>
                  <p style={styles.infoText}>+234 800 123 4567</p>
                  <p style={styles.infoText}>+234 800 765 4321</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>✉️</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoLabel}>Email</h4>
                  <p style={styles.infoText}>info@kemagroupofschool.com</p>
                  <p style={styles.infoText}>admissions@kemagroupofschool.com</p>
                </div>
              </div>

              <div style={styles.infoItem}>
                <div style={styles.infoIcon}>🕐</div>
                <div style={styles.infoContent}>
                  <h4 style={styles.infoLabel}>Office Hours</h4>
                  <p style={styles.infoText}>Monday - Friday: 7:30am - 4:30pm</p>
                  <p style={styles.infoText}>Saturday: 9:00am - 1:00pm</p>
                  <p style={styles.infoText}>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div style={styles.socialLinks}>
              <h4 style={styles.socialTitle}>Follow Us</h4>
              <div style={styles.socialIcons}>
                <a href="#" style={styles.socialIcon}>📘</a>
                <a href="#" style={styles.socialIcon}>🐦</a>
                <a href="#" style={styles.socialIcon}>📸</a>
                <a href="#" style={styles.socialIcon}>▶️</a>
                <a href="#" style={styles.socialIcon}>💼</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div style={styles.formSection}>
            <h2 style={styles.formTitle}></h2>
            <p style={styles.formSubtitle}>
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            {formStatus.submitted && (
              <div style={{
                ...styles.formMessage,
                ...(formStatus.success ? styles.formSuccess : styles.formError)
              }}>
                {formStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    style={styles.formInput}
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.formInput}
                    required
                  />
                </div>
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.formInput}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    style={styles.formInput}
                    required
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Message *</label>
                <textarea
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  style={styles.formTextarea}
                  rows="6"
                  required
                />
              </div>

              <button type="submit" style={styles.submitBtn}>
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div style={styles.mapSection}>
        <div style={styles.mapContainer}>
          <div style={styles.mapPlaceholder}>
            <span style={styles.mapEmoji}>🗺️</span>
            <h3 style={styles.mapTitle}>Find Us Here</h3>
            <p style={styles.mapText}>123 Education Street, City, Nigeria</p>
            <div style={styles.mapBadge}>
              <span style={styles.mapBadgeIcon}>📍</span>
              <span>View on Google Maps</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Contact CTA */}
      <div style={styles.ctaSection}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Visit Our School</h2>
          <p style={styles.ctaText}>
            Come see our facilities and experience the Kema Group of School difference in person.
          </p>
          <div style={styles.ctaButtons}>
            <Link to="/admissions" style={styles.ctaBtn}>
              Book a Tour →
            </Link>
            <a href="tel:+2348001234567" style={styles.ctaBtnSecondary}>
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#F8FAFC',
    width: '100%',
    maxWidth: '100%',
    overflowX: 'hidden'
  },

  // Hero Section
  hero: {
    background: 'linear-gradient(135deg, #16A34A 0%, #166534 100%)',
    padding: '100px 20px',
    textAlign: 'center',
    width: '100%'
  },

  heroContent: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 20px'
  },

  heroTag: {
    display: 'inline-block',
    padding: '6px 20px',
    backgroundColor: 'rgba(255,255,255,0.15)',
    color: '#FFFFFF',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 600,
    letterSpacing: '0.5px',
    marginBottom: '20px'
  },

  heroTitle: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    fontWeight: 800,
    color: '#FFFFFF',
    marginBottom: '15px',
    lineHeight: '1.2'
  },

  heroHighlight: {
    color: '#DCFCE7'
  },

  heroSubtitle: {
    fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
    color: '#DCFCE7',
    maxWidth: '700px',
    margin: '0 auto 30px',
    lineHeight: '1.8'
  },

  // Contact Section
  contactSection: {
    padding: '80px 20px',
    backgroundColor: '#F8FAFC',
    width: '100%'
  },

  contactContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '50px',
    padding: '0 20px'
  },

  // Info Section
  infoSection: {
    backgroundColor: '#FFFFFF',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    border: '1px solid #E5E7EB'
  },

  infoTitle: {
    fontSize: '28px',
    fontWeight: 700,
    color: '#111827',
    marginBottom: '10px'
  },

  infoSubtitle: {
    fontSize: '16px',
    color: '#6B7280',
    marginBottom: '30px',
    lineHeight: '1.6'
  },

  infoItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
    marginBottom: '30px'
  },

  infoItem: {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start'
  },

  infoIcon: {
    fontSize: '28px',
    minWidth: '40px',
    textAlign: 'center'
  },

  infoContent: {
    flex: 1
  },

  infoLabel: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#111827',
    marginBottom: '4px'
  },

  infoText: {
    fontSize: '15px',
    color: '#6B7280',
    marginBottom: '2px',
    lineHeight: '1.6'
  },

  socialLinks: {
    borderTop: '1px solid #E5E7EB',
    paddingTop: '25px'
  },

  socialTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#111827',
    marginBottom: '12px'
  },

  socialIcons: {
    display: 'flex',
    gap: '12px'
  },

  socialIcon: {
    width: '44px',
    height: '44px',
    backgroundColor: '#F8FAFC',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid #E5E7EB'
  },

  // Form Section
  formSection: {
    backgroundColor: '#FFFFFF',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    border: '1px solid #E5E7EB'
  },

  formTitle: {
    fontSize: '28px',
    fontWeight: 700,
    color: '#111827',
    marginBottom: '10px'
  },

  formSubtitle: {
    fontSize: '16px',
    color: '#6B7280',
    marginBottom: '25px',
    lineHeight: '1.6'
  },

  formMessage: {
    padding: '14px 20px',
    borderRadius: '10px',
    marginBottom: '20px',
    fontSize: '15px'
  },

  formSuccess: {
    backgroundColor: '#DCFCE7',
    color: '#16A34A',
    border: '1px solid #A7F3D0'
  },

  formError: {
    backgroundColor: '#FEE2E2',
    color: '#DC2626',
    border: '1px solid #FCA5A5'
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },

  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  },

  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },

  formLabel: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#374151'
  },

  formInput: {
    padding: '12px 16px',
    border: '2px solid #E5E7EB',
    borderRadius: '10px',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    outline: 'none',
    backgroundColor: '#FFFFFF'
  },

  formTextarea: {
    padding: '12px 16px',
    border: '2px solid #E5E7EB',
    borderRadius: '10px',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    outline: 'none',
    resize: 'vertical',
    backgroundColor: '#FFFFFF'
  },

  submitBtn: {
    padding: '14px 30px',
    backgroundColor: '#16A34A',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '50px',
    fontSize: '18px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(22, 163, 74, 0.3)',
    marginTop: '10px'
  },

  // Map Section
  mapSection: {
    padding: '60px 20px',
    backgroundColor: '#FFFFFF',
    width: '100%'
  },

  mapContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  },

  mapPlaceholder: {
    width: '100%',
    height: '400px',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #F8FAFC 0%, #E5E7EB 100%)',
    border: '2px dashed #16A34A',
    position: 'relative'
  },

  mapEmoji: {
    fontSize: '60px',
    display: 'block',
    marginBottom: '15px'
  },

  mapTitle: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#111827',
    marginBottom: '8px'
  },

  mapText: {
    fontSize: '16px',
    color: '#6B7280',
    marginBottom: '20px'
  },

  mapBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 24px',
    backgroundColor: '#16A34A',
    color: '#FFFFFF',
    borderRadius: '50px',
    fontWeight: 600,
    fontSize: '14px'
  },

  mapBadgeIcon: {
    fontSize: '18px'
  },

  // CTA Section
  ctaSection: {
    padding: '80px 20px',
    background: 'linear-gradient(135deg, #16A34A 0%, #166534 100%)',
    textAlign: 'center',
    width: '100%'
  },

  ctaContent: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 20px'
  },

  ctaTitle: {
    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
    fontWeight: 800,
    color: '#FFFFFF',
    marginBottom: '20px'
  },

  ctaText: {
    fontSize: 'clamp(1rem, 1.5vw, 1.3rem)',
    color: '#DCFCE7',
    marginBottom: '30px',
    lineHeight: '1.8'
  },

  ctaButtons: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },

  ctaBtn: {
    display: 'inline-block',
    padding: '14px 40px',
    backgroundColor: '#FFFFFF',
    color: '#16A34A',
    textDecoration: 'none',
    borderRadius: '50px',
    fontWeight: 600,
    fontSize: '18px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
  },

  ctaBtnSecondary: {
    display: 'inline-block',
    padding: '14px 40px',
    backgroundColor: 'transparent',
    color: '#FFFFFF',
    textDecoration: 'none',
    borderRadius: '50px',
    fontWeight: 600,
    fontSize: '18px',
    border: '2px solid #FFFFFF',
    transition: 'all 0.3s ease'
  },

  // Responsive
  '@media (max-width: 1024px)': {
    contactContainer: {
      gridTemplateColumns: '1fr',
      gap: '30px'
    }
  },

  '@media (max-width: 768px)': {
    hero: {
      padding: '60px 20px'
    },
    infoSection: {
      padding: '30px'
    },
    formSection: {
      padding: '30px'
    },
    formRow: {
      gridTemplateColumns: '1fr'
    },
    contactContainer: {
      padding: '0'
    },
    mapPlaceholder: {
      height: '300px'
    },
    mapEmoji: {
      fontSize: '40px'
    }
  },

  '@media (max-width: 480px)': {
    hero: {
      padding: '40px 15px'
    },
    infoSection: {
      padding: '20px'
    },
    formSection: {
      padding: '20px'
    },
    infoTitle: {
      fontSize: '22px'
    },
    formTitle: {
      fontSize: '22px'
    },
    heroTitle: {
      fontSize: 'clamp(2rem, 5vw, 2.8rem)'
    },
    infoItem: {
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    },
    socialIcons: {
      justifyContent: 'center'
    },
    ctaButtons: {
      flexDirection: 'column',
      alignItems: 'center'
    },
    mapPlaceholder: {
      height: '250px'
    },
    mapEmoji: {
      fontSize: '32px'
    },
    mapTitle: {
      fontSize: '18px'
    }
  }
};

export default Contact;