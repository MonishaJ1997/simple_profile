import React from "react";
import "./ProfileCard.css"; // external CSS

const ProfileCard = () => {
  // Inline styling
  const cardStyle = {
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    width: "280px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    margin: "20px auto",
  };

  const nameStyle = {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#333",
    marginTop: "10px",
  };

  const detailStyle = {
    fontSize: "16px",
    color: "#555",
    margin: "5px 0",
  };

  return (
    <div style={cardStyle}>
      {/* Profile Image */}
      <img
        src="/profile.jpg.png"  // ✅ must be inside public/
        alt="Profile"
        className="profile-img"
      />

      {/* Name, Age, Location */}
      <h2 style={nameStyle}>John Doe</h2>
      <p style={detailStyle}>Age: 25</p>
      <p className="location">Location: New York, USA</p>
    </div>
  );
};

export default ProfileCard;
