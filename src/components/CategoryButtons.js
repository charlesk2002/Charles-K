import React from "react";

const categories = [
 
  { name: "Trending", img: "trend.jpeg" },
  { name: "Laptops", img: "laptops.jpeg" },
  { name: "Phones", img: "1.jpg" },
  { name: "Electronics", img: "electronics.jpeg" },
  { name: "Lighting", img: "lightings.jpeg" },
  { name: "Tablets", img: "tablets.jpeg" },
  { name: "Others", img: "otherss.jpeg" },
  { name: "Services", img: "services.jpeg" },
];

function CategoryButtons({ selectedCategory, setSelectedCategory }) {
  return (
    <div style={{ textAlign: "center", padding: "20px", background: "antiquewhite" }}>
      {categories.map((cat) => (
        <button
          key={cat.name}
          onClick={() => setSelectedCategory(cat.name)}
          style={{
            margin: "5px",
            padding: "10px",
            cursor: "pointer",
            background: selectedCategory === cat.name ? "#007B7F" : "cadetblue",
            color: "white",
            border: "none",
            borderRadius: "12px",
            width: "90px",
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px) scale(1.05)";
            e.currentTarget.style.boxShadow = "0 8px 12px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
          }}
        >
          <img
            src={require(`../assets/${cat.img}`)}
            alt={cat.name}
            style={{ width: "50px", height: "50px", marginBottom: "5px", borderRadius: "8px" }}
          />
          <span style={{ fontSize: "14px", fontWeight: "500" }}>{cat.name}</span>
        </button>
      ))}
    </div>
  );
}

export default CategoryButtons;
