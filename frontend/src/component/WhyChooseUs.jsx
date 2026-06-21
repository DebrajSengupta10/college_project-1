import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <div className="why-container">

        {/* LEFT IMAGE */}
        <div className="image-box">
          <div className="border-box"></div>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="travel"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="content">
          <p className="small-title">WHY CHOOSE US</p>

          <h1>
            Why people love <br /> traveling with tripzen
          </h1>

          <p className="desc">
            People love traveling with Lumio because we make every journey feel
            personal, easy, and stress-free. From helping you choose
          </p>

          <div className="points">
            <div className="point">✔ With Lumio, you're not just booking a trip</div>
            <div className="point">✔ With Lumio, travel feels different.</div>
            <div className="point">✔ With Lumio, every journey matters.</div>
          </div>

          <button className="btn">Find your destination</button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;