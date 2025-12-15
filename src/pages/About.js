import React from 'react';
import Header from '../components/Header';
import './About.css';

const About = () => {
    return (
        <div className="about-wrapper">
            <Header />
            <div className="about-content">
                <h1>About BMI Tracker</h1>
                <p>
                    Welcome to <strong>BMI Tracker</strong>! Our web application is designed to help you
                    effortlessly monitor your Body Mass Index (BMI) and track your weight journey over time.
                </p>

                <h2>Key Features</h2>
                <ul>
                    <li><strong>BMI Calculation:</strong> Instantly calculate your BMI based on your height and weight.</li>
                    <li><strong>Weight Tracking:</strong> Log and update your weight to build a clear history of progress.</li>
                    <li><strong>Interactive Charts:</strong> Visualize trends with dynamic charts to stay motivated.</li>
                    <li><strong>Secure Login:</strong> Register and login to keep your data private and synced across devices.</li>
                    <li><strong>Goal Setting:</strong> Set target weight goals and watch your achievements unfold.</li>
                </ul>

                <h2>How It Works</h2>
                <ol>
                    <li>Create an account by registering or log in if you already have one.</li>
                    <li>Enter your height (cm) and current weight (kg) to calculate your BMI.</li>
                    <li>Save each entry to keep a detailed record of your weight changes.</li>
                    <li>Visit your Profile to view charts, statistics, and personalized insights.</li>
                </ol>

                <h2>Why Choose BMI Tracker?</h2>
                <p>
                    Maintaining a healthy weight is vital for overall well-being. BMI Tracker empowers you to:
                </p>
                <ul>
                    <li>Understand your BMI category according to global health standards.</li>
                    <li>Stay accountable with consistent logging and milestone tracking.</li>
                    <li>Gain insights through clear visual data and progress metrics.</li>
                    <li>Make informed lifestyle decisions for sustained health improvements.</li>
                </ul>

                <p>
                    Ready to take control of your health? Get started today with BMI Tracker and join a
                    community committed to wellness and self-improvement!
                </p>
            </div>
        </div>
    );
};

export default About;
