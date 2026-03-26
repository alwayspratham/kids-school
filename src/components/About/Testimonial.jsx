import React from 'react';
import { Quote } from 'lucide-react';

const Testimonial = () => {
  return (
    <section style={styles.testiWrapper}>
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
            100% { transform: translateY(0px); }
          }
          .quote-icon {
            animation: float 3s ease-in-out infinite;
          }
          
          @media (max-width: 600px) {
            .testi-card {
              padding: 40px 20px !important;
              border-radius: 20px !important;
            }
            .testi-title {
              font-size: 28px !important;
            }
            .testi-text {
              font-size: 15px !important;
              line-height: 1.6 !important;
            }
          }
        `}
      </style>

      <div style={styles.pinkCard} className="testi-card">
        <div style={styles.quoteCircle} className="quote-icon">
          <Quote size={28} color="#FFC107" fill="#FFC107" />
        </div>
        
        <h2 style={styles.testiTitle} className="testi-title">Our Families Say</h2>
        
        <p style={styles.testiText} className="testi-text">
          Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. 
          Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. 
          Aenean imperdiet. Aliquam lorem ante, dapibus in, viverra quis, 
          feugiat a, tellus. Sociis natoque penatibus et magnis dis parturient 
          montes. nascetur ridiculus mus.
        </p>
      </div>
    </section>
  );
};

const styles = {
  testiWrapper: {
    padding: 'clamp(40px, 8vw, 80px) 20px',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    boxSizing: 'border-box'
  },
  pinkCard: {
    backgroundColor: '#FF6B9D', 
    width: '100%',
    maxWidth: '950px',
    padding: '70px 60px', // Extra breathing room for desktop
    borderRadius: '40px',
    textAlign: 'center',
    color: '#fff',
    position: 'relative',
    boxShadow: '0 20px 40px rgba(255, 107, 157, 0.25)',
    // Paper line effect - adjusted for better visibility
    backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)',
    backgroundSize: '100% 35px',
    boxSizing: 'border-box'
  },
  quoteCircle: {
    width: '64px',
    height: '64px',
    backgroundColor: '#fff',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 30px',
    boxShadow: '0 8px 15px rgba(0,0,0,0.1)'
  },
  testiTitle: {
    fontSize: 'clamp(28px, 5vw, 40px)',
    marginBottom: '20px',
    fontWeight: '800',
    letterSpacing: '-0.5px'
  },
  testiText: {
    fontSize: '18px',
    lineHeight: '1.9',
    opacity: '0.95',
    maxWidth: '780px',
    margin: '0 auto',
    fontStyle: 'italic',
    fontWeight: '500'
  }
};

export default Testimonial;