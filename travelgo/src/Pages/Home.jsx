import React from "react";
import Navbar from "../Component/Navbar";
import "../style/Home.css";
import bg from "../assets/home.jpg";

const Home = () => {
  return (
    <>
     
<div className="pad">
      <div className="home-hero" style={{ backgroundImage: `url(${bg})` }}>
        <div className="overlay">
          <h1 className="title">Welcome</h1>
          <div className="line"></div>
          <p className="subtitle">
            Travel is not just about destinations, it’s about feelings.
            Tell your story and let your users know a little more about you.
          </p>

          <div className="card-container">
            <div className="card">
              <h2>Activities</h2>
              <p>
                I'm a paragraph. Click here to add your own text and edit me.
                Let your users know a little more about you.
              </p>
              <span className="card-line"></span>
              <a href="#">Read More</a>
            </div>

            <div className="card">
              <h2>Rooms</h2>
              <p>
                I'm a paragraph. Click here to add your own text and edit me.
                Let your users know a little more about you.
              </p>
              <span className="card-line"></span>
              <a href="#">Read More</a>
            </div>

            <div className="card">
              <h2>Location</h2>
              <p>
                I'm a paragraph. Click here to add your own text and edit me.
                Let your users know a little more about you.
              </p>
              <span className="card-line"></span>
              <a href="#">Read More</a>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Home;
