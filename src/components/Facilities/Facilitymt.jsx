import React from 'react';
import { ChevronRight } from 'lucide-react'; // Clean, modern icon

const Facilitiesmt = ({ title = "Bright Class room" }) => {
  return (
    <section className="main-title-section-wrapper" style={styles.section}>
      {/* Background Overlay Layer */}
      <div style={styles.overlay}></div>
      
      <div className="container" style={styles.content}>
        <div className="main-title-section">
          <h1 style={styles.heading}>{title}</h1>
        </div>
        
        <nav className="breadcrumb" style={styles.breadcrumb}>
          <a href="/" style={styles.link}>Home</a>
          <ChevronRight size={16} style={styles.icon} />
          <a href="/" style={styles.link}>Facilities</a>
          <ChevronRight size={16} style={styles.icon} />
          <span className="current" style={styles.current}>{title}</span>
        </nav>
      </div>
    </section>
  );
};

const styles = {
 section: {
    position: 'relative',
    height: '300px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: '#fff',
    overflow: 'hidden',
    // Remove 'public' and project folder name
    backgroundImage: "url('/46fb6c16-0c59-4edc-9771-c91eae605312.png')", 
    backgroundSize: 'cover',
    backgroundPosition: 'center',
},
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Darkens image for text readability
    zIndex: 1,
  },
  content: {
    position: 'relative',
    zIndex: 2,
  },
  heading: {
    fontSize: '3rem',
    margin: 0,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '10px',
    fontSize: '0.9rem',
  },
  link: {
    color: '#eee',
    textDecoration: 'none',
  },
  icon: {
    color: '#fff',
  },
  current: {
    fontWeight: 'bold',
    color: '#FFD700', 
  }
};

export default Facilitiesmt;