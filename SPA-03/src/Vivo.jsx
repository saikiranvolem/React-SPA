import React from "react";

const Vivo = () => {
  const vivoPhones = [
    {
      model: "Vivo X200 Pro",
      storage: "256GB",
      display: "6.78-inch AMOLED",
      camera: "200MP ZEISS Camera",
      feature: "Professional Photography"
    },
    {
      model: "Vivo V40 Pro",
      storage: "256GB",
      display: "6.7-inch AMOLED",
      camera: "50MP Triple Camera",
      feature: "Slim Premium Design"
    },
    {
      model: "Vivo T4 5G",
      storage: "128GB",
      display: "6.67-inch AMOLED",
      camera: "50MP Camera",
      feature: "Budget Gaming Smartphone"
    }
  ];

  return (
    <div>
      <h1 className="brand-title">📱 Vivo Mobiles</h1>

      <div className="laptop-container">
        {vivoPhones.map((item, index) => (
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

export default Vivo;