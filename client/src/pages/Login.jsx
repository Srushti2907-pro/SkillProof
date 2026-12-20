
import { useState } from "react";

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
  localStorage.setItem("token", data.token);
  setMessage("Login successful! Welcome to SkillProof.");
  onLogin();
      } else {
        setMessage(data.message || "Login failed. Check your details.");
      }
    } catch (error) {
      setMessage("Cannot connect to server. Please try again.");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Welcome Back!</h1>
        <p>Login to continue your SkillProof journey.</p>

        <form onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="register-message">{message}</p>
      </div>
    </div>
  );
}

export default Login;
