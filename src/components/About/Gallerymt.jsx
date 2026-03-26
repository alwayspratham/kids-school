import React from 'react';
import { ChevronRight } from 'lucide-react';

const Gallerymt = ({ title = "Gallery" }) => {
  return (
    <section className="main-title-section-wrapper" style={styles.section}>
      {/* Inline Style for Responsive Adjustments */}
      <style>
        {`
          @media (max-width: 768px) {
            .breadcrumb-nav {
              font-size: 0.8rem !important;
              gap: 5px !important;
            }
          }
          @media (max-width: 480px) {
            .main-title-section h1 {
              letter-spacing: 1px !important;
            }
          }
        `}
      </style>

      {/* Background Overlay Layer */}
      <div style={styles.overlay}></div>
      
      <div className="container" style={styles.content}>
        <div className="main-title-section">
          <h1 style={styles.heading}>{title}</h1>
        </div>
        
        <nav className="breadcrumb breadcrumb-nav" style={styles.breadcrumb}>
          <a href="/" style={styles.link}>Home</a>
          <ChevronRight size={14} style={styles.icon} />
          <span className="current" style={styles.current}>{title}</span>
        </nav>
      </div>
    </section>
  );
};

const styles = {
  section: {
    position: 'relative',
    // Fluid height: shorter on mobile (200px), taller on desktop (350px)
    height: 'clamp(200px, 30vh, 350px)', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: '#fff',
    overflow: 'hidden',
    backgroundImage: "url('/46fb6c16-0c59-4edc-9771-c91eae605312.png')", 
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Slightly darker for mobile readability
    zIndex: 1,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    padding: '0 20px',
    width: '100%',
  },
  heading: {
    // Fluid font size: scales between 1.8rem and 3.5rem
    fontSize: 'clamp(1.8rem, 6vw, 3.5rem)', 
    margin: 0,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    lineHeight: '1.2',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginTop: '15px',
    fontSize: '1rem',
    textTransform: 'capitalize',
  },
  link: {
    color: '#ffffff',
    textDecoration: 'none',
    opacity: 0.9,
    transition: 'opacity 0.2s',
  },
  icon: {
    color: '#FFD700', // Matches the current page color for better visual flow
  },
  current: {
    fontWeight: '600',
    color: '#FFD700', 
  }
};

export default Gallerymt;