import React from "react";
import "./css/Hero.css";
import pic from "../assets/muring.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faGithub } from "@fortawesome/free-brands-svg-icons";

const Hero = () => {
    const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section id="home" className="hero-section">
      <img src={pic} alt="Profile" className="hero-img"/>
      <h1 className="hero-name">Czar Alexis Muring</h1>
      <h3 className="hero-title">ASPIRING PROGRAMMER | GRAPHIC DESIGNER</h3>
      <div className="social-icons">
        <a href="#"><FontAwesomeIcon icon={faFacebook} /></a>
        <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
        <a href="#"><FontAwesomeIcon icon={faGithub} /></a>
      </div>
      <button className="message-btn" onClick={scrollToContact}>
        Message Me
      </button>
    </section>
  );
};

export default Hero;
