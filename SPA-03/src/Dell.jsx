import React from "react";

const Dell = () => {
  const dellLaptops = [
    {
      model: "Dell XPS 13",
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.4-inch FHD+",
      feature: "Premium Ultrabook with InfinityEdge Display"
    },
    {
      model: "Dell Inspiron 15",
      processor: "Intel Core i5 13th Gen",
      ram: "8GB",
      storage: "512GB SSD",
      display: "15.6-inch Full HD",
      feature: "Best for Students and Office Work"
    },
    {
      model: "Dell G15 Gaming",
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "15.6-inch 120Hz",
      feature: "NVIDIA RTX Graphics for Gaming"
    },
    {
      model: "Dell Latitude 7440",
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14-inch Full HD",
      feature: "Business Laptop with Enterprise Security"
    }
  ];

  return (
    <div>
      <h1 className="brand-title">💻 Dell Laptops</h1>

      <div className="laptop-container">
        {dellLaptops.map((laptop, index) => (
          <div className="laptop-card" key={index}>
            <h2>{laptop.model}</h2>

            <p><strong>Processor:</strong> {laptop.processor}</p>
            <p><strong>RAM:</strong> {laptop.ram}</p>
            <p><strong>Storage:</strong> {laptop.storage}</p>
            <p><strong>Display:</strong> {laptop.display}</p>

            <div className="feature-box">
              {laptop.feature}
            </div>

            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dell;