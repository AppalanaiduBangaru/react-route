import React from "react";

const Contact = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading} className="fade-slide">
        Contact Us
      </h1>

      <form style={styles.form} className="fade-slide delay-1">
        <input
          type="text"
          placeholder="Your Name"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={styles.input}
        />

        <textarea
          placeholder="Your Message"
          style={styles.textarea}
        />

        <button style={styles.button}>Send Message</button>
      </form>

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

          input:focus,
          textarea:focus {
            outline: none;
            border-color: #38bdf8;
            box-shadow: 0 0 10px rgba(56,189,248,0.6);
          }

          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(37,99,235,0.4);
          }

          button {
            transition: all 0.3s ease;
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
    maxWidth: "600px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "42px",
    marginBottom: "30px",
    textShadow: "0 0 15px rgba(56,189,248,0.4)",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #334155",
    backgroundColor: "rgba(15,23,42,0.8)",
    color: "white",
  },
  textarea: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #334155",
    backgroundColor: "rgba(15,23,42,0.8)",
    color: "white",
    height: "120px",
  },
  button: {
    padding: "14px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Contact;
