import React from 'react';

const AcademicOffer = () => {
  return (
    <section style={styles.offerSection}>
      {/* Adding Responsive CSS Rules */}
      <style>
        {`
          .btn-hover-effect:hover {
            background-color: #e6b800 !important;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 204, 0, 0.4) !important;
          }

          @media (max-width: 992px) {
            .academic-container {
              flex-direction: column !important; /* Stack vertically on tablets/phones */
              text-align: center;
              gap: 30px !important;
            }
            .content-col {
              padding: 0 10px;
            }
          }

          @media (max-width: 480px) {
            .offer-image {
              width: 100% !important; /* Scale image to width on small phones */
              height: auto !important;
            }
          }
        `}
      </style>

      <div style={styles.container} className="academic-container">
        
        {/* Left Content Column */}
        <div style={styles.contentCol} className="content-col">
          <h2 style={styles.offerHeading}>
            We offer a High Quality Blend of Co-Curricular Activities, Sports and Academics.
          </h2>
          
          <p style={styles.offerDescription}>
            Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. 
            Phasellus viverra nulla ut metus varius laoreet. Aliquam lorem ante, 
            dapibus in, viverra quis, feugiat a, tellus. 
          </p>

          <div style={styles.buttonWrapper}>
            <a href="#join" style={styles.btnJoin} className="btn-hover-effect">
              Join Today
            </a>
          </div>
        </div>

        {/* Right Image Column */}
        <div style={styles.imageCol}>
          <img 
            src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/half-img.jpg" 
            alt="School Activities" 
            style={styles.offerImage}
            className="offer-image"
          />
        </div>

      </div>
    </section>
  );
};

const styles = {
  offerSection: {
    padding: 'clamp(40px, 8vw, 80px) 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: '#fdfdfd',
    overflow: 'hidden',
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '60px',
    flexWrap: 'wrap',
  },
  contentCol: {
    flex: '1.2', // Gives text a bit more room than the image
    minWidth: '300px',
  },
  imageCol: {
    flex: '1',
    minWidth: '280px',
    display: 'flex',
    justifyContent: 'center',
  },
  offerHeading: {
    // Fluid font size: min 1.8rem, scales with width, max 2.5rem
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', 
    lineHeight: '1.2',
    color: '#1a1a1a',
    marginBottom: '20px',
    fontWeight: '700',
  },
  offerDescription: {
    fontSize: '1.05rem',
    lineHeight: '1.7',
    color: '#666',
    marginBottom: '30px', 
  },
  buttonWrapper: {
    marginTop: '20px',
  },
  btnJoin: {
    display: 'inline-block',
    backgroundColor: '#ffcc00', 
    color: '#1a1a1a',
    padding: '14px 32px',
    fontWeight: '600',
    textTransform: 'uppercase',
    textDecoration: 'none',
    borderRadius: '50px', // Rounded corners look more modern for school sites
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(255, 204, 0, 0.3)',
    cursor: 'pointer',
  },
  offerImage: {
    width: '100%',
    maxWidth: '450px', // Increased max-width for better desktop look
    height: 'auto',    // Changed fixed height to auto to maintain aspect ratio
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    objectFit: 'cover',
  },
};

export default AcademicOffer;