import React, { useRef, useEffect } from 'react';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active-reveal');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      const containers = sectionRef.current.querySelectorAll('.about-container');
      containers.forEach(container => {
        container.classList.add('reveal');
        observer.observe(container);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <p>ABOUT ME</p>

      <div className="title">
        <h1>Building Meaningful</h1>
        <h1>Digital Experiences</h1>
      </div>

      <div className="hrrr">
        <hr />
      </div>

      <div className="about-container">
        <div className="info-about">
          <div className="about-info">
            <p>
              Final-year Computer Engineering student with strong Java and MERN Stack expertise.
              Passionate about developing scalable web applications and solving real-world problems
              through efficient, clean, and maintainable code. Experienced in hackathons, internships,
              and software design focused on delivering exceptional user experiences.
            </p>
            <p>
              Beyond coding, I constantly explore new technologies and frameworks to stay ahead in
              the fast-evolving tech world. I value continuous learning, teamwork, and precision in
              execution to build software that makes a meaningful impact.
            </p>
          </div>

          <h2>What Drives Me</h2>

          <div className="card">
            <div className="c1">
              <h3><i className="fa-solid fa-code"></i> Languages</h3>
              <p>Java, JavaScript, MERN Stack, Python</p>
            </div>

            <div className="c1">
              <h3><i className="fa-solid fa-graduation-cap"></i> Education</h3>
              <p>B.E. Computer Engineering - NDMVP's KBTCOE</p>
            </div>

            <div className="c1">
              <h3><i className="fa-solid fa-folder-open"></i> Projects</h3>
              <p>
                Built and deployed impactful projects including a Doctor Appointment Booking System,
                MediPredict (ML-based), and a Food Delivery Website — showcasing skills in MERN Stack,
                REST APIs, and machine learning integration.
              </p>
            </div>
          </div>
        </div>

        {/* 👇 Developer Illustration */}
        <img src="/images/undraw_developer-activity_4zqd.png" alt="About" />
      </div>
    </section>
  );
};

export default About;
