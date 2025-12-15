import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="logo-container">
                <Link to="/" className="nav-box logo">BMI Tracker</Link>
            </div>
            <nav className="nav-container">
                {!token ? (
                    <>
                        <Link to="/login" className="nav-box">Login</Link>
                        <Link to="/register" className="nav-box">Register</Link>
                        <Link to="/about" className="nav-box">About</Link>
                    </>
                ) : (
                    <>
                        <Link to="/bmi" className="nav-box">BMI</Link>
                        <Link to="/ai-insights" className="nav-box">AI Insights</Link>
                        <Link to="/calories" className="nav-box">Calories</Link>
                        <Link to="/profile" className="nav-box">Profile</Link>
                        <button className="nav-box logout-btn" onClick={handleLogout}>Logout</button>
                    </>
                )}
            </nav>
        </header>
    );
};

export default Header;
