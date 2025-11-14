import React from "react";
import "./App.css";

function Navbar() {
  return (
    <header className="navbar">
      <ul>
        <span className="org">🍏</span>

        <li>Store</li>
        <li>Mac</li>
        <li>iPad</li>
        <li>iPhone</li>
        <li>Watch</li>
        <li>AirPods</li>
        <li>TV & Home</li>
        <li>Entertainment</li>
        <li>Accessories</li>
        <li>Support</li>

        <span className="search">🔍</span>
        <span className="bag">🛒</span>
      </ul>

<div className="top">
  <button>Overview</button>
    <button>Switch iphone</button>
      <button>Tech Space</button>


</div>
    </header>
   
  );
}

export default Navbar;
