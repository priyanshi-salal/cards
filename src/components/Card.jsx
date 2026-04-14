import React from "react";

const Card = ({ logo, company, position, type1, type2, salary, location }) => {
  return (
    <div className="card">
      <div className="card-header">
        <img src={logo} alt={company} className="logo" />
        <button className="save-btn">Save</button>
      </div>

      <h2>{company}</h2>
      <h3>{position}</h3>

      <div className="tags">
        <span>{type1}</span>
        <span>{type2}</span>
      </div>

      <p className="salary">{salary}</p>
      <p className="location">{location}</p>

      <button className="apply-btn">Apply Now</button>
    </div>
  );
};

export default Card;