import React from "react";
import "./App.css";

function Middle() {
  return (
    <div className="middle-container">
      <h1 className="he">iPhone 15 Pro</h1>
      <h3 className="p">Titanium. So strong. So light. So Pro.</h3>

      <div>
        <button className="button">Buy</button>
        <button className="button1">Learn more</button>
      </div>

      <video className="im" src="/Image.mp4" autoPlay loop muted />
    </div>
  );
}

export default Middle;
