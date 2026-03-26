import React from 'react';

const VisionFeatures = () => {
  const features = [
    {
      id: 1,
      title: "Day Care",
      desc: "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur aur ridiculus mus.",
      icon:(
      <svg viewBox="0 0 100 100" width="50" height="50" fill="white">
        <path d="M91.4,84.9h-44v5h44V84.9L91.4,84.9z M54.1,7.1c2-0.4,4-0.6,6-0.6c8.2,0,15.8,2.8,21.3,9c-2.3,2.7-5,4.7-8,6.2 c13.7,14.5-1.1,54.6-24.3,47.2C20.9,77.9,5,16.5,38,16.5c4.1,0,7.9,1.3,11,3.6v-5.9V8.7V0h5L54.1,7.1L54.1,7.1z M73.9,15.5 c-4-2.8-8.7-4-13.8-4c-2,0-4,0.3-6,0.8v5.3c1.9-0.6,3.9-1,6-1c3.3,0,6,0.6,8.4,1.7C70.4,17.6,72.2,16.7,73.9,15.5L73.9,15.5z M56.9,59.3c5.1-1.7,8.7-8.4,10.2-13.2c1.5-4.7,2.6-13.3-0.9-17.4L62.4,32c2.1,2.4,0.8,9.8-0.1,12.5c-1,3-3.8,8.9-7,9.9L56.9,59.3 L56.9,59.3z M38,21.6c-3.7,0-7.3,1-9.9,3.9c-4.9,5.6-4,15.7-1.9,22.2c2.8,8.8,10.5,19.8,21.3,16.4l1.5-0.5l1.5,0.5 c2.6,0.8,5.2,0.9,7.8,0c6.8-2.3,11.4-10,13.4-16.4c2.1-6.6,3-16.6-1.9-22.2c-2.5-2.9-6.1-3.9-9.9-3.9c-2.9,0-5.7,0.9-8,2.6l-3,2.2 l-3-2.2C43.8,22.5,41,21.6,38,21.6L38,21.6z M26,95c-0.8-2.4-1.3-4.9-1.3-7.6c0-2.6,0.5-5.2,1.3-7.6h-8.9c-4.2,0-7.6,3.4-7.6,7.6 s3.4,7.6,7.6,7.6H26L26,95z M31.4,79.8c-1.1,2.3-1.7,4.9-1.7,7.6s0.6,5.3,1.7,7.6h5.9c-1.6-2.1-2.5-4.7-2.5-7.6 c0-2.7,0.9-5.4,2.5-7.6H31.4L31.4,79.8z M17.1,74.8h30.2h2.8h46.3v5H47.3c-4.2,0-7.6,3.4-7.6,7.6s3.4,7.6,7.6,7.6h49.1v5H50.1h-2.8 H17.1c-6.9,0-12.6-5.7-12.6-12.6S10.2,74.8,17.1,74.8L17.1,74.8z" />
      </svg>
    ),
      color: "#FF6B6B" 
    },
    {
      id: 2,
      title: "Education",
      desc: "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur aur ridiculus mus.",
      icon: (
      <svg viewBox="0 0 100 100" width="50" height="50" fill="white">
        <path fillRule="evenodd" clipRule="evenodd" d="M5.3,8.3h68.4v20.4l15.1-15.1h7.4L45,64.9l-2.5,6.2l6.2-2.5L100,17.3v7.4L73.7,51v41.5H5.3V76.7H0v-5.3h5.3 V60.9H0v-5.3h5.3V45.1H0v-5.3h5.3V29.3H0v-5.3h5.3V8.3L5.3,8.3z M31.6,34.6h15.8v5.3H31.6V34.6L31.6,34.6z M31.6,24.1h26.3v5.3H31.6 V24.1L31.6,24.1z M68.4,34V13.6H10.5v10.5h6c0.9-1.6,2.6-2.6,4.6-2.6c2.9,0,5.3,2.4,5.3,5.3c0,2.9-2.4,5.3-5.3,5.3 c-1.9,0-3.7-1.1-4.6-2.6h-6v10.5h6c0.9-1.6,2.6-2.6,4.6-2.6c2.9,0,5.3,2.4,5.3,5.3c0,2.9-2.4,5.3-5.3,5.3c-1.9,0-3.7-1.1-4.6-2.6h-6 v10.5h6c0.9-1.6,2.6-2.6,4.6-2.6c2.9,0,5.3,2.4,5.3,5.3s-2.4,5.3-5.3,5.3c-1.9,0-3.7-1.1-4.6-2.6h-6v10.5h6c0.9-1.6,2.6-2.6,4.6-2.6 c2.9,0,5.3,2.4,5.3,5.3c0,2.9-2.4,5.3-5.3,5.3c-1.9,0-3.7-1.1-4.6-2.6h-6v10.5h57.9V56.3L51.6,73.1L33,80.5l7.4-18.6L68.4,34 L68.4,34z" />
      </svg>),
      color: "#4DABF7" 
    },
    {
      id: 3,
      title: "International",
      desc: "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur aur ridiculus mus.",
      icon: (
      <svg viewBox="0 0 100 100" width="50" height="50" fill="white">
        <path fillRule="evenodd" clipRule="evenodd" d="M67.3,94.5H47.8V83.3C59,82.6,69.9,78,78.5,69.5c18.4-18.4,18.4-48.4,0-66.8l-3.9,3.9 c16.3,16.3,16.3,42.7,0,58.9c-16.3,16.3-42.7,16.3-58.9,0l-3.9,3.9c8.5,8.5,19.5,13.1,30.6,13.7v11.2H22.8v5.5h19.4h5.5h19.4V94.5 L67.3,94.5z M77.8,20.9C69.4,2.8,47.9-5,29.8,3.4c-18.1,8.4-25.9,29.9-17.5,48c8.4,18.1,29.9,25.9,48,17.5 C78.4,60.4,86.2,38.9,77.8,20.9L77.8,20.9z M72,21.7l-8.6,8.1l0.7,1.4l5.2,1.9l5.2,11.2c1.9-6.8,1.4-14.2-1.8-21.1 C72.5,22.7,72.3,22.2,72,21.7L72,21.7z M46.3,5.6c-4.7-0.2-9.6,0.7-14.1,2.9c-1.6,0.7-3,1.6-4.4,2.5L29.1,23l-1.6,4.3l1.5,3.2 l12.6-9.2l0.5-1.5L37.5,9.7L46.3,5.6L46.3,5.6z M18.7,51.6c1.1,1.9,2.5,3.7,4,5.3l4.7-13l-7.1,3.3L18.7,51.6L18.7,51.6z M57.7,63.9 c0.1,0,0.2-0.1,0.3-0.1c5.8-2.7,10.4-7,13.4-12.2L53.2,45l-2.9,1.4l-0.3,0.9l1.4,2.9l8.3,3l-3,8.3L57.7,63.9L57.7,63.9z M23.5,22.3 l-0.8-7c-7.1,7.6-9.9,18.5-7.1,28.7l0.3-0.9l7.1-3.3l1.9-5.2l-3.3-7.1L23.5,22.3L23.5,22.3z M52.4,65.8l-1.9-4l1.9-5.2l-5.2-1.9 l-3.3-7.1l1.9-5.2l7.1-3.3l15.7,5.7l-3.3-7.1L60,35.6l-3.3-7.1l9-8.5l-3.3-7.1L52,9.1l-7.1,3.3l3.3,7.1l-1.9,5.2L30.1,36.6l3.3,7.1 l-1.9,5.2l-4.4,12C34.3,66,43.6,68,52.4,65.8L52.4,65.8z" />
      </svg>),
      color: "#51CF66" 
    }
  ];

  return (
    <div id="vision-mission" style={styles.main}>
      <style>
        {`
          @media (max-width: 768px) {
            .features-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
            .wave-svg {
              height: 40px !important;
            }
          }
          .feature-card:hover .icon-circle {
            transform: translateY(-10px) rotate(5deg);
          }
        `}
      </style>

      {/* 1. Header */}
      <section style={styles.headerSection}>
        <div style={styles.container}>
          <h2 style={styles.title}>Vision & Mission</h2>
          <div style={styles.underline}></div>
        </div>
      </section>

      {/* 2. Features */}
      <section style={styles.featuresSection}>
        <div style={styles.gridContainer} className="features-grid">
          {features.map((item) => (
            <div key={item.id} style={styles.card} className="feature-card">
              <div style={{ ...styles.iconCircle, backgroundColor: item.color }} className="icon-circle">
                {item.icon}
              </div>
              <h4 style={styles.cardTitle}>{item.title}</h4>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* 3. Wave Divider */}
        <div style={styles.waveWrapper}>
          <svg viewBox="0 0 1000 100" preserveAspectRatio="none" style={styles.waveSvg} className="wave-svg">
            <path 
              fill="#ffffff" 
              d="M790.5,93.1c-59.3-5.3-116.8-18-192.6-50c-29.6-12.7-76.9-31-100.5-35.9c-23.6-4.9-52.6-7.8-75.5-5.3 c-10.2,1.1-22.6,1.4-50.1,7.4c-27.2,6.3-58.2,16.6-79.4,24.7c-41.3,15.9-94.9,21.9-134,22.6C72,58.2,0,25.8,0,25.8V100h1000V65.3 c0,0-51.5,19.4-106.2,25.7C839.5,97,814.1,95.2,790.5,93.1z"
            />
          </svg>
        </div>
      </section>
    </div>
  );
};

const styles = {
  main: {
    backgroundColor: '#fff',
    paddingTop: '80px',
  },
  headerSection: {
    textAlign: 'center',
    marginBottom: '60px',
  },
  container: {
    padding: '0 20px',
  },
  title: {
    fontSize: 'clamp(2rem, 5vw, 2.8rem)',
    fontWeight: '800',
    color: '#2c3e50',
    margin: 0,
  },
  underline: {
    width: '80px',
    height: '5px',
    backgroundColor: '#F39C12',
    margin: '15px auto 0',
    borderRadius: '10px',
  },
  featuresSection: {
    position: 'relative',
    backgroundColor: '#fdfcf0', // Very light warm cream
    padding: '80px 20px 140px',
  },
  gridContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
  },
  card: {
    textAlign: 'center',
    padding: '20px',
    transition: 'all 0.3s ease',
  },
  iconCircle: {
    width: '110px',
    height: '110px',
    borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', // Playful organic shape
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 25px',
    boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  cardTitle: {
    fontSize: '1.6rem',
    fontWeight: '700',
    marginBottom: '15px',
    color: '#333',
  },
  cardDesc: {
    color: '#777',
    lineHeight: '1.8',
    fontSize: '15px',
  },
  waveWrapper: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    width: '100%',
    lineHeight: 0,
    zIndex: 2,
  },
  waveSvg: {
    width: '100%',
    height: '100px',
  }
};

export default VisionFeatures;