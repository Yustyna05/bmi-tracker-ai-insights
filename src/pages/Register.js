import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import './Register.css';

const Register = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', form);
            alert(res.data.message);
            navigate('/login');
        } catch (err) {
            alert(err.response.data.message);
        }
    };

    return (
        <div className="register-wrapper">
            <Header />
            <div className="register-container">
                <h2>Create an account</h2>
                <form onSubmit={onSubmit}>
                    <input name="email" type="email" placeholder="Email" onChange={onChange} required />
                    <input name="password" type="password" placeholder="Password" onChange={onChange} required />
                    <button type="submit">Register</button>
                </form>
            </div>
        </div>
    );
};

export default Register;
