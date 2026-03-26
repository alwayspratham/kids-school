import React from "react";

const THEME_GREEN = "#2e7d32"; // Matching your existing theme

const postGridData = [
  {
    id: 1,
    img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-22.jpg",
    title: "Find out if a school fits the family’s needs",
    date: "Nov 19, 2019",
    dateBg: "#3b5998",
  },
  {
    id: 2,
    img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-1.jpg",
    title: "Summer math & literacy centres for kids",
    date: "Nov 19, 2019",
    dateBg: "#3b5998",
  },
  {
    id: 3,
    img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-11.jpg",
    title: "Classroom management techniques for new tutors",
    date: "Sep 10, 2019",
    dateBg: "#799f05",
  },
  {
    id: 4,
    img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-15.jpg",
    title: "Conversation rhymes improve kids listening",
    date: "July 19, 2019",
    dateBg: "#f1aa00",
  },
];

const BlogSection = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        
        {/* LEFT COLUMN: Featured Post */}
        <div style={styles.featuredColumn}>
          <article style={styles.card}>
            <div style={styles.thumbWrapper}>
              <img 
                src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-3.jpg" 
                alt="Featured" 
                style={styles.featuredImg} 
              />
              <div style={{ ...styles.badge, backgroundColor: "#3cd8e8" }}>November 19, 2019</div>
            </div>
            <div style={styles.content}>
              <div style={styles.meta}>
                <span>Academy</span> • <span>By admin</span>
              </div>
              <h3 style={styles.featuredTitle}>
                <a href="#" style={styles.link}>A fun toddler coloring training on classroom</a>
              </h3>
              <p style={styles.excerpt}>
                Beautiful branding for changes by Never Now in Australia. changes is a platform for open discussion in an inclusive and collaborative environment...
              </p>
            </div>
          </article>
        </div>

        {/* RIGHT COLUMN: Grid */}
        <div style={styles.gridColumn}>
          {postGridData.map((post) => (
            <article key={post.id} style={styles.smallCard}>
              <div style={styles.thumbWrapper}>
                <img src={post.img} alt={post.title} style={styles.smallImg} />
                <div style={{ ...styles.badge, backgroundColor: post.dateBg, fontSize: '10px' }}>
                  {post.date}
                </div>
              </div>
              <div style={styles.smallContent}>
                <h4 style={styles.smallTitle}>
                  <a href="#" style={styles.link}>{post.title}</a>
                </h4>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "80px 20px",
    backgroundColor: "#139ee3",
    fontFamily: "'Inter', sans-serif",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
  },
  thumbWrapper: {
    position: "relative",
    overflow: "hidden",
  },
  featuredImg: {
    width: "100%",
    height: "350px",
    objectFit: "cover",
    display: "block",
  },
  badge: {
    position: "absolute",
    bottom: 0,
    left: 0,
    padding: "6px 15px",
    color: "#fff",
    fontWeight: "600",
    borderRadius: "0 10px 0 0",
  },
  content: {
    padding: "30px",
  },
  meta: {
    fontSize: "0.85rem",
    color: "#888",
    marginBottom: "10px",
  },
  featuredTitle: {
    fontSize: "1.5rem",
    margin: "10px 0",
  },
  excerpt: {
    color: "#666",
    lineHeight: "1.6",
    fontSize: "0.95rem",
  },
  gridColumn: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  smallCard: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,0.04)",
  },
  smallImg: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
  smallContent: {
    padding: "15px",
  },
  smallTitle: {
    fontSize: "0.95rem",
    margin: 0,
    lineHeight: "1.4",
  },
  link: {
    textDecoration: "none",
    color: "#333",
    transition: "color 0.3s",
  },
};

// Hover handling would usually be done via CSS classes or a library like styled-components, 
// but for inline-styles, the color can be handled via standard CSS logic or a helper.

export default BlogSection;