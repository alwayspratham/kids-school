import { useState } from "react";

const testimonials = [
  {
    name: "John Cena",
    quote:
      "In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus.",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2020/01/special-testi-img1.jpg",
  },
  {
    name: "Aurora Lane",
    quote:
      "Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales.",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2020/01/special-testi-img2.jpg",
  },
  {
    name: "Buck Beak",
    quote:
      "Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus.",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2020/01/special-testi-img3.jpg",
  },
  {
    name: "Susan Pevensie",
    quote:
      "Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2020/01/special-testi-img4.jpg",
  },
  {
    name: "Edmund Pevensie",
    quote:
      "Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales.",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2020/01/special-testi-img5.jpg",
  },
  {
    name: "Lilly Thomas",
    quote:
      "Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue.",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2020/01/special-testi-img6.jpg",
  },
];

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleSelect = (index) => {
    if (index === activeIndex) return;

    // Fade out → update → fade in
    setVisible(false);
    setTimeout(() => {
      setActiveIndex(index);
      setVisible(true);
    }, 300);
  };

  const active = testimonials[activeIndex];

  return (
    <section style={styles.section}>
      {/* Left: Text Content */}
      <div style={styles.content}>
        <h2 style={styles.heading}>Clients Testimonials</h2>
        <p style={styles.intro}>
          Cum sociis natoque penatibus et magnis dis parturient montes. nascetur
          ridiculus mus. rhoncus ut, imperdiet a, venenatis vitae, justo.
        </p>

        <div
          style={{
            ...styles.quoteBox,
            opacity: visible ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          <blockquote style={styles.blockquote}>"{active.quote}"</blockquote>
          <div style={styles.authorInfo}>
            <h4 style={styles.authorName}>{active.name}</h4>
          </div>
        </div>
      </div>

      {/* Right: Image Grid */}
      <div style={styles.imageGrid}>
        {testimonials.map((t, i) => (
          <div
            key={i}
            onClick={() => handleSelect(i)}
            style={{
              ...styles.imgWrapper,
              borderColor: i === activeIndex ? "#ff5722" : "transparent",
              filter: i === activeIndex ? "grayscale(0%)" : "grayscale(0%)",
              transform: i === activeIndex ? "scale(1.05)" : "scale(1)",
            }}
          >
            <img src={t.image} alt={t.name} style={styles.img} />
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    
    display: "flex",
    alignItems: "center",
    gap: "40px",
    padding: "60px",
    maxWidth: "1100px",
    margin: "auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#fff",
    flexWrap: "wrap",
  },
  content: {
    flex: 1,
    minWidth: "280px",
  },
  heading: {
    fontSize: "32px",
    color: "#141212",
    marginBottom: "10px",
  },
  intro: {
    color: "#161716",
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "30px",
  },
  quoteBox: {
    minHeight: "120px",
  },
  blockquote: {
    fontStyle: "italic",
    color: "#d32806",
    margin: 0,
    padding: 0,
    fontSize: "18px",
    lineHeight: "1.5",
  },
  authorInfo: {
    marginTop: "20px",
  },
  authorName: {
    margin: 0,
    color: "#ff5722",
    fontSize: "18px",
  },
  imageGrid: {
    flex: 1,
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    minWidth: "280px",
  },
  imgWrapper: {
    cursor: "pointer",
    borderRadius: "10px",
    overflow: "hidden",
    border: "3px solid transparent",
    transition: "all 0.3s ease",
  },
  img: {
    width: "100%",
    display: "block",
    height: "auto",
  },
};

export default TestimonialSection;