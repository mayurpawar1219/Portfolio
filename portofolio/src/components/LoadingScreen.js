import React, { useState, useEffect } from "react";
import "./LoadingScreen.css";

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3800);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div id="loading-screen" className={`loading-screen ${!isVisible ? "fade-out" : ""}`}>
      <div className="loading-container">
        {/* Animated Rotating Icon */}
        <div className="logo-wrapper">
          <div className="rotating-ring"></div>
          <i className="fa-solid fa-code logo-main"></i>
        </div>

        {/* Title */}
        <h1 className="loading-title">
          {Array.from("PORTFOLIO").map((letter, index) => (
            <span key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              {letter}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="loading-subtitle">Mayur Ravindra Pawar</p>

        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="progress-text">{progress}%</span>
        </div>

        {/* Dots */}
        <div className="loading-dots">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>

        {/* Tech Icons */}
        <div className="tech-icons">
          <div className="tech-icon"><i className="fab fa-react"></i></div>
          <div className="tech-icon"><i className="fab fa-js"></i></div>
          <div className="tech-icon"><i className="fab fa-node"></i></div>
          <div className="tech-icon"><i className="fab fa-html5"></i></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
