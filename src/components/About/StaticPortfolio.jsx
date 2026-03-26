import React, { useState } from 'react';

const StaticPortfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const portfolioItems = [
    { id: 1, title: "Colorful Abstract", category: "art", img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-1-403x340.jpg" },
    { id: 2, title: "Paper Boat Craft", category: "craft", img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-2-403x340.jpg" },
    { id: 3, title: "Oil Landscape", category: "painting", img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-3-403x340.jpg" },
    { id: 4, title: "Science Fair Project", category: "science", img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-4-403x340.jpg" },
    { id: 5, title: "Block Print Art", category: "print", img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-5-403x340.jpg" },
    { id: 6, title: "Clay Modeling", category: "craft", img: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/portfolio-6-403x340.jpg" },
  ];

  const filterButtons = [
    { name: 'All', slug: 'all' },
    { name: 'Art', slug: 'art' },
    { name: 'Craft', slug: 'craft' },
    { name: 'Painting', slug: 'painting' },
    { name: 'Print', slug: 'print' },
    { name: 'Science', slug: 'science' },
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div style={styles.portfolioSection}>
      <style>
        {`
          /* Mobile Horizontal Scroll for Filters */
          @media (max-width: 600px) {
            .filter-nav {
              justify-content: flex-start !important;
              overflow-x: auto;
              padding-bottom: 10px;
              -webkit-overflow-scrolling: touch;
              scrollbar-width: none; /* Firefox */
            }
            .filter-nav::-webkit-scrollbar {
              display: none; /* Chrome/Safari */
            }
            .filter-btn {
              flex-shrink: 0;
              padding: 8px 20px !important;
              font-size: 14px !important;
            }
          }

          .portfolio-card:hover {
            transform: translateY(-8px);
          }
          
          /* Animation for filtered items */
          .fade-in {
            animation: fadeIn 0.4s ease forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}
      </style>

      {/* Filter Navigation */}
      <div style={styles.filterNav} className="filter-nav">
        {filterButtons.map((btn) => (
          <button
            key={btn.slug}
            className="filter-btn"
            onClick={() => setActiveFilter(btn.slug)}
            style={{
              ...styles.filterBtn,
              ...(activeFilter === btn.slug ? styles.activeBtn : {}),
            }}
          >
            {btn.name}
          </button>
        ))}
      </div>

      {/* Grid of Items */}
      <div style={styles.grid}>
        {filteredItems.map((item) => (
          <div key={item.id} style={styles.card} className="portfolio-card fade-in">
            <img 
              src={item.img} 
              alt={item.title} 
              style={styles.image} 
              loading="lazy"
            />
            <div style={styles.cardOverlay}>
              <p style={styles.cardTag}>{item.category}</p>
              <h3 style={styles.cardTitle}>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  portfolioSection: {
    padding: 'clamp(40px, 8vw, 80px) 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  filterNav: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '50px',
    flexWrap: 'nowrap', // Changed to nowrap for the mobile scroll trick
  },
  filterBtn: {
    padding: '12px 28px',
    borderRadius: '50px',
    border: '2px solid #f0f0f0',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '700',
    color: '#444',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap',
  },
  activeBtn: {
    backgroundColor: '#F39C12',
    color: '#fff',
    borderColor: '#F39C12',
    boxShadow: '0 4px 12px rgba(243, 156, 18, 0.3)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '30px',
  },
  card: {
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
    backgroundColor: '#fff',
    transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  image: {
    width: '100%',
    height: '240px',
    objectFit: 'cover',
    display: 'block',
  },
  cardOverlay: {
    padding: '20px',
    textAlign: 'center',
    borderTop: '1px solid #f9f9f9',
  },
  cardTitle: {
    margin: '5px 0 0 0',
    fontSize: '20px',
    fontWeight: '700',
    color: '#222',
  },
  cardTag: {
    fontSize: '12px',
    color: '#F39C12',
    textTransform: 'uppercase',
    fontWeight: '800',
    letterSpacing: '1px',
    margin: 0,
  }
};

export default StaticPortfolio;