import React from "react";

const staffData = [
  {
    id: 1,
    name: "John Parker (PhD)",
    position: "Instructor / Teacher",
    phone: "0987654321",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/team-img1.jpg",
  },
  {
    id: 2,
    name: "Lida Joans",
    position: "Instructor / Teacher",
    phone: "0987654321",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/team-img2.jpg",
  },
  {
    id: 3,
    name: "Michel Joarden",
    position: "Instructor / Teacher",
    phone: "0987654321",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/team-img3.jpg",
  },
  {
    id: 4,
    name: "Lilly Thomas",
    position: "Instructor / Teacher",
    phone: "0987654321",
    image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/team-img4.jpg",
  },
];

const StaffCard = ({ name, position, phone, image }) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.img} />

      <p style={styles.position}>{position}</p>
      <h3 style={styles.name}>{name}</h3>

      <a href={`tel:${phone}`} style={styles.phoneBtn}>
        <i className="fas fa-phone-alt" style={{ marginRight: "8px" }}></i>
        {phone}
      </a>
    </div>
  );
};

const QualifiedStaff = () => {
  return (
    <section style={styles.section}>
      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <h2 style={styles.title}>Our Qualified Staffs</h2>
      <div style={styles.underline}></div>

      <div style={styles.grid}>
        {staffData.map((staff) => (
          <StaffCard key={staff.id} {...staff} />
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    background: "#9bbb59", // ✅ green background
    padding: "80px 20px",
    textAlign: "center",
    color: "white",
  },

  title: {
    fontSize: "2.5rem",
    marginBottom: "10px",
    fontWeight: "600",
  },

  underline: {
    width: "60px",
    height: "4px",
    background: "white",
    margin: "10px auto 50px",
    borderRadius: "10px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "40px",
    maxWidth: "1100px",
    margin: "0 auto",
  },

  card: {
    textAlign: "center",
  },

  img: {
    width: "100%",
    borderRadius: "20px", // ✅ rounded image
    marginBottom: "15px",
  },

  position: {
    fontSize: "0.9rem",
    opacity: 0.9,
    marginBottom: "5px",
  },

  name: {
    fontSize: "1.3rem",
    fontWeight: "600",
    marginBottom: "15px",
  },

  phoneBtn: {
    display: "inline-flex",
    alignItems: "center",
    background: "white",
    color: "#333",
    padding: "10px 20px",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "0.9rem",
  },
};

export default QualifiedStaff;