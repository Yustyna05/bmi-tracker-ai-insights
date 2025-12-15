import React, { useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import './CalorieCalculator.css';

const Calories = () => {
    const [form, setForm] = useState({
        age: '',
        weight: '',
        height: '',
        gender: 'male',
        activity: 'moderate',
        goal: 'maintain'
    });

    const [result, setResult] = useState(null);

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const calculateCalories = async (e) => {
        e.preventDefault();
        const { age, weight, height, gender, activity, goal } = form;
        let bmr;

        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        const activityFactors = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
            very_active: 1.9
        };

        let calories = bmr * activityFactors[activity];
        let adjustedCalories = calories;

        if (goal === 'lose') adjustedCalories -= 500;
        else if (goal === 'gain') adjustedCalories += 500;

        const recommendations = generateRecommendations(goal);
        const recipes = generateRecipes(recommendations.products);

        setResult({
            calories: Math.round(adjustedCalories),
            message: recommendations.message,
            foods: recommendations.products,
            recipes: recipes
        });
    };

    const generateRecommendations = (goal) => {
        if (goal === 'lose') {
            return {
                message: 'To lose weight, eat more protein, vegetables, and complex carbohydrates.',
                products: ['chicken breast', 'oats', 'broccoli', 'eggs', 'chickpeas', 'Greek yogurt']
            };
        } else if (goal === 'gain') {
            return {
                message: 'To gain weight, focus on high-calorie, nutritious meals.',
                products: ['rice', 'red meat', 'avocado', 'peanut butter', 'bananas', 'cheese']
            };
        } else {
            return {
                message: 'To maintain your weight, keep a balanced intake of proteins, fats, and carbs.',
                products: ['quinoa', 'salmon', 'sweet potato', 'green peas', 'tofu', 'walnuts']
            };
        }
    };

    const generateRecipes = (products) => {
        return [
            {
                name: `Salad with ${products[0]}`,
                ingredients: [products[0], 'olive oil', 'tomatoes', 'lettuce'],
                steps: 'Mix all ingredients in a bowl and drizzle with olive oil.',
                image: 'https://source.unsplash.com/800x400/?salad'
            },
            {
                name: `${products[1]} Breakfast Bowl`,
                ingredients: [products[1], 'milk or water', 'fruit'],
                steps: 'Cook the base, then top with fruits before serving.',
                image: 'https://source.unsplash.com/800x400/?breakfast'
            },
            {
                name: 'Protein Snack',
                ingredients: [products[2], 'yogurt', 'flax seeds'],
                steps: 'Mix all ingredients and chill before eating.',
                image: 'https://source.unsplash.com/800x400/?healthy-snack'
            }
        ];
    };

    const handleSave = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        const token = localStorage.getItem('token');

        if (!user || !token || !result) {
            alert('You must be logged in to save the meal plan');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/mealplans', {
                userId: user.id,
                calories: result.calories,
                foods: result.foods,
                recipes: result.recipes
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Meal plan saved successfully!');
        } catch (error) {
            alert('Failed to save meal plan');
        }
    };

    return (
        <div className="calories-wrapper">
            <Header />
            <div className="calories-container">
                <h2>Daily Calorie Calculator</h2>
                <form onSubmit={calculateCalories} className="calorie-form">
                    <input name="age" type="number" placeholder="Age" onChange={onChange} required />
                    <input name="weight" type="number" placeholder="Weight (kg)" onChange={onChange} required />
                    <input name="height" type="number" placeholder="Height (cm)" onChange={onChange} required />
                    <select name="gender" onChange={onChange}>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    <select name="activity" onChange={onChange}>
                        <option value="sedentary">Sedentary (little to no exercise)</option>
                        <option value="light">Light (1-3 days/week)</option>
                        <option value="moderate">Moderate (3-5 days/week)</option>
                        <option value="active">Active (6-7 days/week)</option>
                        <option value="very_active">Very Active (twice/day workouts)</option>
                    </select>
                    <select name="goal" onChange={onChange}>
                        <option value="maintain">Maintain Weight</option>
                        <option value="lose">Lose Weight</option>
                        <option value="gain">Gain Weight</option>
                    </select>
                    <button type="submit">Calculate</button>
                </form>

                {result && (
                    <div className="calories-result">
                        <h3>Daily Caloric Needs: {result.calories} kcal</h3>
                        <p>{result.message}</p>

                        <h4>Recommended Products:</h4>
                        <ul>
                            {result.foods.map((food, idx) => (
                                <li key={idx}>{food}</li>
                            ))}
                        </ul>

                        <h4>Meal Suggestions:</h4>
                        {result.recipes.map((recipe, idx) => (
                            <div key={idx} className="recipe-box">
                                <strong>{recipe.name}</strong>
                                <p><em>Ingredients:</em> {recipe.ingredients.join(', ')}</p>
                                <p><em>Instructions:</em> {recipe.steps}</p>
                                <img src={recipe.image} alt={recipe.name} />
                            </div>
                        ))}

                        <button className="save-button" onClick={handleSave}>Save Meal Plan</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Calories;
