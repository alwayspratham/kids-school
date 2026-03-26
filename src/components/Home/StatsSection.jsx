import React, { useEffect, useRef, useState } from "react";

const statsData = [
  {
    id: 1,
    target: 2453,
    title: "Students Passed",
   svg: (
      <svg viewBox="0 0 100 100" style={{ fill: "#ffffff", width: "100%", height: "100%" }}>
        <path 
          fillRule="evenodd" 
          clipRule="evenodd" 
          d="M41.2,30.6v4.3c-0.1,4.7,4,8.7,8.7,8.7c4.7,0,8.8-3.9,8.7-8.6v-8.7c-2.3,0-4.4-0.9-6-2.4 C50.4,27.8,46.1,30.6,41.2,30.6L41.2,30.6z M47.7,59.3v36.4h4.4V59.3H47.7L47.7,59.3z M43.3,94.8V59L21.5,45.4c0,5.2,0,10.5,0,15.7 l1.9,0.9c2.6,1.3,4.6,4.2,4.6,7.2c0,2.7,0,5.4,0,8.1c0,2.2-1,4.2-3,5.3L43.3,94.8L43.3,94.8z M56.4,94.8V59l21.8-13.6v15.8L76.6,62 c-2.6,1.3-4.6,4.2-4.6,7.2c0,2.7,0,5.4,0,8.1c0,1.6,0.5,3.1,1.6,4.2c0.4,0.4,0.8,0.7,1.3,1L56.4,94.8L56.4,94.8z M87.2,70 c0,2.9,0,1.5,0,4.4c0,1.4-1.3,3-2.6,3.3l-5.8,1.2c-1.3,0.3-2.5-0.2-2.5-1.6c0-4.4,0-3.8,0-8.1c0-1.2,1-2.7,2.2-3.2l4.4-2.1v-4.4 C87.3,61.7,87.2,63.6,87.2,70L87.2,70z M12.8,70c0,2.9,0,1.5,0,4.4c0,1.4,1.3,3,2.6,3.3l5.8,1.2c1.3,0.3,2.5-0.2,2.5-1.6 c0-4.4,0-3.8,0-8.1c0-1.2-1-2.7-2.2-3.2l-4.4-2.1v-4.4C12.7,61.7,12.8,63.6,12.8,70L12.8,70z M14.5,81.9c-3.4-0.7-6.1-4.2-6.1-7.6 c0-1.5,0-2.9,0-4.4c0-6.8,0-10.9,6.7-14.4l2-1v-17l9.5,6c0.8-0.3,1.4-1.1,1.4-2V21.9C28,9.9,37.9,0,49.9,0 c11.9,0,21.9,9.9,21.8,21.9v19.6c0,0.9,0.6,1.7,1.4,2l9.5-6v16.9l2.2,1.1c6.8,3.5,6.7,7.7,6.7,14.4c0,1.5,0,2.9,0,4.4 c0,3.4-2.7,6.9-6.1,7.6l-2.9,0.6L56.4,100H43.3L17.2,82.6L14.5,81.9L14.5,81.9z M59,52.2l10.1-6.3c-1.1-1.2-1.8-2.7-1.8-4.5V21.8 c0.1-9.6-7.9-17.5-17.4-17.5c-9.5,0-17.5,7.9-17.4,17.5v19.6c0,1.7-0.7,3.3-1.8,4.5l10.1,6.3v-8c-2.4-2.4-4-5.7-3.9-9.3v-4.3v-4.4 h4.3c4.8,0,8.8-3.9,8.8-8.8v-4.4h4.4v4.4c0,2.4,2,4.4,4.4,4.4H63v4.3v8.7c0,3.6-1.5,6.9-3.9,9.3V52.2L59,52.2z M45.1,54.9h9.6V47 c-1.5,0.6-3.1,0.9-4.8,0.9c-1.7,0-3.3-0.3-4.8-0.9V54.9L45.1,54.9z" 
        />
      </svg>
    ),
  },
  {
    id: 2,
    target: 678,
    title: "Qualified Staff",
    svg: (
      <svg viewBox="0 0 100 100" style={{ fill: "#ffffff", width: "100%", height: "100%" }}>
        <path 
          fillRule="evenodd" 
          clipRule="evenodd" 
          d="M31.8,43.2h4.5v45.5h-4.5V43.2L31.8,43.2z M13.6,11.4h72.7v4.5H13.6V11.4L13.6,11.4z M18.2,20.5h63.6V25h-9.1 v9.1h11.4c8.8,0,15.9,7.1,15.9,15.9c0,8.8-7.1,15.9-15.9,15.9c-6.2,0-11.4-5.1-11.4-11.4c0-6.2,5.1-11.4,11.4-11.4 c3.8,0,6.8,3.1,6.8,6.8c0,3.8-3.1,6.8-6.8,6.8c-1.2,0-2.3-1-2.3-2.3c0-1.2,1-2.3,2.3-2.3c1.3,0,2.3-1,2.3-2.3c0-1.3-1-2.3-2.3-2.3 c-0.3,0-0.6,0-0.8,0.1c-3.4,0.4-6,3.3-6,6.8c0,3.7,3.1,6.8,6.8,6.8c6.3,0,11.4-5.1,11.4-11.4c0-6.3-5.1-11.4-11.4-11.4H72.7H27.3 H15.9C9.6,38.6,4.5,43.7,4.5,50c0,6.3,5.1,11.4,11.4,11.4c3.7,0,6.8-3.1,6.8-6.8c0-3.5-2.6-6.4-6-6.8c-0.3,0-0.6,0-0.8-0.1 c-1.3,0-2.3,1-2.3,2.3c0,1.3,1,2.3,2.3,2.3c1.2,0,2.3,1,2.3,2.3c0,1.2-1,2.2-2.2,2.3c-3.8,0.1-6.9-3.1-6.9-6.8 c0-3.8,3.1-6.8,6.8-6.8c6.2,0,11.4,5.1,11.4,11.4c0,6.2-5.1,11.4-11.4,11.4C7.1,65.9,0,58.8,0,50c0-8.8,7.1-15.9,15.9-15.9h11.4V25 h-9.1V20.5L18.2,20.5z M68.2,25H31.8v9.1h36.4V25L68.2,25z M63.6,43.2h4.5v45.5h-4.5V43.2L63.6,43.2z M54.5,43.2h4.5v45.5h-4.5V43.2 L54.5,43.2z M40.9,43.2h4.5v45.5h-4.5V43.2L40.9,43.2z" 
        />
      </svg>
    )
  },
  {
    id: 3,
    target: 52,
    title: "Courses in Trails",
    svg: (
      <svg viewBox="0 0 100 100" style={{ fill: "#ffffff", width: "100%", height: "100%" }}>
        <path d="M94.5,69.2H52.1v5.5h42.4V69.2z M89,25.3H57.6v5.5H89V25.3z M34.3,36.3 c-0.9-2.6-1.4-5.3-1.4-8.2s0.5-5.6,1.4-8.2h-9.6c-4.5,0-8.2,3.7-8.2,8.2s3.7,8.2,8.2,8.2H34.3z" />
      </svg>
    ),
  },
  {
    id: 4,
    target: 936,
    title: "Equipments",
    svg: (
      <svg viewBox="0 0 100 100" style={{ fill: "#ffffff", width: "100%", height: "100%" }}>
        <path d="M66.8,53.5l5.8,15.9h6v4.4h-4.4l4,10.9L74,86.2l3,8.2l-2.6,5.6l-4.5-12.3l-4.1,1.5l-5.6-15.4H39.8l-5.6,15.4" />
      </svg>
    ),
  },
];

const StatCard = ({ target, title, svg }) => {
  const [count, setCount] = useState(0);
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          startAnimation();
        }
      },
      { threshold: 0.3 } // Trigger slightly earlier for better UX
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [target]);

  const startAnimation = () => {
    let startTimestamp = null;
    const duration = 2000; // 2 seconds animation

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.card,
        ...(hovered ? styles.cardHovered : {}),
      }}
    >
      <div style={styles.iconBox}>{svg}</div>
      <span style={styles.number}>{count.toLocaleString()}</span>
      <span style={styles.label}>{title}</span>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section style={styles.wrapper}>
      <div style={styles.container}>
        {statsData.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>
    </section>
  );
};

const styles = {
  wrapper: {
    padding: "80px 20px",
    backgroundColor: "#f9f9f9",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "30px",
  },
  card: {
    background: "#fff",
    padding: "50px 30px",
    textAlign: "center",
    borderRadius: "24px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    borderBottom: "4px solid transparent",
    cursor: "pointer",
  },
  cardHovered: {
    transform: "translateY(-12px)",
    borderBottom: "4px solid #0e88e4",
    boxShadow: "0 20px 50px rgba(255, 87, 34, 0.15)",
  },
  iconBox: {
    width: "75px",
    height: "75px",
    margin: "0 auto 25px",
    backgroundColor: "#108ee8",
    padding: "20px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
  },
  number: {
    display: "block",
    fontSize: "3rem",
    fontWeight: "800",
    color: "#222",
    lineHeight: 1.2,
    marginBottom: "8px",
  },
  label: {
    fontSize: "0.9rem",
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    fontWeight: "700",
  },
};

export default StatsSection;