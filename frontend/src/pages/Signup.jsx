import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('TEACHER');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role })
      });

      // ✅ Parse as JSON (backend returns JSON object, not plain text)
      const data = await response.json();

      console.log("STATUS:", response.status);
      console.log("RESPONSE:", data);

      if (response.ok) {
        alert("Signup successful ✅ Email sent 📩");
        navigate('/login');
      } else {
        alert(data.message || "Signup failed ❌");
      }

    } catch (error) {
      console.error("ERROR:", error);
      alert("Error connecting to server ❌");
    }
  };

  return (
    <div className="container" style={{ marginTop: '5rem' }}>
      <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>

        <h2 className="page-title">Signup</h2>

        <form onSubmit={submit} className="form-grid">

          <div className="form-group">
            <label>Name</label>
            <input value={name} onChange={e => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="TEACHER">Teacher</option>
              <option value="STUDENT">Student</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">Signup</button>

        </form>
      </div>
    </div>
  );
};

export default Signup;
