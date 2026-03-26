import React from 'react';

const pricingData = [
  {
    title: "Kinder School",
    price: "750",
    features: [
      { text: "Travel Bus Fees", included: true },
      { text: "Tuition Fees All Subject", included: true },
      { text: "Food & Snacks", included: true },
      { text: "Dress & Books Notes", included: true },
      { text: "Other Activities", included: true },
    ],
  },
  {
    title: "Small School",
    price: "950",
    features: [
      { text: "Travel Bus Fees", included: true },
      { text: "Tuition Fees All Subject", included: true },
      { text: "Food & Snacks", included: true },
      { text: "Dress & Books Notes", included: true },
      { text: "Other Activities", included: false },
    ],
  },
  {
    title: "Middle School",
    price: "850",
    features: [
      { text: "Travel Bus Fees", included: true },
      { text: "Tuition Fees All Subject", included: true },
      { text: "Food & Snacks", included: true },
      { text: "Dress & Books Notes", included: true },
      { text: "Other Activities", included: true },
    ],
  },
  {
    title: "High School",
    price: "650",
    features: [
      { text: "Travel Bus Fees", included: true },
      { text: "Tuition Fees All Subject", included: false },
      { text: "Food & Snacks", included: true },
      { text: "Dress & Books Notes", included: true },
      { text: "Other Activities", included: false },
    ],
  },
];

const Feesection = () => {
  return (
    <>
      <style>{`
        .fee-section {
          padding: 60px 20px;
          background-color: #f9f9f9;
          font-family: 'Segoe UI', Roboto, sans-serif;
        }
        .fee-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .fee-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .fee-header h2 {
          font-size: 2.5rem;
          color: #2c3e50;
          margin-bottom: 10px;
        }
        .fee-grid {
          display: grid;
          gap: 25px;
          grid-template-columns: repeat(1, 1fr);
        }
        @media (min-width: 768px) {
          .fee-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .fee-grid { grid-template-columns: repeat(4, 1fr); }
        }
        .pricing-card {
          background: #fff;
          border-radius: 15px;
          padding: 40px 25px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .pricing-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.1);
        }
        .pricing-card h3 {
          margin-top: 0;
          font-size: 1.5rem;
          color: #333;
        }
        .price-tag {
          margin: 20px 0;
          font-size: 3rem;
          font-weight: 800;
          color: #3b82f6;
        }
        .price-tag span {
          font-size: 1rem;
          color: #888;
          font-weight: 400;
        }
        .feature-list {
          list-style: none;
          padding: 0;
          margin: 20px 0 30px;
          text-align: left;
          flex-grow: 1;
        }
        .feature-item {
          padding: 10px 0;
          display: flex;
          align-items: center;
          font-size: 0.95rem;
          color: #555;
        }
        .feature-item.excluded {
          color: #ccc;
          text-decoration: line-through;
        }
        .icon {
          margin-right: 10px;
          width: 18px;
          height: 18px;
        }
        .btn-register {
          display: inline-block;
          padding: 12px 25px;
          background-color: #3b82f6;
          color: #fff;
          text-decoration: none;
          border-radius: 50px;
          font-weight: 600;
          transition: background 0.3s;
        }
        .btn-register:hover {
          background-color: #2563eb;
        }
      `}</style>

      <section className="fee-section">
        <div className="fee-container">
          <div className="fee-header">
            <h2>School Fee Information</h2>
          </div>

          <div className="fee-grid">
            {pricingData.map((plan, index) => (
              <div key={index} className="pricing-card">
                <h3>{plan.title}</h3>
                <div className="price-tag">
                  Rs{plan.price}<span>/per year</span>
                </div>
                
                <ul className="feature-list">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className={`feature-item ${feature.included ? '' : 'excluded'}`}>
                      {feature.included ? (
                        <svg className="icon" fill="none" stroke="#10b981" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                      ) : (
                        <svg className="icon" fill="none" stroke="#ef4444" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      )}
                      {feature.text}
                    </li>
                  ))}
                </ul>

                <a href="#" className="btn-register">Register</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Feesection;