import React from "react";
import "./Destination.css";

const data = [
  {
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    country: "Canada",
  },
  {
    img: "https://images.unsplash.com/photo-1526779259212-939e64788e3c",
    country: "Italy",
  },
  {
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    country: "Thailand",
  },
  {
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    country: "New Zealand",
  },
];

const TravelCards = () => {
  return (
    <div className="text">
    <h3>Top Most Popular Place To Visit</h3>
    <div className="travel-section"> 
    <div className="cards">
        {data.map((item, index) => (
          <div className={`card card-${index}`} key={index}>
            <img src={item.img} alt={item.country} />
            <div className="tag">📍 {item.country}</div>
          </div>
        ))}
      </div>
    </div></div>
  );
};

export default TravelCards;