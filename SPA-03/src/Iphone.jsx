import React from "react";

const Iphone = () => {
  const iphones = [
    {
      model: "iPhone 16 Pro Max",
      storage: "256GB",
      display: "6.9-inch OLED",
      camera: "48MP Triple Camera",
      feature: "A18 Pro Chip"
    },
    {
      model: "iPhone 16 Pro",
      storage: "128GB",
      display: "6.3-inch OLED",
      camera: "48MP Triple Camera",
      feature: "Titanium Design"
    },
    {
      model: "iPhone 15",
      storage: "128GB",
      display: "6.1-inch OLED",
      camera: "48MP Dual Camera",
      feature: "Dynamic Island"
    }
  ];

  return (
    <div>
      <h1 className="brand-title">📱 Apple iPhones</h1>

      <div className="laptop-container">
        {iphones.map((item, index) => (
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

export default Iphone;