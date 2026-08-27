import React from 'react';
import './AboutUs.css';

function AboutUs({ onClose }) {
  return (
    <div className="about-overlay" onClick={onClose}>
      <div className="about-us-container" onClick={(e) => e.stopPropagation()}>
        <button className="about-close" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <h2>About Paradise Nursery</h2>
        <p>
          Paradise Nursery was founded in 2015 in Islamabad with a simple idea:
          bring the calm of a well-tended garden into every home, one plant at
          a time. What started as a single greenhouse has grown into a
          curated online nursery serving plant lovers across the country.
        </p>
        <p>
          We hand-pick every houseplant for hardiness and beauty, and our
          small team of horticulturists inspects each order before it leaves
          the nursery. Whether you're a first-time plant parent or building
          out an indoor jungle, we're here to help your space breathe a
          little greener.
        </p>
        <p>
          <strong>Our mission:</strong> to make it effortless for anyone,
          anywhere, to bring healthy, thriving plants into their home —
          backed by honest care guides and a shopping experience as easy as
          picking up a watering can.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
