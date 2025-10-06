
import React from 'react';
import { NavLink } from 'react-router-dom';


const Login = () => {
  return (
    <>
      {/* Header Section */}
      <section className="about-header">
        <div className="about-header-container">
          <p className="breadcrumb-login">Home / Login</p>
          <h1 className="page-title">Login</h1>
        </div>
      </section>

      {/* Login Page */}
      <div className="login-page">
        <div className="login-container">
          {/* Left Panel */}
          <div className="left-panel">
            <h1 className="brand">Ethnics</h1>
            <p className="welcome-text">Welcome back to the culture!</p>
            <form className="login-form">
              <label>
                Email
                <input type="email" placeholder="you@example.com" required  className='w-100'/>
              </label>
              <label>
                Password
                <input type="password" placeholder="••••••••" required  className='w-100'/>
              </label>
             <NavLink to="/profile"> <button type="submit" className='w-100'>Login</button></NavLink>
              <p className="register-link">
                Don’t have an account? <NavLink to="/register">Register</NavLink>
              </p>
            </form>
          </div>

          {/* Right Panel */}
          <div className="right-panel">
            <img
              src="assets/images/ethinics53.jpg"
              alt="Ethnic design"
              className="ethnic-image"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
