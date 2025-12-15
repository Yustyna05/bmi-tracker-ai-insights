import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Header from '../components/Header';

const Home = () => {
    return (
        <div className="home-wrapper">
            <Header />
            <div className="home-content">
                <h1>Welcome to BMI Tracker</h1>
                <p>
                    Discover how to monitor your Body Mass Index (BMI), track your weight,
                    and receive personalized diet recommendations tailored just for you.
                </p>
                <p>
                    Sign up for free and start your journey to a healthier lifestyle today.
                </p>
                <Link to="/register" className="home-btn">Get Started</Link>
            </div>
        </div>
    );
};

export default Home;
