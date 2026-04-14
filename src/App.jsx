import React from "react";
import Card from "./components/Card";
import "./App.css";

import amazon from "./assets/amazon-logo.png";
import google from "./assets/google-logo.png";
import dribble from "./assets/dribble-logo.png";
import figma from "./assets/figma-logo.png";
import airbnb from "./assets/airbnb-logo.png";
import apple from "./assets/apple-logo.png";
const jobs = [
  {
    logo: amazon,
    company: "Amazon",
    position: "Senior UI/UX Designer",
    type1: "Part-Time",
    type2: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India",
  },
  {
    logo: google,
    company: "Google",
    position: "Graphic Designer",
    type1: "Part-Time",
    type2: "Flexible Schedule",
    salary: "$150-220k",
    location: "Kochi, India",
  },
  {
    logo: dribble,
    company: "Dribble",
    position: "Senior Motion Designer",
    type1: "Contract",
    type2: "Remote",
    salary: "$85/hr",
    location: "Chennai, India",
  },
  {
    logo: figma,
    company: "Figma",
    position: "UX Designer",
    type1: "Full-Time",
    type2: "In Office",
    salary: "$200-250k",
    location: "Bangalore, India",
  },
  {
    logo: airbnb,
    company: "Airbnb",
    position: "Junior UI/UX Designer",
    type1: "Contract",
    type2: "Remote",
    salary: "$100/hr",
    location: "Delhi, India",
  },
  {
    logo: apple,
    company: "Apple",
    position: "Graphic Designer",
    type1: "Full-Time",
    type2: "Flexible Schedule",
    salary: "$85-120k",
    location: "Kerala, India",
  },
];

const App = () => {
  return (
    <div className="cards-container">
      {jobs?.map((job, index) => (
        <Card key={index} {...job} />
      ))}
    </div>
  );
};

export default App;