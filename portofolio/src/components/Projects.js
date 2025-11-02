import React, { useRef, useEffect } from "react";

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active-reveal");
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      const containers = sectionRef.current.querySelectorAll(".projects-container");
      containers.forEach((container) => {
        container.classList.add("reveal");
        observer.observe(container);
      });
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      image: "/images/doctor.jpg",
      title: "Doctor Appointment Booking System",
      description:
        "A full-stack MERN web app for booking doctor appointments with secure authentication, admin dashboard, and real-time scheduling.",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/mayurpawar1219/doctor-appointment-booking",
      live: "https://doctor-appointment-booking-front.onrender.com",
    },
    {
      image: "/images/medipredict.jpg",
      title: "MediPredict",
      description:
        "Machine learning-based healthcare prediction app built using Flask and Python — integrating trained ML models with a modern UI.",
      skills: ["Python", "Flask", "Machine Learning"],
      github: "https://github.com/mayurpawar1219/MediPredict",
      live: "#",
    },
    {
      image: "/images/img.jpg",
      title: "Food Delivery Website",
      description:
        "A Zomato-style MERN stack web app for restaurant browsing, food ordering, and responsive user experience.",
      skills: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/mayurpawar1219/Food-Delivery-Website",
      live: "https://food-delivery-frontend-9x27.onrender.com",
    },
  ];

  return (
    <section className="about" id="project" ref={sectionRef}>
      <p>PROJECTS</p>

      <div className="title">
        <h1>Showcasing My</h1>
        <h1>Development Journey</h1>
      </div>

      <div className="hrrr">
        <hr />
      </div>

      <div className="about-container">
        <div className="info-about">
          <div className="about-info">
            <p>
              A portfolio of modern, data-driven web applications showcasing my skills in MERN stack development, API architecture, and machine learning integration. Each project represents my commitment to building intelligent, efficient, and future-ready digital solutions.
            </p>
          </div>

          <h2>Highlighted Projects</h2>

          <div className="card">
            {projects.map((project, index) => (
              <div className="c1" key={index}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p style={{ fontWeight: "500" }}>
                  <i className="fa-solid fa-code"></i> {project.skills.join(", ")}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: "center",
                    marginTop: "10px",
                  }}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    <i className="fab fa-github"></i> GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    <i className="fas fa-external-link-alt"></i> Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
