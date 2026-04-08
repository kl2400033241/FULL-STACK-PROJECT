import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      console.log("FULL RESPONSE:", data);

      const role = data.role;

      if (!role) {
        setError("Role not found ❌");
        return;
      }

      if (!data.token) {
        setError("Login failed: No token received ❌");
        return;
      }

      // ✅ Store token
      localStorage.setItem("token", data.token);

      // ✅ Store role
      localStorage.setItem("role", role);

      // ✅ Store full user info including name and studentId from DB
      localStorage.setItem("currentUser", JSON.stringify({
        id: data.id,
        name: data.name,           // ✅ name from DB
        email: data.email || email,
        role: role,
        studentId: data.studentId  // ✅ real student table ID (for STUDENT role)
      }));

      if (role === "TEACHER") {
        navigate('/teacher');
      } else if (role === "STUDENT") {
        navigate('/student');
      }

    } catch (error) {
      console.error(error);
      setError("Server error ❌");
    }
  };

  return (
    <div className="container" style={{ marginTop: '5rem' }}>
      <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>

        <h2 className="page-title">Login</h2>

        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

        <form onSubmit={submit} className="form-grid">

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <div></div>

          <button type="submit" className="btn-primary">Login</button>

        </form>
      </div>
    </div>
  );
};

export default Login;
