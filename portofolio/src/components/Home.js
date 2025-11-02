import React, { useEffect, useState } from 'react';

const words = [
  "MERN Stack Developer",
  "Java Programmer",
];

const Home = () => {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setDisplayText(words[wordIndex]);

    const interval = setInterval(() => {
      setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [wordIndex]);

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/Mayur_Pawar.pdf";
    link.download = "Mayur_Pawar.pdf";
    link.click();
  };

  const handleLocationClick = () => {
    const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Nashik,+Maharashtra,+India";
    window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
  };

  const handleHireMe = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="home" id="home">
      <p className="home-p">
        <span className="home-s">. </span>Open to work
      </p>

      <div className="home-container reveal active-reveal">
        <div className="home-section">
          <div className="info-home">
            <h1>Hi, I'm Mayur</h1>
            <h3>{displayText}<span className="cursor">|</span></h3>

            <div className="info-p">
              <p>Final-year Computer Engineering student with strong Java skills and MERN stack</p>
              <p>expertise. Passionate about developing scalable web applications and</p>
              <p>problem-solving through clean code and teamwork. Experienced in hackathons,</p>
              <p>internships, and software design that enhances user experience and efficiency.</p>
            </div>

            <div className="info-p2">
              <p onClick={handleLocationClick}>
                <i className="fa-solid fa-location-dot"></i> Based in Nashik, India
              </p>
              <p>
                <i className="fa-solid fa-briefcase"></i> Available Now
              </p>
            </div>

            <div className="btnn">
              <button className="btn-home1" onClick={handleHireMe}>
                <i className="fa-solid fa-arrow-right"></i> Hire Me
              </button>

              <button className="btn-home2" onClick={handleDownloadCV}>
                <i className="fa-solid fa-download"></i> Download CV
              </button>
            </div>

            <div className="hhr">
              <hr />
            </div>

            <div className="follow">
              <p className="followw">Follow me:</p>
              <ul>
                <li>
                  <a
                    href="https://github.com/mayurpawar1219"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fa-brands fa-github"></i>
                  </a>
                </li>
                <li>
                  <button type="button" className="discord-btn">
                    <i className="fa-brands fa-discord"></i>
                  </button>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/mayur-pawar-0047a2322"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/_mayurr___03?igsh=c3c4Mjd1N3EwZjM3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 👇 Smaller & centered image */}
        <img src="images\undraw_building-a-website_1wrp.png" alt="Mayur" className="home-image" />
      </div>
    </section>
  );
};

export default Home;
