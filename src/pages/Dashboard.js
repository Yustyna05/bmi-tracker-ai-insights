import React from 'react';
import Header from '../components/Header';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard-wrapper">
            <Header />
            <div className="dashboard-content">
                <h2>Welcome to your health dashboard</h2>
                <p>Check your BMI, track your history and calculate your calorie needs using the tools above.</p>

                {/* Тут можна додати графік BMI або інші візуалізації */}
                <div className="dashboard-chart">
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
