import React, { useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import './Dashboard.css';

const BMICalculator = () => {
    const [formData, setFormData] = useState({
        weight: '',
        height: '',
        age: '',
        gender: 'male',
    });

    const [bmi, setBmi] = useState(null);
    const [status, setStatus] = useState('');
    const [recommendation, setRecommendation] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const calculateBMI = async (e) => {
        e.preventDefault();

        const heightInMeters = parseFloat(formData.height) / 100;
        const weight = parseFloat(formData.weight);
        const age = parseInt(formData.age);
        const gender = formData.gender;

        if (heightInMeters > 0 && weight > 0 && age > 0) {
            const calculatedBmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
            setBmi(calculatedBmi);

            let status = '';
            let recommendation = '';

            const bmiVal = parseFloat(calculatedBmi);
            if (bmiVal < 18.5) {
                status = 'Underweight';
                recommendation = 'Try to gain some healthy weight by eating more nutritious food.';
            } else if (bmiVal >= 18.5 && bmiVal < 24.9) {
                status = 'Normal';
                recommendation = 'Great job! Maintain your current lifestyle.';
            } else if (bmiVal >= 25 && bmiVal < 29.9) {
                status = 'Overweight';
                recommendation = 'Consider regular exercise and a balanced diet.';
            } else {
                status = 'Obese';
                recommendation = 'Consult with a nutritionist or doctor for a health plan.';
            }

            setStatus(status);
            setRecommendation(recommendation);

            const user = JSON.parse(localStorage.getItem('user'));
            const token = localStorage.getItem('token');

            if (!user || !user.id || !token) {
                console.error('User not authenticated');
                return;
            }

            try {
                await axios.post('http://localhost:5000/api/bmi', {
                    userId: user.id,
                    weight,
                    height: parseFloat(formData.height),
                    age,
                    gender,
                    bmi: bmiVal,
                    status,
                    recommendation
                }, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                console.log('BMI saved!');
            } catch (err) {
                console.error('Error saving BMI:', err);
            }
        } else {
            setBmi(null);
            setStatus('');
            setRecommendation('');
        }
    };

    return (
        <div className="dashboard-wrapper">
            <Header />
            <div className="dashboard-content">
                <h2>BMI Calculator</h2>
                <form onSubmit={calculateBMI} className="bmi-form">
                    <input
                        type="number"
                        name="weight"
                        placeholder="Weight (kg)"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="number"
                        name="height"
                        placeholder="Height (cm)"
                        value={formData.height}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />
                    <select name="gender" value={formData.gender} onChange={handleChange}>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    <button type="submit">Calculate BMI</button>
                </form>

                {bmi && (
                    <div className="bmi-result">
                        <h3>Your BMI is: {bmi}</h3>
                        <p><strong>Status:</strong> {status}</p>
                        <p><strong>Recommendation:</strong> {recommendation}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BMICalculator;
