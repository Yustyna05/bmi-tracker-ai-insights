import React from "react";

export default function Badges({ data }) {
    if (!data || !data.days || !data.days.length) return <div className="small">No badges yet</div>;
    const days = data.days;
    const streak = days.filter(d => d.steps > 0).length;
    const workouts = days.reduce((s, d) => s + (d.workouts || 0), 0);
    const goodCalories = days.filter(d => d.calories <= 2200).length;

    const badges = [];
    if (streak >= 3) badges.push("Fresh Start (3 days logged)");
    if (streak >= 7) badges.push("Consistency Hero (7 days)");
    if (workouts >= 5) badges.push("Workout Champ");
    if (goodCalories >= 5) badges.push("Nutrition Ninja");

    return <div className="badges">{badges.length ? badges.map((b, i) => <div key={i} className="badge">{b}</div>) : <div className="small">No badges yet</div>}</div>;
}
