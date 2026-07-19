import React from "react";

const Lenovo = () => {
  const lenovoLaptops = [
    {
      model: "Lenovo IdeaPad Slim 5",
      processor: "Intel Core i5",
      ram: "16GB",
      storage: "512GB SSD",
      display: "15.6-inch FHD",
      feature: "Best for Everyday Productivity"
    },
    {
      model: "Lenovo Legion 5",
      processor: "AMD Ryzen 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "15.6-inch 165Hz",
      feature: "High Performance Gaming Laptop"
    },
    {
      model: "Lenovo ThinkPad X1 Carbon",
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "14-inch WUXGA",
      feature: "Premium Business Laptop"
    },
    {
      model: "Lenovo Yoga 7",
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14-inch Touchscreen",
      feature: "2-in-1 Convertible Laptop"
    }
  ];

  return (
    <div>
      <h1 className="brand-title">💻 Lenovo Laptops</h1>

      <div className="laptop-container">
        {lenovoLaptops.map((item, index) => (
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

export default Lenovo;