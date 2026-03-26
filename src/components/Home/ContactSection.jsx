import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    your_name: "",
    Email: "",
    tel: "",
    Post: "Studying Class",
    your_requirements: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const images = [
    { src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/square-shape-img1.jpg", alt: "Student Activity 1" },
    { src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/square-shape-img2.jpg", alt: "Student Activity 2" },
    { src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/square-shape-img3.jpg", alt: "Student Activity 3" },
    { src: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/square-shape-img4.jpg", alt: "Student Activity 4" },
  ];

  return (
    <>
      <style>{`
        /* Keep your design but handle the container spacing */
        .responsive-section {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          background-color: #f9f9f9;
          font-family: sans-serif;
          /* Responsive padding */
          padding: 20px; 
        }

        @media (min-width: 768px) {
          .responsive-section {
            padding: 50px; /* Your original desktop padding */
          }
        }

        .form-container-responsive {
          flex: 1;
          min-width: 300px;
          background-color: #ffffff;
          border-radius: 12px;
          /* Adjusted padding for smaller screens */
          padding: 20px;
        }

        @media (min-width: 768px) {
          .form-container-responsive {
            padding: 20px 40px; /* Your original desktop padding */
          }
        }

        .image-grid-responsive {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          min-width: 300px;
        }
      `}</style>

      <section className="responsive-section">
        {/* Image Grid */}
        <div className="image-grid-responsive">
          {images.map((img, i) => (
            <img key={i} src={img.src} alt={img.alt} style={styles.gridImg} />
          ))}
        </div>

        {/* Form Container */}
        <div className="form-container-responsive">
          <h4 style={styles.heading}>Ask About Kids Acts</h4>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              name="your_name"
              placeholder="Your Name"
              value={formData.your_name}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="email"
              name="Email"
              placeholder="Email Address"
              value={formData.Email}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="tel"
              name="tel"
              placeholder="Phone Number"
              value={formData.tel}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <select
              name="Post"
              value={formData.Post}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="Studying Class">Studying Class</option>
              <option value="First Std">First Std</option>
              <option value="Second Std">Second Std</option>
              <option value="Third Std">Third Std</option>
            </select>
            <input
              type="text"
              name="your_requirements"
              placeholder="Type Your Requirements"
              value={formData.your_requirements}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <div style={{ textAlign: "center" }}>
              <button
                type="submit"
                style={submitted ? styles.btnSuccess : styles.btn}
              >
                {submitted ? "Submitted ✓" : "Submit Now"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

// I removed the section/imageGrid/formContainer from here 
// to handle them via the <style> tag for responsiveness
const styles = {
  gridImg: {
    width: "100%",
    height: "auto",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "block",
  },
  heading: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    boxSizing: "border-box",
    fontSize: "14px",
  },
  btn: {
    backgroundColor: "#ff5722",
    color: "white",
    border: "none",
    padding: "15px 30px",
    cursor: "pointer",
    fontWeight: "bold",
    borderRadius: "4px",
    fontSize: "16px",
    transition: "background 0.3s",
  },
  btnSuccess: {
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    padding: "15px 30px",
    cursor: "default",
    fontWeight: "bold",
    borderRadius: "4px",
    fontSize: "16px",
  },
};

export default ContactSection;