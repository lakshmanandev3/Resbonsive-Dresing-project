
import React from "react";
import "./BrowseStyle.css";

const BrowseStyle = () => {
  return (
    <div className="browse-container">
      <h2 className="browse-heading">BROWSE BY DRESS STYLE</h2>
      <div className="browse-content">
        <div className="browse-card">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop"
            alt="Casual"
          />
          <p>Casual</p>
        </div>
        <div className="browse-card">
          <img
            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80&auto=format&fit=crop"
            alt="Formal"
          />
          <p>Formal</p>
        </div>
        <div className="browse-card">
          <img
            src="https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80&auto=format&fit=crop"
            alt="Party"
          />
          <p>Party</p>
        </div>
        <div className="browse-card">
          <img
            src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80&auto=format&fit=crop"
            alt="Gym"
          />
          <p>Gym</p>
        </div>
         <div className="browse-card">
          <img
            src="https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80&auto=format&fit=crop"
            alt="Party"
          />
          <p>Party</p>
        </div>
      </div>
    </div>
  );
};

export default BrowseStyle;
