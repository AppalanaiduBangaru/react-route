import React from "react";

const About = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading} className="fade-slide">
        About Us
      </h1>

      <p style={styles.text} className="fade-slide delay-1">
        We are passionate about building modern web applications using React.
        Our goal is to help beginners learn frontend development easily.
      </p>

      <p style={styles.text} className="fade-slide delay-2">
        This project demonstrates simple page structure and reusable components
        with clean UI and smooth user experience.
      </p>

      {/* Animations */}
      <style>
        {`
          .fade-slide {
            animation: fadeSlide 1s ease forwards;
            opacity: 0;
          }

          .delay-1 {
            animation-delay: 0.3s;
          }

          .delay-2 {
            animation-delay: 0.6s;
          }

          @keyframes fadeSlide {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    padding: "80px 40px",
    fontFamily:
      "'Poppins', 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "white",
    maxWidth: "900px",
    margin: "0 auto",
    lineHeight: 1.7,
  },
  heading: {
    fontSize: "42px",
    marginBottom: "30px",
    textShadow: "0 0 15px rgba(56,189,248,0.4)",
  },
  text: {
    fontSize: "18px",
    marginBottom: "20px",
    opacity: 0.9,
  },
};

export default About;
