import React from "react";

const Hp = () => {
  const hpLaptops = [
    {
      model: "HP Pavilion 15",
      processor: "Intel Core i5 13th Gen",
      ram: "8GB",
      storage: "512GB SSD",
      display: "15.6-inch FHD",
      feature: "Perfect for Students and Office Users"
    },
    {
      model: "HP Victus 15",
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "15.6-inch 144Hz",
      feature: "Gaming Laptop with RTX Graphics"
    },
    {
      model: "HP Spectre x360",
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "13.5-inch OLED Touchscreen",
      feature: "Premium Convertible Laptop"
    },
    {
      model: "HP EliteBook 840",
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14-inch FHD",
      feature: "Business Laptop with High Security"
    }
  ];

  return (
    <div>
      <h1 className="brand-title">💻 HP Laptops</h1>

      <div className="laptop-container">
        {hpLaptops.map((item, index) => (
          <div className="laptop-card" key={index}>
            <h2>{item.model}</h2>
            <p><strong>Processor:</strong> {item.processor}</p>
            <p><strong>RAM:</strong> {item.ram}</p>
            <p><strong>Storage:</strong> {item.storage}</p>
            <p><strong>Display:</strong> {item.display}</p>
            <div className="feature-box">{item.feature}</div>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hp;