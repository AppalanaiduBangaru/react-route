import React from "react";

const Home = () => {
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>Welcome to My Website</h1>
        <p style={styles.subtitle}>Learn • Build • Grow</p>
      </header>

      {/* Main Section */}
      <main style={styles.main}>
        <div style={styles.card} className="card-3d">
          <h2>🚀 Fast Development</h2>
          <p>
            Build modern web applications using React and Vite with lightning-fast
            performance.
          </p>
        </div>

        <div style={styles.card} className="card-3d">
          <h2>🎨 Clean UI</h2>
          <p>
            Create beautiful and responsive designs using reusable components.
          </p>
        </div>

        <div style={styles.card} className="card-3d">
          <h2>📚 Easy Learning</h2>
          <p>
            Perfect for beginners who want to learn frontend development.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 My Website. All rights reserved.</p>
      </footer>

      {/* 3D Animation Styles */}
      <style>
        {`
          .card-3d {
            transform-style: preserve-3d;
            transition: transform 0.4s ease, box-shadow 0.4s ease;
            cursor: pointer;
          }

          .card-3d:hover {
            transform: rotateY(12deg) rotateX(8deg) scale(1.05);
            box-shadow: 0 30px 60px rgba(0,0,0,0.25);
          }

          .card-3d h2 {
            transform: translateZ(30px);
          }

          .card-3d p {
            transform: translateZ(20px);
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    perspective: "1200px",
  },
  header: {
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    padding: "60px 40px",
    textAlign: "center",
    animation: "fadeDown 1s ease",
  },
  title: {
    fontSize: "42px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    opacity: 0.85,
  },
  main: {
    flex: 1,
    display: "flex",
    gap: "30px",
    padding: "60px 40px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#f8fafc",
    padding: "30px",
    borderRadius: "14px",
    width: "260px",
    textAlign: "center",
    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
  },
  footer: {
    backgroundColor: "#e2e8f0",
    textAlign: "center",
    padding: "15px",
  },
};

export default Home;
