import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function HabitCharts({ data }) {
    // data expected: [{date, sleep, steps, mood, calories, ...}, ...]
    if (!data || !data.length) return <div className="small">No chart data yet</div>;

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sleep" stroke="#2e7d4e" dot />
                <Line type="monotone" dataKey="mood" stroke="#f39c12" dot />
                <Line type="monotone" dataKey="steps" stroke="#3498db" dot />
            </LineChart>
        </ResponsiveContainer>
    );
}
