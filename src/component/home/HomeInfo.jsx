import React from "react";
import "./HomeInfo.css";
import { Link } from "react-router-dom";

function HomeInfo() {
  return (
    <article className="home-info">
      <div className="info-txt">
        <h2>
        Elevate Your Style with Our Exclusive Fashion Collection.
        </h2>
        <p>
        Experience elegance and sophistication like never before. 
        Our collection is designed for those who appreciate timeless fashion and quality craftsmanship.
        </p>
      </div>
      <button className="explore-clothing_btn">
        <Link to="explore/all">Discover Our Products</Link>
      </button>
    </article>
  );
}

export default HomeInfo;
