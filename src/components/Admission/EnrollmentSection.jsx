import React from 'react';

const steps = [
  {
    id: "step-1",
    title: "Create User",
    description: "Cum sociis natoque penatibus et magnis dis parturient montes.",
    icon: <path d="M91.4,84.9h-44v5h44V84.9L91.4,84.9z M54.1,7.1c2-0.4,4-0.6,6-0.6c8.2,0,15.8,2.8,21.3,9c-2.3,2.7-5,4.7-8,6.2 c13.7,14.5-1.1,54.6-24.3,47.2C20.9,77.9,5,16.5,38,16.5c4.1,0,7.9,1.3,11,3.6v-5.9V8.7V0h5L54.1,7.1z M73.9,15.5 c-4-2.8-8.7-4-13.8-4c-2,0-4,0.3-6,0.8v5.3c1.9-0.6,3.9-1,6-1c3.3,0,6,0.6,8.4,1.7C70.4,17.6,72.2,16.7,73.9,15.5z M56.9,59.3c5.1-1.7,8.7-8.4,10.2-13.2c1.5-4.7,2.6-13.3-0.9-17.4L62.4,32c2.1,2.4,0.8,9.8-0.1,12.5c-1,3-3.8,8.9-7,9.9L56.9,59.3z" />,
    color: "#3b82f6"
  },
  {
    id: "step-2",
    title: "Select Course",
    description: "Cum sociis natoque penatibus et magnis dis parturient montes.",
    icon: <path d="M5.3,8.3h68.4v20.4l15.1-15.1h7.4L45,64.9l-2.5,6.2l6.2-2.5L100,17.3v7.4L73.7,51v41.5H5.3V76.7H0v-5.3h5.3 V60.9H0v-5.3h5.3V45.1H0v-5.3h5.3V29.3H0v-5.3h5.3V8.3L5.3,8.3z" />,
    color: "#10b981"
  },
  {
    id: "step-3",
    title: "Registration",
    description: "Cum sociis natoque penatibus et magnis dis parturient montes.",
    icon: <path d="M66.8,53.5l5.8,15.9h6v4.4h-4.4l4,10.9L74,86.2l3,8.2l-2.6,5.6l-4.5-12.3l-4.1,1.5l-5.6-15.4H39.8l-5.6,15.4 l-4.1-1.5L25.6,100L23,94.4l3-8.2l-4.1-1.5l4-10.9h-4.4v-4.4h6l5.8-15.9c-3.2-3.8-5.1-8.7-5.1-14.1z" />,
    color: "#f59e0b"
  },
  {
    id: "step-4",
    title: "Track Status",
    description: "Cum sociis natoque penatibus et magnis dis parturient montes.",
    icon: <path d="M19.8,100c-8.3,0-15-6.7-15-15c0-4.1,1.7-7.9,4.4-10.6 l26.1-26.1c1.8-1.8,2.6-4.1,2.6-6.4V24h-6v-6h4.5L32,0H68l-4.5,18H68v6h-6v18c0,2.3,0.9,4.6,2.6,6.4l26.1,26.1 c2.7,2.7,4.4,6.4,4.4,10.6c0,8.3-6.7,15-15,15L50,100L19.8,100z" />,
    color: "#8b5cf6"
  }
];

const EnrollmentSection = () => {
  return (
    <>
      <style>{`
        .enroll-section {
          padding: 50px 0; /* Reduced padding for mobile */
          background-color: #f8fafc;
          font-family: 'Segoe UI', Tahoma, sans-serif;
        }
        .enroll-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .enroll-header {
          text-align: center;
          margin-bottom: 40px;
        }
        .enroll-header h2 {
          font-size: 1.8rem; /* Smaller font for mobile */
          color: #1e293b;
          margin: 0;
          font-weight: 800;
        }
        .enroll-header-line {
          display: block;
          height: 4px;
          width: 50px;
          background-color: #3b82f6;
          margin: 10px auto 0;
          border-radius: 2px;
        }
        .enroll-grid {
          display: grid;
          gap: 20px;
          grid-template-columns: 1fr; /* Single column for small mobile */
        }

        /* Desktop and Tablet Breakpoints */
        @media (min-width: 640px) { 
          .enroll-grid { grid-template-columns: repeat(2, 1fr); }
          .enroll-header h2 { font-size: 2.2rem; }
          .enroll-section { padding: 80px 0; }
        }
        @media (min-width: 1024px) { 
          .enroll-grid { grid-template-columns: repeat(4, 1fr); gap: 30px; }
          .enroll-header h2 { font-size: 2.5rem; }
        }

        .enroll-card {
          background: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 30px 20px;
          border-radius: 16px;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
        }
        .enroll-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          border-color: #cbd5e1;
        }
        .enroll-icon-circle {
          width: 80px;
          height: 80px;
          border-radius: 20px; /* Slightly rounded squares look modern */
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          transition: transform 0.3s ease;
        }
        .enroll-svg {
          width: 40px;
          height: 40px;
          fill: #fff;
        }
        .enroll-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 10px 0;
        }
        .enroll-desc {
          font-size: 0.9rem;
          color: #64748b;
          line-height: 1.5;
          margin: 0;
          max-width: 250px; /* Prevents text from stretching too wide */
        }
        .enroll-step-label {
          margin-top: 20px;
          font-size: 0.75rem;
          font-weight: 800;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }
      `}</style>

      <section className="enroll-section">
        <div className="enroll-container">
          <div className="enroll-header">
            <h2>
              Enroll with Us
              <span className="enroll-header-line"></span>
            </h2>
          </div>

          <div className="enroll-grid">
            {steps.map((step, index) => (
              <div key={step.id} className="enroll-card">
                <div 
                  className="enroll-icon-circle" 
                  style={{ backgroundColor: step.color }}
                >
                  <svg 
                    viewBox="0 0 100 100" 
                    className="enroll-svg"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {step.icon}
                  </svg>
                </div>

                <h4 className="enroll-title">{step.title}</h4>
                <p className="enroll-desc">{step.description}</p>
                <span className="enroll-step-label">Step 0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default EnrollmentSection;