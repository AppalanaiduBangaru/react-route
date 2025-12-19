import React from "react";

const Register = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading} className="fade-slide">
        Create Account
      </h1>

      <form style={styles.form} className="fade-slide delay-1">
        <input
          type="text"
          placeholder="Username"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          style={styles.input}
        />

        <button style={styles.button}>Register</button>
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

          input:focus {
            outline: none;
            border-color: #22c55e;
            box-shadow: 0 0 12px rgba(34,197,94,0.6);
          }

          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 24px rgba(34,197,94,0.5);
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
    textAlign: "center",
    textShadow: "0 0 15px rgba(34,197,94,0.4)",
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
    backgroundColor: "rgba(15,23,42,0.85)",
    color: "white",
  },
  button: {
    padding: "14px",
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Register;
