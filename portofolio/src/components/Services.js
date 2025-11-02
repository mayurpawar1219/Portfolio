import React, { useRef, useEffect } from "react";

const Services = () => {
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
      const containers = sectionRef.current.querySelectorAll(".services-container");
      containers.forEach((container) => {
        container.classList.add("reveal");
        observer.observe(container);
      });
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      image: "/images/web.svg",
      title: "Full-Stack Web Development",
      description:
        "Designing and building complete web applications using the MERN stack — React for dynamic frontends, Node.js and Express for robust APIs, and MongoDB for efficient data management. Focused on scalability, clean code, and intuitive user interfaces.",
    },
    {
      image: "/images/app.svg",
      title: "API & Backend Development",
      description:
        "Developing secure and scalable RESTful APIs with Express and Node.js. Handling authentication, authorization, and database integration to ensure seamless communication between frontend and backend services.",
    },
    {
      image: "/images/ml.svg",
      title: "Machine Learning Integration",
      description:
        "Integrating trained ML models into web applications using Flask and Python — enabling data-driven insights and smart features like health prediction and personalized recommendations.",
    },
    {
      image: "/images/uiux.svg",
      title: "UI/UX & Responsive Design",
      description:
        "Crafting user-centric designs that look great across all devices. Combining modern UI frameworks, accessibility principles, and animation techniques to deliver engaging and responsive user experiences.",
    },
  ];

  return (
    <section className="about" id="services" ref={sectionRef}>
      <p>SERVICES</p>

      <div className="title">
        <h1>What I Offer</h1>
        <h1>Building Smarter, Scalable Solutions</h1>
      </div>

      <div className="hrrr">
        <hr />
      </div>

      <div className="about-container">
        <div className="info-about">
          <div className="about-info">
            <p>
              I specialize in developing robust, efficient, and visually appealing web applications 
              that combine functionality with design excellence. My services span from frontend 
              development to backend engineering and even include machine learning integrations 
              — enabling seamless digital experiences for users and clients alike.
            </p>
          </div>

          <h2>Core Areas of Expertise</h2>

          <div className="card">
            {services.map((service, index) => (
              <div className="c1" key={index}>
                <h3>
                  <i className="fa-solid fa-code"></i> {service.title}
                </h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
