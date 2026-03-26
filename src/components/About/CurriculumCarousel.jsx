import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CurriculumSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(2);

  const cardData = [
    {
      title: "Language Skills",
      text: "Cum sociis natoque penatibus et magnis dis parturient montes nascetur ridiculus mus magnis dis sociis natoque.",
      color: "#8E44AD",
      icon: (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path fill="white" d="M13.4,57h46.2l32.5-32.5H45.9L13.4,57z M49.7,33.7V43h-9.3L49.7,33.7z M49.7,47.7v4.6h4.6V29.1h-6.6L24.6,52.3h6.6l4.6-4.6H49.7V47.7z M96.7,19.8l3.3,3.3L61.5,61.6H11.6 c-3.8,0-7,3.1-7,7c0,3.8,3.1,7,7,7h47.9l37.2-37.2l3.3,3.3L61.5,80.2H11.6C5.2,80.2,0,75,0,68.6c0-3.2,1.3-6.1,3.4-8.2L44,19.8H96.7V19.8z M96.7,35.7v-6.6L59.6,66.3H11.6v4.6h49.9L96.7,35.7z" />
        </svg>
      )
    },
    {
      title: "Art & Drawing",
      text: "Nurturing creativity and fine motor skills through visual arts and crafts.",
      color: "#F1C40F",
      icon: (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path fill="white" d="M65,45.7l16.7-16.7h8.2L100,8.7L91.3,0L70.9,10.2v8.2L54.3,35 c-5.2-2.8-11.3-4.2-16.9-1.5c-3.8,1.9-6.2,4.8-8.1,8.5c-0.7,1.4-1.8,4.3-2.9,5.3c-0.8,0.9-2.6,0.7-3.7,0.5c-2.6-0.4-5.2-0.2-7.7,0.6 c-7.5,2.2-13,8.7-14.6,16.2c-2,9.7,2.3,18.9,8.9,25.8l0.1,0.1l0.1,0.1c6.9,6.6,16.1,11,25.8,8.9c7.5-1.6,14.1-7.1,16.2-14.6 c0.7-2.5,0.9-5.1,0.6-7.7c-0.1-1.1-0.3-2.8,0.5-3.7c1-1,3.9-2.2,5.3-2.9c3.7-1.9,6.6-4.2,8.5-8.1C69.2,57.1,67.8,50.9,65,45.7 L65,45.7z M41.9,58.1c-0.7-0.7-1.6-1.1-2.5-1.1l-4,4c0,0.9,0.4,1.8,1.1,2.5c0.7,0.7,1.6,1.1,2.5,1.1l4-4 C42.9,59.7,42.6,58.8,41.9,58.1L41.9,58.1z M35.6,82.2l-3.6-3.6l9.3-9.3c1.5-0.4,2.9-1.1,4.1-2.3c1.2-1.2,2-2.6,2.3-4.1l13.4-13.4 c1.7,3.7,2.3,7.6,0.7,10.9c-4.3,8.9-16.5,5.1-14.8,17.5c1.8,13.3-16.8,25.6-34.1,9c-16.6-17.3-4.3-35.9,9-34.1 c12.5,1.7,8.6-10.5,17.5-14.8c3.3-1.6,7.2-1,10.9,0.7L37.1,52.2c-1.5,0.4-2.9,1.1-4.1,2.3c-1.2,1.2-2,2.6-2.3,4.1l-9.3,9.3l-3.6-3.6 l-3.6,3.6l17.9,17.9L35.6,82.2L35.6,82.2z M28.5,75.1l-3.6-3.6l6.5-6.5c0.4,0.7,0.9,1.4,1.5,2c0.6,0.6,1.3,1.1,2,1.5L28.5,75.1 L28.5,75.1z M43.4,53L55,41.4l0.6-0.6L76,20.4v-7.1l14.3-7.1l3.6,3.6L86.7,24h-7.1L60.8,42.8L58.6,45L47,56.6 c-0.4-0.7-0.9-1.4-1.5-2.1C44.8,53.9,44.2,53.4,43.4,53L43.4,53z"/> </svg>
      )
    },
    {
      title: "Certificate",
      text: "Celebrating milestones and achievements in early education journey.",
      color: "#27AE60",
      icon: (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path fill="white" d="M23.7,75.6c3-3.5,4.8-8.6,4.8-14.3c0-1.6-0.3-3.3-1-4.8h23.3 c0.3,1.5,0.5,3.1,0.5,4.8c0,5.7-1.9,10.8-4.8,14.3H23.7L23.7,75.6z M48.4,35.8l-9.5-9.5v-6.7l12.8,12.8l12.8-12.8v6.7l-16,16h6.3 l12.6-12.6h6.7L61.6,42.3h24.2v4.8c-3.1-0.1-5.7,2.2-7.2,4.8h14.2c4.8,0,7.1,5.5,7.1,9.5c0,10.5-6.4,19-14.3,19H14.3 C6.4,80.4,0,71.9,0,61.3c0-10.5,6.4-19,14.3-19h27.6L29.3,29.7H36l9.2,9.2L48.4,35.8L48.4,35.8z M49.5,51.8H26.7h-5.2 c-3.9,0.1-6.2,3.6-6.9,7.1c-0.5,2.3-0.3,5.5-0.2,7.2h9c-1.3,5.5-4.8,9.5-9,9.5c-5.3,0-9.5-6.4-9.5-14.3c0-7.9,4.3-14.3,9.5-14.3 h32.3C47.7,48.4,48.7,50,49.5,51.8L49.5,51.8z M52.4,47.1h5.3c2.1,4.4,3.2,9.4,3.2,14.3c0,4.8-1.1,9.8-3.2,14.3h-5.3 c2.5-4.3,3.8-9.5,3.8-14.3C56.1,56.5,54.9,51.4,52.4,47.1L52.4,47.1z M62.9,47.1h13.4c-1.2,1.4-2.1,3-2.9,4.8h-8.9 C64,50.2,63.5,48.6,62.9,47.1L62.9,47.1z M65.4,56.6h27.5c1.9,0,2.4,3.6,2.4,4.8c0,7.9-4.3,14.3-9.5,14.3H62.9 c1.8-4.5,2.8-9.4,2.8-14.3C65.7,59.8,65.6,58.2,65.4,56.6L65.4,56.6z M23.8,61.3H19c0-2.6,1.1-4.8,2.4-4.8 C23.4,56.6,23.8,60.2,23.8,61.3L23.8,61.3z"/>
        </svg>
      )
    },
    {
      title: "Staff",
      text: "Dedicated professionals committed to child development and safety.",
      color: "#E67E22",
      icon: (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path fill="white" d="M41.2,30.6v4.3c-0.1,4.7,4,8.7,8.7,8.7c4.7,0,8.8-3.9,8.7-8.6v-8.7c-2.3,0-4.4-0.9-6-2.4 C50.4,27.8,46.1,30.6,41.2,30.6z M47.7,59.3v36.4h4.4V59.3H47.7z M43.3,94.8V59L21.5,45.4c0,5.2,0,10.5,0,15.7 l1.9,0.9c2.6,1.3,4.6,4.2,4.6,7.2c0,2.7,0,5.4,0,8.1c0,2.2-1,4.2-3,5.3L43.3,94.8z M56.4,94.8V59l21.8-13.6v15.8L76.6,62 c-2.6,1.3-4.6,4.2-4.6,7.2c0,2.7,0,5.4,0,8.1c0,1.6,0.5,3.1,1.6,4.2c0.4,0.4,0.8,0.7,1.3,1L56.4,94.8z" />
        </svg>
      )
    }
  ];

  // Dynamically update itemsToShow based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3); // Shows 3 if space allows
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    if (currentIndex < cardData.length - itemsToShow) setCurrentIndex(currentIndex + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  return (
    <div style={styles.container}>
      <div style={styles.viewport}>
        <div style={{
          ...styles.track,
          // Calculate percentage translation based on how many items are visible
          transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` 
        }}>
          {cardData.map((card, index) => (
            <div key={index} style={{
                ...styles.card, 
                width: `${100 / itemsToShow}%` // Each card takes up 1/N of the view
            }}>
              <div style={styles.blobWrapper}>
                <div style={{...styles.blobBackground, backgroundColor: card.color}}>
                    <div style={styles.iconContainer}>
                      {card.icon}
                    </div>
                </div>
              </div>

              <h3 style={styles.title}>{card.title}</h3>
              <p style={styles.text}>{card.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.navContainer}>
        <button 
          onClick={prevSlide} 
          style={{...styles.navBtn, opacity: currentIndex === 0 ? 0.3 : 1}} 
          disabled={currentIndex === 0}
          aria-label="Previous Slide"
        >
          <ChevronLeft size={24} color="white" />
        </button>
        <button 
          onClick={nextSlide} 
          style={{...styles.navBtn, opacity: currentIndex >= cardData.length - itemsToShow ? 0.3 : 1}} 
          disabled={currentIndex >= cardData.length - itemsToShow}
          aria-label="Next Slide"
        >
          <ChevronRight size={24} color="white" />
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: 'clamp(40px, 8vw, 80px) 15px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '100%',
    overflow: 'hidden',
  },
  viewport: {
    width: '100%',
    maxWidth: '1140px', // Standard container max-width
    overflow: 'hidden',
    marginBottom: '40px',
  },
  track: {
    display: 'flex',
    transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
  },
  card: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '0 15px', // Adds gap between cards
    boxSizing: 'border-box',
  },
  blobWrapper: {
    width: '120px',
    height: '120px',
    marginBottom: '25px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  blobBackground: {
    width: '100%',
    height: '100%',
    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%', 
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'border-radius 0.4s ease',
  },
  iconContainer: {
    width: '55px',
    height: '55px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 'clamp(20px, 4vw, 24px)',
    fontWeight: '700',
    color: '#333',
    marginBottom: '15px',
  },
  text: {
    fontSize: '15px',
    color: '#777',
    lineHeight: '1.6',
    maxWidth: '300px', // Prevents text from stretching too wide on single card view
  },
  navContainer: {
    display: 'flex',
    gap: '20px',
  },
  navBtn: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: '#F39C12',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(243, 156, 18, 0.3)',
    transition: 'all 0.2s ease',
  }
};

export default CurriculumSlider;