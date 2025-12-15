import React, { useState } from "react";

export default function HabitForm({ initial, onSave }) {
    // initial.days Ч масив 7 дн≥в або пустий
    const emptyDay = { date: "", sleep: 7, steps: 5000, calories: 2000, water: 6, screenHours: 4, mood: 3, workouts: 0, stress: 2, caffeine: 1 };
    const [days, setDays] = useState(initial?.days?.length ? initial.days : Array.from({ length: 7 }, (_, i) => ({ ...emptyDay, date: "" })));

    const handleChange = (idx, key, value) => {
        const copy = [...days];
        copy[idx] = { ...copy[idx], [key]: value };
        setDays(copy);
    };

    const addExampleData = () => {
        const sample = [
            { date: "2025-11-24", sleep: 7.2, steps: 8200, calories: 2000, water: 6, screenHours: 5, mood: 4, workouts: 1, stress: 2, caffeine: 1 },
            { date: "2025-11-25", sleep: 6, steps: 4200, calories: 2300, water: 4, screenHours: 7, mood: 2, workouts: 0, stress: 4, caffeine: 2 },
            { date: "2025-11-26", sleep: 8, steps: 11000, calories: 2100, water: 7, screenHours: 3, mood: 5, workouts: 1, stress: 1, caffeine: 0 },
            { date: "2025-11-27", sleep: 6.5, steps: 6000, calories: 2200, water: 5, screenHours: 6, mood: 3, workouts: 0, stress: 3, caffeine: 1 },
            { date: "2025-11-28", sleep: 7.5, steps: 9000, calories: 2100, water: 6, screenHours: 4, mood: 4, workouts: 1, stress: 2, caffeine: 1 },
            { date: "2025-11-29", sleep: 5.8, steps: 3000, calories: 2500, water: 3, screenHours: 8, mood: 1, workouts: 0, stress: 5, caffeine: 3 },
            { date: "2025-11-30", sleep: 7.0, steps: 7500, calories: 2050, water: 6, screenHours: 4, mood: 4, workouts: 1, stress: 2, caffeine: 1 }
        ];
        setDays(sample);
    };

    return (
        <div className="habit-form">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h4>Enter last 7 days</h4>
                <button onClick={addExampleData} style={{ padding: "6px 10px" }}>Fill example</button>
            </div>

            {days.map((d, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 8 }}>
                    <input type="text" placeholder="date" value={d.date} onChange={e => handleChange(i, "date", e.target.value)} />
                    <input type="number" step="0.1" value={d.sleep} onChange={e => handleChange(i, "sleep", parseFloat(e.target.value) || 0)} />
                    <input type="number" value={d.steps} onChange={e => handleChange(i, "steps", parseInt(e.target.value) || 0)} />
                    <input type="number" value={d.calories} onChange={e => handleChange(i, "calories", parseInt(e.target.value) || 0)} />
                    <input type="number" value={d.water} onChange={e => handleChange(i, "water", parseFloat(e.target.value) || 0)} />
                    <input type="number" value={d.screenHours} onChange={e => handleChange(i, "screenHours", parseFloat(e.target.value) || 0)} />
                    <input type="number" value={d.mood} onChange={e => handleChange(i, "mood", parseInt(e.target.value) || 0)} />
                    <input type="number" value={d.workouts} onChange={e => handleChange(i, "workouts", parseInt(e.target.value) || 0)} />
                    <input type="number" value={d.stress} onChange={e => handleChange(i, "stress", parseInt(e.target.value) || 0)} />
                    <input type="number" value={d.caffeine} onChange={e => handleChange(i, "caffeine", parseInt(e.target.value) || 0)} />
                </div>
            ))}

            <div style={{ marginTop: 12 }}>
                <button onClick={() => onSave({ days })} style={{ padding: "10px 14px" }}>Save & Analyze</button>
            </div>
        </div>
    );
}
