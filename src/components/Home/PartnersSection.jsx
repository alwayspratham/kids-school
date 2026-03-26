import React from "react";

const THEME_GREEN = "#2e7d32";

const partnerLogos = [
  { id: 1, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/10/client1-logo.png", alt: "Client 1" },
  { id: 2, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/10/client2-logo.png", alt: "Client 2" },
  { id: 3, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/10/client3-logo.png", alt: "Client 3" },
  { id: 4, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/10/client4-logo.png", alt: "Client 4" },
  { id: 5, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/10/client5-logo.png", alt: "Client 5" },
];

const PartnersSection = () => {
  return (
    
    <section style={styles.section}>
      <div style={styles.container}>
        {/* Title and Description */}
        <div style={styles.header}>
          <h2 style={styles.title}>Our Partners</h2>
          <div style={styles.underline}></div>
          <p style={styles.description}>
            Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. 
            Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. 
            Aenean imperdiet.
          </p>
        </div>

        {/* Infinite Scroll Wrapper */}
        <div style={styles.carouselWrapper}>
          <div style={styles.scrollTrack}>
            {/* Doubling the array to create a seamless loop */}
            {[...partnerLogos, ...partnerLogos].map((logo, index) => (
              <div key={`${logo.id}-${index}`} style={styles.logoItem}>
                <img src={logo.src} alt={logo.alt} style={styles.img} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Adding Keyframe for the scroll animation */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  section: {
    padding: "80px 20px",
    backgroundColor: "#ffffff",
    overflow: "hidden",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "50px",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "800",
    color: "#222",
    margin: "0",
  },
  underline: {
    width: "60px",
    height: "3px",
    backgroundColor: THEME_GREEN,
    margin: "15px auto",
  },
  description: {
    color: "#666",
    maxWidth: "750px",
    margin: "0 auto",
    lineHeight: "1.7",
    fontSize: "1rem",
  },
  carouselWrapper: {
    overflow: "hidden",
    position: "relative",
    width: "100%",
    padding: "20px 0",
  },
  scrollTrack: {
    display: "flex",
    width: "calc(250px * 10)", // Adjust based on logo count
    
  },
  logoItem: {
    width: "250px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    
    opacity: 0.6,
    transition: "all 0.3s ease",
    cursor: "pointer",
  },
  
  img: {
    maxWidth: "180px",
    height: "auto",
  }
};

export default PartnersSection;