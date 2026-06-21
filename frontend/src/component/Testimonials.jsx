import React from "react";
import "./Testimonials.css";

const reviews = [
  {
    type: "text",
    name: "Daniel Carter",
    text: "An unforgettable travel experience! Livriva planned every detail perfectly—from flights to hotels. The trip was smooth, stress-free, and truly memorable.",
  },
  {
    type: "text",
    name: "Emily Johnson",
    text: "Thoughtful planning and excellent service. They took the time to understand our preferences and created a tailored itinerary.",
  },
  {
    type: "video",
    name: "Michael Thompson",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    type: "video",
    name: "Olivia Brown",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    type: "text",
    name: "Sophia Martinez",
    text: "Best travel planning we’ve ever had. Everything was thoughtfully designed and executed perfectly.",
  },
  {
    type: "video",
    name: "William Harris",
    img: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    type: "text",
    name: "Olivia Brown",
    text: "Attention to detail makes the difference. Every part of the journey was handled flawlessly.",
  },
];

const Testimonials = () => {
  return (
    <div className="testimonial-section">
      <p className="subtitle">CUSTOMER STORIES</p>
      <h1 className="title">
        Over 21,000 <span>5 star reviews</span>
      </h1>

      <div className="grid">
        {reviews.map((item, index) =>
          item.type === "text" ? (
            <div className="card1 text-card1" key={index}>
              <div className="stars">★★★★★</div>
              <p className="review">“{item.text}”</p>
              <div className="divider"></div>
              <p className="name">{item.name} <span>New York, NY</span></p>
            </div>
          ) : (
            <div className="card1 video-card1" key={index}>
              <img src={item.img} alt={item.name} />
              <div className="play">▶</div>
              <div className="overlay">
                <p className="name">{item.name}</p>
                <span>New York, NY</span>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Testimonials;