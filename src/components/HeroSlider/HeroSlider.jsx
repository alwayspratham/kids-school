import { useState, useEffect, useRef } from "react";

const WP = "//pallikoodam.wpengine.com/wp-content/uploads/2019/11";

const slides = [
  {
    pretitle: "Practical teaching &",
    pretitleColor: "#6f1ab7",
    pretitleSize: 41,
    title: "Social Development",
    titleColor: "#fe9e00",
    titleSize: 41,
    description:
      "We aim at success by creating skills necessary for kids to enrich & empower in studies & sports.",
    descSize: 17,
    descWeight: 600,
    btnLabel: "Learn More",
    btnSize: 13,
    btnHeight: 38,
    btnPadding: "0 32px",
    bg: `${WP}/slider2-bg.png`,
    fallbackBg: "linear-gradient(135deg,#fff8f0,#fef3e2)",
    decos: [
      { src: `${WP}/yellow-shape.png`, style: { width: 227, top: 20, left: 30, opacity: 0.7 } },
      { src: `${WP}/color-bars.png`,   style: { width: 200, top: -20, right: 10, opacity: 0.85 } },
      { src: `${WP}/shape-bar.png`,    style: { width: 100, bottom: 30, right: 60, opacity: 0.8 } },
    ],
  },
  {
    titleJSX: true,
    titleSize: 44,
    description:
      "With the courage, Confidence, Creativity and Compassion to make their Unique Contribution in a Diverse and Dynamic World.",
    descSize: 16,
    descWeight: 600,
    descMaxWidth: 520,
    btnLabel: "Enroll Now",
    btnSize: 16,
    btnHeight: 50,
    btnPadding: "0 40px",
    bg: `${WP}/slider1-bg.png`,
    fallbackBg: "linear-gradient(135deg,#f0f8ff,#e8f4fd)",
    decos: [
      { src: `${WP}/rocket-doodle.png`,    style: { width: 180, top: 30, right: 80, opacity: 0.85 } },
      { src: `${WP}/arts-doodle.png`,      style: { width: 120, bottom: 40, left: 20, opacity: 0.7 } },
      { src: `${WP}/creativity-doodle.png`,style: { width: 160, top: 20, right: 20, opacity: 0.6 } },
    ],
  },
  {
    pretitle: "'Fun In School'",
    pretitleColor: "#6f1ab7",
    pretitleSize: 26,
    title: "Creative Learning",
    titleColor: "#eb3ede",
    titleSize: 41,
    bulletList: [
      "Creative Lesson Plans",
      "1,000+ Worksheets & Craft Sheets",
      "Weekly Academic Training for Kids",
      "Universal Workshop for Children",
    ],
    btnLabel: "Learn More",
    btnSize: 13,
    btnHeight: 38,
    btnPadding: "0 32px",
    bg: `${WP}/slider3-bg.png`,
    fallbackBg: "linear-gradient(135deg,#fdf0ff,#f9e6ff)",
    decos: [
      { src: `${WP}/yellow-shape.png`,  style: { width: 227, top: 20, left: 30, opacity: 0.7 } },
      { src: `${WP}/purple-shape.png`,  style: { width: 213, top: -48, right: 10, opacity: 0.9 } },
      { src: `${WP}/pink-shape.png`,    style: { width: 91, bottom: 40, right: 80, opacity: 0.85 } },
    ],
  },
];

const DURATION = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);

  const goTo = (index) => {
    setCurrent(index);
    setProgress(0);
  };

  useEffect(() => {
    clearInterval(intervalRef.current);
    setProgress(0);
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrent((c) => (c + 1) % slides.length);
          return 0;
        }
        return prev + 100 / (DURATION / 100);
      });
    }, 100);
    return () => clearInterval(intervalRef.current);
  }, [current]);

  const slide = slides[current];

  return (
    <div style={{ borderRadius: 12, overflow: "hidden", fontFamily: "sans-serif" }}>
      {/* Slide */}
      <div
        style={{
          position: "relative",
          minHeight: 360,
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <img
          src={slide.bg}
          alt=""
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.style.background = slide.fallbackBg;
          }}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", zIndex: 0,
          }}
        />

        {/* Decorative images */}
        {slide.decos.map((d, i) => (
          <img
            key={i}
            src={d.src}
            alt=""
            style={{
              position: "absolute",
              pointerEvents: "none",
              zIndex: 1,
              width: d.style.width,
              top: d.style.top ?? "auto",
              bottom: d.style.bottom ?? "auto",
              left: d.style.left ?? "auto",
              right: d.style.right ?? "auto",
              opacity: d.style.opacity ?? 1,
            }}
          />
        ))}

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2, padding: "52px 48px 48px" }}>
          {/* Pretitle */}
          {slide.pretitle && (
            <p style={{
              fontSize: slide.pretitleSize,
              fontWeight: 700,
              color: slide.pretitleColor,
              letterSpacing: "-1px",
              lineHeight: 1.3,
              margin: "0 0 4px",
            }}>
              {slide.pretitle}
            </p>
          )}

          {/* Title — slide 2 uses inline JSX */}
          {slide.titleJSX ? (
            <h2 style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.2, margin: "0 0 16px" }}>
              <span style={{ color: "#01acfd" }}>Empowering students</span> from
              <br />small age <span style={{ color: "#fea301" }}>towards vision.</span>
            </h2>
          ) : (
            <h2 style={{
              fontSize: slide.titleSize,
              fontWeight: 700,
              color: slide.titleColor,
              letterSpacing: "-1px",
              lineHeight: 1.25,
              margin: "0 0 16px",
            }}>
              {slide.title}
            </h2>
          )}

          {/* Description */}
          {slide.description && (
            <p style={{
              fontSize: slide.descSize,
              fontWeight: slide.descWeight,
              lineHeight: 1.7,
              color: "#111",
              maxWidth: slide.descMaxWidth ?? 400,
              margin: "0 0 28px",
            }}>
              {slide.description}
            </p>
          )}

          {/* Bullet list (slide 3) */}
          {slide.bulletList && (
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
              {slide.bulletList.map((item, i) => (
                <li key={i} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  fontSize: 15, lineHeight: 1.7, color: "#222",
                  letterSpacing: "0.5px",
                }}>
                  <i className="fa fa-smile-o" style={{ color: "#eb3ede", fontSize: 16 }} />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {/* Button */}
          <button style={{
            background: "#111", color: "#fff", border: "none",
            padding: slide.btnPadding,
            height: slide.btnHeight, lineHeight: `${slide.btnHeight}px`,
            borderRadius: 999, fontSize: slide.btnSize,
            fontWeight: 700, cursor: "pointer",
          }}>
            {slide.btnLabel}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "rgba(0,0,0,0.1)" }}>
        <div style={{
          height: "100%", background: "#111",
          width: `${progress}%`, transition: "width 0.1s linear",
        }} />
      </div>

      {/* Bullets */}
      <div style={{ display: "flex", justifyContent: "center", gap: 10, padding: "14px 0 16px" }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: 10, height: 10, borderRadius: "50%",
              background: i === current ? "#111" : "#ccc",
              border: "none", cursor: "pointer", padding: 0,
              transform: i === current ? "scale(1.3)" : "scale(1)",
              transition: "all 0.2s",
            }}
          />
        ))}
      </div>
    </div>
  );
}