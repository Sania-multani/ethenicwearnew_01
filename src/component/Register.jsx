
import React from 'react';
import { NavLink } from 'react-router-dom';


const Login = () => {
  return (
    <>
      {/* Header Section */}
      <section className="about-header">
        <div className="about-header-container">
          <p className="breadcrumb">Home / Login</p>
          <h1 className="page-title">Register</h1>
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
                Name
                <input type="text" placeholder="Enter your name" required  className='w-100'/>
              </label>
              <label>
                Email
                <input type="email" placeholder="you@example.com" required  className='w-100'/>
              </label>
              <label>
                Password
                <input type="password" placeholder="••••••••" required  className='w-100'/>
              </label>
               <label>
              Confirm  Password
                <input type="password" placeholder="••••••••" required  className='w-100'/>
              </label>
              <button type="submit">Sign Up</button>
              <p className="register-link">
                Don’t have an account? <NavLink to="/login">Login</NavLink>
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
