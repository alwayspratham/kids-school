import React from 'react';

const StaticImageGrid = () => {
  const portfolioImages = [
    { id: 1, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-1-403x340.jpg", alt: "Oil Painting Training" },
    { id: 2, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-2-403x340.jpg", alt: "Smart Play Time" },
    { id: 3, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-3-403x340.jpg", alt: "Fun Indoor Games" },
    { id: 4, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-4-403x340.jpg", alt: "Children Aerobic Training" },
    { id: 5, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-5-403x340.jpg", alt: "First Abacus Training" },
    { id: 6, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-6-403x340.jpg", alt: "Basic Handwriting Practice" },
    { id: 7, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-7-403x340.jpg", alt: "Kiddie Basketball Team" },
    { id: 8, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-8-403x340.jpg", alt: "Toddler Joining Practice" },
    { id: 9, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-9-403x340.jpg", alt: "Best Education Games" },
    { id: 10, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-10-403x340.jpg", alt: "Rope Pulling Competition" },
    { id: 11, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-11-403x340.jpg", alt: "Football Team Meetup" },
    { id: 12, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/02/portfolio-12-403x340.jpg", alt: "Kids Paste Arts" },
  ];

  return (
    <div style={styles.container}>
      <style>
        {`
          .image-card-hover:hover img {
            transform: scale(1.1);
          }
          .image-card-hover:hover .label-overlay {
            background: rgba(243, 156, 18, 0.85) !important;
          }
        `}
      </style>
      <div style={styles.grid}>
        {portfolioImages.map((image) => (
          <div key={image.id} style={styles.imageCard} className="image-card-hover">
            <img 
              src={image.src} 
              alt={image.alt} 
              style={styles.image} 
              loading="lazy"
            />
            <div style={styles.labelOverlay} className="label-overlay">
              <span style={styles.labelText}>{image.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: 'clamp(30px, 5vw, 60px) 15px',
    maxWidth: '1240px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    /* This 'repeat(auto-fill, minmax...)' line is the secret sauce. 
       It says: "Make columns at least 280px wide. If there's room, 
       add more. If not, stack them."
    */
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '25px',
  },
  imageCard: {
    position: 'relative',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
    aspectRatio: '4 / 3', 
    cursor: 'pointer',
    backgroundColor: '#eee', // Placeholder color while loading
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
    display: 'block',
  },
  labelOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
    padding: '40px 20px 20px',
    color: '#fff',
    transition: 'background 0.3s ease',
    display: 'flex',
    alignItems: 'flex-end',
  },
  labelText: {
    fontSize: '16px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  }
};

export default StaticImageGrid;