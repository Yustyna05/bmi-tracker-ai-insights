import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import './Profile.css';

const Profile = () => {
    const user = JSON.parse(localStorage.getItem('user')) || {};
    const token = localStorage.getItem('token');
    const [history, setHistory] = useState([]);
    const [idealWeight, setIdealWeight] = useState(null);
    const [mealPlan, setMealPlan] = useState(null);

    // Завантаження BMI історії
    const fetchHistory = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/bmi/${user.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setHistory(res.data);
            if (res.data.length > 0) {
                const lastHeight = res.data[res.data.length - 1].height;
                const ideal = user.gender === 'male'
                    ? 50 + 0.9 * (lastHeight - 152)
                    : 45.5 + 0.9 * (lastHeight - 152);
                setIdealWeight(ideal.toFixed(1));
            }
        } catch (err) {
            console.error('Error loading profile:', err);
        }
    };

    // Завантаження Meal Plan
    const fetchMealPlan = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/mealplans/${user.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMealPlan(res.data);
        } catch (err) {
            console.error('Error loading meal plan:', err);
        }
    };

    useEffect(() => {
        fetchHistory();
        fetchMealPlan();
    }, []);

    return (
        <div className="profile-wrapper">
            <Header />
            <div className="profile-columns">
                {/* Блок з графіком */}
                <div className="chart-section">
                    <h2>Welcome, {user.email}</h2>
                    <p>Your BMI calculation history:</p>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={history} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" tickFormatter={(d) => new Date(d).toLocaleDateString()} />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="bmi" stroke="#2ecc71" strokeWidth={2} />
                            {idealWeight && (
                                <ReferenceLine y={parseFloat(idealWeight)} label="Ideal" stroke="#e74c3c" strokeDasharray="3 3" />
                            )}
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Блок з раціоном */}
                {mealPlan && (
                    <div className="mealplan-section">
                        <h3>Saved Meal Plan</h3>
                        <p><strong>Calories:</strong> {mealPlan.calories} kcal</p>
                        <p><strong>Recommendation:</strong> {mealPlan.recommendations}</p>

                        <h4>Meal Suggestions:</h4>
                        {mealPlan.recipes.map((r, idx) => (
                            <div key={idx} className="recipe-box">
                                <strong>{r.name}</strong>
                                <p><em>Ingredients:</em> {r.ingredients.join(', ')}</p>
                                <p><em>Instructions:</em> {r.steps}</p>
                                <img src={r.image} alt={r.name} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
