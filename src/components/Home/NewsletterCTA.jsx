import React, { useState, useEffect } from "react";

const THEME_GREEN = "#2e7d32";

const NewsletterCTA = () => {
  // Real-time countdown state (Example: 1 hour starting point)
  const [timeLeft, setTimeLeft] = useState({
    minutes: 56,
    seconds: 12,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        clearInterval(timer);
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {/* Text Content Area */}
        <div style={styles.content}>
          <h2 style={styles.title}>
            New World, New Education <br /> It's Small World..!
          </h2>

          <div style={styles.timerBox}>
            <span style={styles.noticePrefix}>New Course Starts in </span>
            <span style={styles.noticeTimer}>
              {timeLeft.minutes} Minutes {timeLeft.seconds < 10 ? `0${timeLeft.seconds}` : timeLeft.seconds} Seconds
            </span>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <input
                type="email"
                placeholder="Your Mail Address"
                required
                style={styles.input}
              />
              <button type="submit" style={styles.button}>
                Subscribe
              </button>
            </div>
          </form>
        </div>

        {/* Decorative Image Area */}
        <div style={styles.imageWrapper}>
          <img
            src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/stripe-man-img.png"
            alt="Teacher Illustration"
            style={styles.personImg}
          />
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    backgroundColor: "#f7f9f7",
    padding: "80px 20px",
    overflow: "hidden",
    fontFamily: "'Inter', sans-serif",
  },
  container: {
    maxWidth: "1140px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    flexWrap: "wrap",
  },
  content: {
    flex: "1 1 500px",
    zIndex: 2,
  },
  title: {
    fontSize: "clamp(2rem, 5vw, 2.8rem)",
    fontWeight: "800",
    color: "#222",
    lineHeight: "1.2",
    margin: "0 0 20px 0",
  },
  timerBox: {
    fontSize: "1.1rem",
    marginBottom: "35px",
  },
  noticePrefix: {
    color: "#666",
  },
  noticeTimer: {
    color: THEME_GREEN,
    fontWeight: "700",
  },
  form: {
    maxWidth: "450px",
  },
  inputGroup: {
    display: "flex",
    backgroundColor: "#fff",
    padding: "6px",
    borderRadius: "50px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },
  input: {
    flex: 1,
    border: "none",
    padding: "12px 20px",
    borderRadius: "50px",
    outline: "none",
    fontSize: "1rem",
  },
  button: {
    backgroundColor: THEME_GREEN,
    color: "#fff",
    border: "none",
    padding: "12px 30px",
    borderRadius: "50px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },
  imageWrapper: {
    flex: "0 0 380px",
    display: "flex",
    justifyContent: "center",
  },
  personImg: {
    width: "100%",
    height: "auto",
    maxWidth: "380px",
  },
};

export default NewsletterCTA;