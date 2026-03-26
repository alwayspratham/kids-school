import React, { useState, useEffect } from "react";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Facilities",
    href: "#",
    children: [
      { label: "Brightroom", href: "/brightroom" },
      { label: "Library", href: "/Lab" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Admission", href: "/admission" },
  { label: "Alumni", href: "/alumni" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { icon: "fab fa-facebook-f", href: "#" },
  { icon: "fab fa-twitter", href: "#" },
  { icon: "fab fa-google-plus-g", href: "#" },
  { icon: "fab fa-linkedin-in", href: "#" },
];

// ── Dropdown Nav Item ─────────────────────────────────────────────────────────
const NavItem = ({ item, isMobile }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children?.length > 0;

  const handleToggle = (e) => {
    if (hasChildren && isMobile) {
      e.preventDefault();
      setOpen(!open);
    }
  };

  return (
    <li
      style={isMobile ? styles.navItemMobile : styles.navItem}
      onMouseEnter={() => !isMobile && setOpen(true)}
      onMouseLeave={() => !isMobile && setOpen(false)}
    >
      <a href={item.href} style={styles.navLink} onClick={handleToggle}>
        {item.label}
        {hasChildren && <span style={styles.arrow}>&#9660;</span>}
      </a>

      {hasChildren && open && (
        <ul style={isMobile ? styles.dropdownMobile : styles.dropdown}>
          {item.children.map((child, i) => (
            <DropdownItem key={i} child={child} />
          ))}
        </ul>
      )}
    </li>
  );
};

// ── Dropdown Child Item ───────────────────────────────────────────────────────
const DropdownItem = ({ child }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <li
      style={{
        ...styles.dropdownItem,
        backgroundColor: hovered ? "#ff5722" : "transparent",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <a
        href={child.href}
        style={{
          ...styles.dropdownLink,
          color: hovered ? "#ffffff" : "#333333",
        }}
      >
        {child.label}
      </a>
    </li>
  );
};

// ── Main Header ───────────────────────────────────────────────────────────────
const Header = () => {
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
      if (window.innerWidth >= 992) setIsMenuOpen(false);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />

      <header style={styles.header}>
        {/* Top Bar - Hidden on Mobile to save space */}
        {!isMobile && (
          <div style={styles.topBar}>
            <div style={styles.topLeft}>
              <a href="mailto:info@example.com" style={styles.contactLink}>
                <i className="far fa-envelope" style={styles.contactIcon}></i>
                info@example.com
              </a>
              <a href="tel:888856789003" style={styles.contactLink}>
                <i className="fas fa-phone" style={styles.contactIcon}></i>8 888 567.890.03
              </a>
            </div>
            <div style={styles.topRight}>
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  style={{
                    ...styles.socialLink,
                    color: hoveredSocial === i ? "#ff5722" : "#cccccc",
                  }}
                  onMouseEnter={() => setHoveredSocial(i)}
                  onMouseLeave={() => setHoveredSocial(null)}
                >
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Main Nav Container */}
        <div style={styles.mainHeader}>
          <div style={styles.logoWrap}>
            <img
              src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/logo.png"
              alt="Logo"
              style={styles.logo}
            />
          </div>

          {/* Hamburger Icon */}
          {isMobile && (
            <div style={styles.menuIcon} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
            </div>
          )}

          {/* Navigation Menu */}
          <ul
            style={{
              ...styles.navMenu,
              ...(isMobile ? styles.navMenuMobile : {}),
              display: isMobile && !isMenuOpen ? "none" : "flex",
            }}
          >
            {navItems.map((item, i) => (
              <NavItem key={i} item={item} isMobile={isMobile} />
            ))}
          </ul>
        </div>
      </header>
    </>
  );
};

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  header: {
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    position: "relative",
    zIndex: 1000,
  },
  topBar: {
    backgroundColor: "#111111",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 40px",
  },
  topLeft: { display: "flex", gap: "28px" },
  contactLink: { color: "#cccccc", textDecoration: "none", fontSize: "13px", display: "flex", alignItems: "center", gap: "7px" },
  contactIcon: { color: "#ff5722", fontSize: "12px" },
  topRight: { display: "flex", gap: "16px" },
  socialLink: { textDecoration: "none", fontSize: "13px", transition: "color 0.2s" },
  
  mainHeader: {
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid #eeeeee",
    height: "80px",
  },
  logoWrap: { padding: "12px 0" },
  logo: { height: "50px", objectFit: "contain" },
  
  menuIcon: { fontSize: "24px", cursor: "pointer", color: "#333" },

  navMenu: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
    gap: "4px",
  },
  navMenuMobile: {
    position: "absolute",
    top: "80px",
    left: 0,
    width: "100%",
    flexDirection: "column",
    backgroundColor: "#fff",
    boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
    padding: "10px 0",
  },
  navItem: { position: "relative" },
  navItemMobile: { width: "100%", borderBottom: "1px solid #f9f9f9" },
  
  navLink: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 20px",
    color: "#333",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  arrow: { fontSize: "10px", color: "#999" },
  
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    backgroundColor: "#ffffff",
    listStyle: "none",
    padding: "6px 0",
    minWidth: "180px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    borderTop: "3px solid #ff5722",
  },
  dropdownMobile: {
    listStyle: "none",
    backgroundColor: "#fcfcfc",
    padding: "0",
    width: "100%",
  },
  dropdownItem: { transition: "background 0.2s" },
  dropdownLink: { display: "block", padding: "12px 30px", fontSize: "13px", textDecoration: "none" },
};

export default Header;