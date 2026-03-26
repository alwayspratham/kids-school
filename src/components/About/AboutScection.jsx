import React, { useState } from 'react';

const AboutSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Decorative images from the original theme
  const decorations = [
    { src: "http://pallikoodam.wpengine.com/wp-content/uploads/2019/09/lab.png", style: { top: '15%', left: '5%', width: '100px' } },
    { src: "http://pallikoodam.wpengine.com/wp-content/uploads/2019/09/compass.png", style: { bottom: '20%', left: '8%', width: '80px' } },
    { src: "http://pallikoodam.wpengine.com/wp-content/uploads/2019/09/pencil-bucket.png", style: { top: '10%', right: '10%', width: '110px' } },
    { src: "http://pallikoodam.wpengine.com/wp-content/uploads/2019/09/book-px.png", style: { bottom: '25%', right: '5%', width: '90px' } },
  ];

  return (
    <section style={styles.section}>
      {/* Floating Decorative Elements */}
      {decorations.map((item, index) => (
        <img 
          key={index} 
          src={item.src} 
          style={{ ...styles.decor, ...item.style }} 
          alt="decoration" 
          className="floating-animation"
        />
      ))}

      <div style={styles.container}>
        <h2 style={styles.heading}>About Us</h2>
        
        <p style={styles.description}>
          Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. 
          Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. 
          Aenean imperdiet. Etiam ultricies nisi vel augue.
        </p>

        {/* Video Player Container */}
        <div style={styles.videoWrapper}>
          {!isPlaying ? (
            <div style={styles.overlay} onClick={() => setIsPlaying(true)}>
              <img 
                src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/video-overlay-thumb.jpg" 
                style={styles.thumbnail} 
                alt="Video Thumbnail" 
              />
              <button style={styles.playButton}>
                <svg viewBox="0 0 82 82" style={styles.playIcon}>
                  <path d="M51.5,41.5l-18,10.393V31.107L51.5,41.5z" fill="white" />
                  <path d="M40.5,10.5c17.094,0,31,13.907,31,31s-13.906,31-31,31c-17.093,0-31-13.906-31-31S23.407,10.5,40.5,10.5 M40.5,6.5c-19.33,0-35,15.67-35,35s15.67,35,35,35s35-15.67,35-35S59.83,6.5,40.5,6.5L40.5,6.5z" fill="white" />
                </svg>
              </button>
            </div>
          ) : (
            <iframe
              style={styles.iframe}
              src="https://www.youtube.com/embed/KQ_tqgnvJdQ?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          )}
        </div>
      </div>

      {/* Wave Divider at bottom */}
      <div style={styles.waveWrapper}>
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" style={styles.waveSvg}>
          <path 
            fill="#f9f9f9" 
            d="M790.5,93.1c-59.3-5.3-116.8-18-192.6-50c-29.6-12.7-76.9-31-100.5-35.9c-23.6-4.9-52.6-7.8-75.5-5.3 c-10.2,1.1-22.6,1.4-50.1,7.4c-27.2,6.3-58.2,16.6-79.4,24.7c-41.3,15.9-94.9,21.9-134,22.6C72,58.2,0,25.8,0,25.8V100h1000V65.3 c0,0-51.5,19.4-106.2,25.7C839.5,97,814.1,95.2,790.5,93.1z"
          />
        </svg>
      </div>
    </section>
  );
};

const styles = {
  section: {
    position: 'relative',
    padding: '100px 20px',
    backgroundColor: '#ffffff',
    textAlign: 'center',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '700px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2,
  },
  decor: {
    position: 'absolute',
    opacity: 0.7,
    pointerEvents: 'none',
  },
  heading: {
    fontSize: '3rem',
    color: '#1a1a1a',
    marginBottom: '20px',
    fontWeight: '700',
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#666',
    marginBottom: '50px',
  },
  videoWrapper: {
    position: 'relative',
    paddingBottom: '66.66%', /* 3:2 Aspect Ratio */
    height: 0,
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    backgroundColor: '#000',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    cursor: 'pointer',
    zIndex: 5,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  playIcon: {
    width: '80px',
    height: '80px',
    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))',
  },
  iframe: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  waveWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    lineHeight: 0,
  },
  waveSvg: {
    width: '100%',
    height: '80px',
  }
};

export default AboutSection;