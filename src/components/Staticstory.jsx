import React from 'react';

function Staticstory() {
  const stories = [
    { id: 1, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-1-403x340.jpg", text: "Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment, providing the.", alt: "Oil Painting Training" },
    { id: 2, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-21-750x469.jpg", text: "Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment, providing the....", alt: "Oil Painting Training" },
    { id: 3, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-1-1000x625.jpg", text: "Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment, providing the.", alt: "Oil Painting Training" },
    { id: 4, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-1-1000x625.jpg", text: "Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment, providing the.", alt: "Oil Painting Training" },
    { id: 5, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-10-750x469.jpg", text: "Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment, providing the.", alt: "Oil Painting Training" },
    { id: 6, src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-1-403x340.jpg", text: "Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment, providing the.", alt: "Oil Painting Training" },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {stories.map((story) => (
          <div 
            key={story.id} 
            style={styles.card}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img
              src={story.src}
              alt={story.alt}
              style={styles.image}
              loading="lazy"
            />
            <div style={styles.textContainer}>
               <p style={styles.text}>{story.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 15px",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  grid: {
    display: "grid",
    /* This is the responsive fix: 
       'minmax(280px, 1fr)' ensures cards don't get smaller than 280px.
       If the screen is only 320px, it will automatically drop to 1 column.
    */
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
  },

  card: {
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
    backgroundColor: "#fff",
    transition: "transform 0.3s ease",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    border: "1px solid #eee",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  textContainer: {
    padding: "20px",
    flexGrow: 1,
    display: "flex",
    alignItems: "center",
  },

  text: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#444",
    margin: 0,
  },
};

export default Staticstory;