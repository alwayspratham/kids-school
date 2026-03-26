import React from "react";

const THEME_GREEN = "#2e7d32";

const quickLinks = [
  { name: "General Information", href: "#" },
  { name: "Who We Are", href: "#" },
  { name: "Our Teachers", href: "#" },
  { name: "School History", href: "#" },
  { name: "Language Training", href: "#" },
];

const recentPosts = [
  {
    id: 1,
    title: "Reading practice for the students",
    date: "Nov 19, 2019",
    img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-20-150x150.jpg",
  },
  {
    id: 2,
    title: "A team dedicated to football matches",
    date: "Nov 19, 2019",
    img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/blog-21-150x150.jpg",
  },
];

const Footer = () => {
  return (
    <footer style={styles.footer}>
      {/* Wave Shape Divider */}
      <div style={styles.waveWrapper}>
        <svg viewBox="0 0 283.5 27.8" preserveAspectRatio="none" style={styles.waveSvg}>
          <path
            fill="#ffffff" 
            d="M283.5,9.7c0,0-7.3,4.3-14,4.6c-6.8,0.3-12.6,0-20.9-1.5c-11.3-2-33.1-10.1-44.7-5.7 s-12.1,4.6-18,7.4c-6.6,3.2-20,9.6-36.6,9.3C131.6,23.5,99.5,7.2,86.3,8c-1.4,0.1-6.6,0.8-10.5,2c-3.8,1.2-9.4,3.8-17,4.7 c-3.2,0.4-8.3,1.1-14.2,0.9c-1.5-0.1-6.3-0.4-12-1.6c-5.7-1.2-11-3.1-15.8-3.7C6.5,9.2,0,10.8,0,10.8V0h283.5V9.7z"
          ></path>
        </svg>
      </div>

      <div style={styles.container}>
        {/* Column 1: Brand */}
        <div style={styles.column}>
          <img
            src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/light-logo.png"
            alt="Logo"
            style={styles.logo}
          />
          <p style={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
          </p>
          <div style={styles.socials}>
            {['facebook-f', 'twitter', 'dribbble', 'google'].map(icon => (
              <a key={icon} href="#" style={styles.socialIcon}>
                <i className={`fab fa-${icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div style={styles.column}>
          <h4 style={styles.heading}>About School</h4>
          <ul style={styles.list}>
            {quickLinks.map((link, idx) => (
              <li key={idx} style={styles.listItem}>
                <a href={link.href} style={styles.link}>
                  <i className="fas fa-caret-right" style={styles.caret}></i> {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Recent Posts */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Recent Posts</h4>
          {recentPosts.map(post => (
            <div key={post.id} style={styles.postCard}>
              <img src={post.img} alt="post" style={styles.postThumb} />
              <div>
                <a href="#" style={styles.postTitle}>{post.title}</a>
                <span style={styles.postDate}>{post.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Column 4: Contact */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Keep In Touch</h4>
          <p style={styles.text}>Our school is the perfect environment for language studies.</p>
          <div style={styles.contactItem}>
            <i className="fab fa-telegram-plane" style={styles.contactIcon}></i>
            <span>79200 Iskandar Puteri, Malaysia</span>
          </div>
          <div style={styles.contactItem}>
            <i className="fas fa-phone" style={styles.contactIcon}></i>
            <span>+6 Malaysia 07-5602200</span>
          </div>
          <div style={styles.contactItem}>
            <i className="far fa-envelope" style={styles.contactIcon}></i>
            <span style={{ color: THEME_GREEN }}>support@domain.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    width:"100%",
    backgroundColor: "#0c34d5",
    color: "#fff",
    position: "relative",
    fontFamily: "'Inter', sans-serif",
    paddingBottom: "50px",
  },
  waveWrapper: {
    width: "100%",
    lineHeight: 0,
    overflow: "hidden",
  },
  waveSvg: {
    width: "100%",
    height: "50px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 20px 0",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "30px",
  },
  column: {
    flex: "1 1 250px",
  },
  logo: {
    maxWidth: "180px",
    marginBottom: "20px",
  },
  text: {
    color: "#aaa",
    fontSize: "0.9rem",
    lineHeight: "1.6",
    marginBottom: "20px",
  },
  heading: {
    fontSize: "1.2rem",
    marginBottom: "25px",
    fontWeight: "700",
    borderBottom: `2px solid ${THEME_GREEN}`,
    display: "inline-block",
    paddingBottom: "5px",
  },
  socials: {
    display: "flex",
    gap: "10px",
  },
  socialIcon: {
    width: "35px",
    height: "35px",
    backgroundColor: "rgba(10, 6, 22, 0.87)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "4px",
    color: "#fff",
    textDecoration: "none",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    marginBottom: "12px",
  },
  link: {
    color: "#aaa",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "0.3s",
  },
  caret: {
    color: THEME_GREEN,
    marginRight: "8px",
  },
  postCard: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
  },
  postThumb: {
    width: "60px",
    height: "60px",
    borderRadius: "8px",
    objectFit: "cover",
  },
  postTitle: {
    display: "block",
    color: "#fff",
    fontSize: "0.9rem",
    fontWeight: "500",
    textDecoration: "none",
    marginBottom: "5px",
  },
  postDate: {
    fontSize: "0.8rem",
    color: "#666",
  },
  contactItem: {
    display: "flex",
    gap: "12px",
    marginBottom: "15px",
    fontSize: "0.9rem",
    color: "#aaa",
  },
  contactIcon: {
    color: THEME_GREEN,
    marginTop: "3px",
  },
};

export default Footer;