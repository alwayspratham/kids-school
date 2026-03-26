import React, { useState } from 'react';
import { PlusCircle, MinusCircle } from 'lucide-react';

const FaqAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqData = [
    {
      question: "How and when do I register for courses?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
    {
      question: "What are the safety standards?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
    {
      question: "What are my offer of admission?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
    {
      question: "How can I become a teacher in PA?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
    {
      question: "When will I receive my diploma?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section style={styles.faqSection}>
      <style>
        {`
          @media (max-width: 992px) {
            .faq-container {
              flex-direction: column !important;
              gap: 40px !important;
            }
            .faq-image-col {
              min-width: 100% !important;
              order: 2; /* Moves image below the FAQ on mobile if preferred, or remove to keep on top */
            }
            .faq-content-col {
              min-width: 100% !important;
              order: 1;
            }
          }
          @media (max-width: 480px) {
            .faq-title {
              font-size: 28px !important;
              text-align: center;
            }
            .faq-question {
              font-size: 16px !important;
            }
          }
        `}
      </style>

      <div style={styles.container} className="faq-container">
        
        {/* Right Column (Content) - Moved to top of DOM or handled via order */}
        <div style={styles.contentCol} className="faq-content-col">
          <h2 style={styles.title} className="faq-title">Frequently Asked Questions?</h2>
          
          <div style={styles.accordionContainer}>
            {faqData.map((item, index) => (
              <div key={index} style={styles.accordionItem}>
                <button 
                  onClick={() => toggleAccordion(index)} 
                  style={styles.header}
                  aria-expanded={activeIndex === index}
                >
                  <span style={{
                    ...styles.questionText, 
                    color: activeIndex === index ? '#F39C12' : '#333'
                  }} className="faq-question">
                    {item.question}
                  </span>
                  
                  <span style={styles.icon}>
                    {activeIndex === index ? (
                      <MinusCircle size={22} color="#F39C12" />
                    ) : (
                      <PlusCircle size={22} color="#F39C12" />
                    )}
                  </span>
                </button>

                <div style={{
                  ...styles.contentBody,
                  maxHeight: activeIndex === index ? '300px' : '0',
                  opacity: activeIndex === index ? 1 : 0,
                  paddingBottom: activeIndex === index ? '20px' : '0'
                }}>
                  <p style={styles.answerText}>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Left Column (Image) */}
        <div style={styles.imageCol} className="faq-image-col">
          <img 
            src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/half-img2.jpg" 
            alt="School Kids" 
            style={styles.image}
          />
        </div>

      </div>
    </section>
  );
};

const styles = {
  faqSection: {
    padding: 'clamp(40px, 10vw, 100px) 20px',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1200px',
    width: '100%',
    display: 'flex',
    gap: '80px',
    alignItems: 'flex-start', // Better alignment for growing accordions
    flexWrap: 'wrap',
  },
  imageCol: {
    flex: '1',
    minWidth: '400px',
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '30px',
    boxShadow: '0 20px 45px rgba(0,0,0,0.06)',
    objectFit: 'cover',
  },
  contentCol: {
    flex: '1.2',
    minWidth: '320px',
  },
  title: {
    fontSize: 'clamp(28px, 5vw, 42px)',
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: '40px',
    letterSpacing: '-0.5px',
  },
  accordionContainer: {
    borderTop: '2px solid #f9f9f9',
  },
  accordionItem: {
    borderBottom: '2px solid #f9f9f9',
  },
  header: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '25px 0',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    outline: 'none',
    gap: '15px',
  },
  questionText: {
    fontSize: '18px',
    fontWeight: '700',
    textAlign: 'left',
    transition: 'color 0.3s ease',
    lineHeight: '1.4',
  },
  contentBody: {
    overflow: 'hidden',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  answerText: {
    fontSize: '16px',
    color: '#666',
    lineHeight: '1.8',
    margin: 0,
  },
  icon: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export default FaqAccordion;