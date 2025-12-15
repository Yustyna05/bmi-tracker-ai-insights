import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AiInsights.css';
import Header from '../../components/Header';

const AiInsights = () => {
    useEffect(() => {
        console.log("AI INSIGHTS PAGE LOADED");
    }, []);

    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user?.id;

    const [weightLogs, setWeightLogs] = useState([]);
    const [bmiEntries, setBmiEntries] = useState([]);

    const [streak, setStreak] = useState(0);
    const [badges, setBadges] = useState([]);
    const [dailyChallenge, setDailyChallenge] = useState(null);
    const [challengeDone, setChallengeDone] = useState(false);
    const [advice, setAdvice] = useState([]);

    // =========================
    // LOAD DATA FROM API
    // =========================
    useEffect(() => {
        if (!userId) return;

        const fetchData = async () => {
            try {
                const weightsRes = await axios.get(`http://localhost:5000/api/weight/${userId}`);
                const bmiRes = await axios.get(`http://localhost:5000/api/bmi/${userId}`);

                setWeightLogs(weightsRes.data);
                setBmiEntries(bmiRes.data);
            } catch (err) {
                console.error('AI Insights fetch error:', err);
            }
        };

        fetchData();
    }, [userId]);

    // =========================
    // STREAKS + BADGES
    // =========================
    useEffect(() => {
        if (weightLogs.length === 0) return;

        let currentStreak = 1;
        for (let i = weightLogs.length - 1; i > 0; i--) {
            const today = new Date(weightLogs[i].date);
            const prev = new Date(weightLogs[i - 1].date);
            const diff = (today - prev) / (1000 * 60 * 60 * 24);

            if (diff <= 1.5) currentStreak++;
            else break;
        }

        setStreak(currentStreak);

        const earned = [];

        if (currentStreak >= 3) earned.push('🎖 Fresh Start');
        if (currentStreak >= 7) earned.push('🔥 Consistency Hero');
        if (weightLogs.length >= 5) earned.push('🥦 Nutrition Ninja');

        setBadges(earned);
    }, [weightLogs]);

    // =========================
    // DAILY CHALLENGE
    // =========================
    useEffect(() => {
        if (bmiEntries.length === 0) return;

        const latest = bmiEntries[bmiEntries.length - 1];
        let challenge = '';

        if (latest.bmi >= 25) challenge = '🚶 Пройди 7,000 кроків';
        else if (latest.bmi < 18.5) challenge = '🍎 Додай 1 фрукт у раціон';
        else challenge = '💧 Випий 6 склянок води';

        setDailyChallenge(challenge);

        const saved = localStorage.getItem(`challenge_${new Date().toDateString()}`);
        if (saved === 'done') setChallengeDone(true);
    }, [bmiEntries]);

    const completeChallenge = () => {
        localStorage.setItem(`challenge_${new Date().toDateString()}`, 'done');
        setChallengeDone(true);
    };

    // =========================
    // AI ADVICE
    // =========================
    useEffect(() => {
        // ✅ Якщо немає жодного запису
        if (bmiEntries.length === 0) {
            setAdvice([
                'ℹ️ Додайте перший BMI-запис, щоб AI міг почати аналіз.'
            ]);
            return;
        }

        // ✅ Якщо є тільки 1 запис
        if (bmiEntries.length === 1) {
            setAdvice([
                'ℹ️ Додайте ще один BMI-запис, щоб AI міг аналізувати динаміку.',
                '💧 Не забувайте пити достатньо води сьогодні.'
            ]);
            return;
        }

        // ✅ 2+ записів — повноцінний аналіз
        const latest = bmiEntries[bmiEntries.length - 1];
        const prev = bmiEntries[bmiEntries.length - 2];

        const tips = [];

        // 🔍 Аналіз змін ваги
        if (latest.weight > prev.weight + 0.2) {
            tips.push('⚖️ Вага підросла — це може бути затримка води. Спробуй пити більше води.');
        } else if (latest.weight < prev.weight - 0.2) {
            tips.push('✅ Вага знизилась — чудова динаміка!');
        } else {
            tips.push('📊 Вага стабільна — гарний знак.');
        }

        // 📏 Аналіз BMI
        if (latest.bmi >= 25) {
            tips.push('🚶 Рекомендується додати +10–15 хвилин ходьби сьогодні.');
        } else if (latest.bmi < 18.5) {
            tips.push('🍽️ BMI занижений — зверни увагу на калорійність раціону.');
        } else {
            tips.push('💚 Твій BMI у здоровому діапазоні — так тримати!');
        }

        setAdvice(tips);
    }, [bmiEntries]);


    // =========================
    // RENDER
    // =========================
    return (
        <div style={{ padding: "40px", fontSize: "24px" }}>
            AI INSIGHTS WORKS ✅
            {/* <Header /> */}


            <div className="ai-container">
                <h1>AI Insights</h1>

                <div className="card">
                    <h2>🔥 Streak</h2>
                    <p>{streak} днів підряд</p>
                </div>

                <div className="card">
                    <h2>🏅 Badges</h2>
                    <div className="badges">
                        {badges.length ? badges.map((b, i) => (
                            <span key={i} className="badge">{b}</span>
                        )) : <p>Поки немає нагород</p>}
                    </div>
                </div>

                <div className="card">
                    <h2>🎯 Daily Challenge</h2>
                    <p>{dailyChallenge}</p>
                    {!challengeDone ? (
                        <button onClick={completeChallenge}>✔ Виконано</button>
                    ) : (
                        <p className="done">✅ Виконано</p>
                    )}
                </div>

                <div className="card">
                    <h2>🤖 AI-поради на сьогодні</h2>
                    <ul>
                        {advice.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AiInsights;
