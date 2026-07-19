import React from "react";

const Samsung = () => {
  const samsungPhones = [
    {
      model: "Samsung Galaxy S25 Ultra",
      storage: "256GB",
      display: "6.9-inch AMOLED",
      camera: "200MP Camera",
      feature: "Built-in S Pen"
    },
    {
      model: "Samsung Galaxy S25+",
      storage: "256GB",
      display: "6.7-inch AMOLED",
      camera: "50MP Triple Camera",
      feature: "AI Features"
    },
    {
      model: "Samsung Galaxy A56",
      storage: "128GB",
      display: "6.6-inch AMOLED",
      camera: "50MP Camera",
      feature: "Best Mid-Range Phone"
    }
  ];

  return (
    <div>
      <h1 className="brand-title">📱 Samsung Mobiles</h1>

      <div className="laptop-container">
        {samsungPhones.map((item, index) => (
          <div className="laptop-card" key={index}>
            <h2>{item.model}</h2>
            <p><strong>Storage:</strong> {item.storage}</p>
            <p><strong>Display:</strong> {item.display}</p>
            <p><strong>Camera:</strong> {item.camera}</p>
            <div className="feature-box">{item.feature}</div>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Samsung;