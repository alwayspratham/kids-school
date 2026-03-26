import React from 'react';
import { NavLink } from 'react-router-dom';

const LabSidebar = () => {

  const navLinks = [
    { name: "Multimedia", path: "/facilities/multimedia" },
    { name: "Lab & Library", path: "/lab" },
    { name: "Meeting Hall", path: "/facilities/meeting-hall" },
    { name: "Play Grounds", path: "/facilities/play-grounds" },
    { name: "Sports Clubs", path: "/facilities/sports-clubs" },
    { name: "Bright Classroom", path: "/facilities/bright-classroom" },
  ];

  return (
    <div style={styles.wrapper}>

      {/* --- Menu Section --- */}
      <div style={styles.navContainer}>
        <ul style={styles.navList}>
          {navLinks.map((link) => (
            <li key={link.path} style={styles.navItem}>
              <NavLink
                to={link.path}
                style={({ isActive }) => ({
                  ...styles.navLink,
                  ...(isActive ? styles.activeLink : {})
                })}
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && <span style={styles.activeArrow}>▶</span>}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* --- Recent Program Widget --- */}
      <div style={styles.widget}>
        <h4 style={styles.widgetTitle}>Recent Program</h4>
        <div style={styles.widgetContent}>
          <p style={styles.noData}>No Events found</p>
        </div>
      </div>

      {/* --- Quick Contact Widget --- */}
      <div style={styles.widget}>
        <h4 style={styles.widgetTitle}>Quick Contact</h4>
        <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Enter Name" style={styles.input} />
          <textarea placeholder="Your Message" style={styles.textarea} />
          <button type="submit" style={styles.submitBtn}>
            Send Message
          </button>
        </form>
      </div>

    </div>
  );
};

const styles = {
  wrapper: {
    width: '100%',
    maxWidth: '300px',
    margin: '0 auto',
  },
  navContainer: {
    backgroundColor: '#fff',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  navList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  navItem: {
    borderBottom: '1px solid #f2f2f2',
  },
  navLink: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    textDecoration: 'none',
    color: '#444',
    fontSize: '15px',
    fontWeight: '600',
  },
  activeLink: {
    backgroundColor: '#ff5722',
    color: '#fff',
  },
  activeArrow: {
    fontSize: '10px',
  },
  widget: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    borderTop: '4px solid #ff5722',
    marginTop: '20px',
  },
  widgetTitle: {
    fontSize: '18px',
    margin: '0 0 20px 0',
    color: '#333',
    fontWeight: 'bold',
  },
  widgetContent: {
    color: '#888',
    fontSize: '14px',
  },
  noData: { margin: 0 },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    padding: '12px',
    border: '1px solid #eee',
    borderRadius: '5px',
    backgroundColor: '#f9f9f9',
    outline: 'none',
  },
  textarea: {
    padding: '12px',
    border: '1px solid #eee',
    borderRadius: '5px',
    backgroundColor: '#f9f9f9',
    minHeight: '100px',
    resize: 'none',
    outline: 'none',
  },
  submitBtn: {
    backgroundColor: '#333',
    color: '#fff',
    border: 'none',
    padding: '12px',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
  }
};

export default LabSidebar;