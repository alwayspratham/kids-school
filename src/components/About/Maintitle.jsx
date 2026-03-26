import React from 'react';
import { ChevronRight } from 'lucide-react';

const Maintitle = ({ title = "About" }) => {
  return (
    <section className="main-title-section-wrapper" style={styles.section}>
      {/* Background Overlay Layer */}
      <div style={styles.overlay}></div>
      
      <div className="container" style={styles.content}>
        <div className="main-title-section">
          {/* Using clamp for fluid typography */}
          <h1 style={styles.heading}>{title}</h1>
        </div>
        
        <nav className="breadcrumb" style={styles.breadcrumb}>
          <a href="/" style={styles.link}>Home</a>
          <ChevronRight size={14} style={styles.icon} />
          <span className="current" style={styles.current}>{title}</span>
        </nav>
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .main-title-section-wrapper {
              height: 220px !important;
            }
          }
          @media (max-width: 480px) {
            .main-title-section-wrapper {
              height: 180px !important;
            }
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  section: {
    position: 'relative',
    height: '300px', // Default desktop height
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
    transition: 'height 0.3s ease',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Increased slightly for better contrast
    zIndex: 1,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    padding: '0 15px',
  },
  heading: {
    // Fluid font size: min 1.8rem, scales with width, max 3.5rem
    fontSize: 'clamp(1.8rem, 8vw, 3.5rem)',
    margin: 0,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '12px',
    fontSize: '0.95rem',
  },
  link: {
    color: '#ffffff',
    textDecoration: 'none',
    opacity: 0.85,
  },
  icon: {
    color: '#FFD700',
    marginTop: '2px',
  },
  current: {
    fontWeight: '700',
    color: '#FFD700', 
  }
};

export default Maintitle;