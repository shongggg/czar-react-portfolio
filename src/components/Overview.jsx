import React from "react";
import "./css/Overview.css";

const Overview = () => {
  return (
    <section id="overview" className="overview-section">
      <h2 className="overview-title">Overview</h2>

      <div className="overview-content">
        <div className="overview-info">
          <div className="info-row">
            <p className="label">Full Name:</p>
            <p className="value">Czar Alexis Muring</p>
          </div>
          <div className="info-row">
            <p className="label">Email:</p>
            <p className="value">neo.calm7@gmail.com</p>
          </div>
          <div className="info-row">
            <p className="label">Contact:</p>
            <p className="value">+63 932 454 2364</p>
          </div>
        </div>

        <div className="overview-intro">
          <p>
            Hey there! I’m an aspiring programmer and graphic designer who loves turning ideas into something you can actually see and use. Whether it’s coding up clean, functional designs or crafting visuals that pop with personality, I’m all about creating things that make people stop and say, “Whoa, that’s cool!”
          </p>
          <p>
            Right now, I’m sharpening my skills in both the art of design and the logic of programming — the perfect combo of creativity and problem-solving. Every project I take on is a new opportunity to learn, experiment, and push boundaries.
          </p>
          <p>
            If you’re into creative code, fresh designs, or just want to geek out about tech and visuals, you’re definitely in the right place. Welcome to my corner of the web!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Overview;
