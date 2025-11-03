import React from "react";
import "./home.css";


function UserHome() {
  return (
    <div className="user-home">
      <section className="hero">
        <h1>Welcome to Dressify 👗</h1>
        <p>Discover the latest trends in fashion and style.</p>
        <button className="shop-btn">Shop Now</button>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>New Arrivals</h3>
          <p>Check out our newest dress collections.</p>
        </div>
        <div className="feature-card">
          <h3>Best Offers</h3>
          <p>Save more with our limited-time discounts.</p>
        </div>
        <div className="feature-card">
          <h3>Trending</h3>
          <p>Explore what’s hot and popular right now.</p>
        </div>
      </section>
    </div>
  );
}


export default UserHome;
