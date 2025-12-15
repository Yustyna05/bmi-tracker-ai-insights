import React, { useState, useEffect } from "react";
import HabitForm from "../components/HabitForm";
import HabitCharts from "../components/HabitCharts";
import Badges from "../components/Badges";
import DailyChallenge from "../components/DailyChallenge";
import MicroChat from "../components/MicroChat";
import axios from "axios";
import "../styles/HabitOptimizer.css";

export default function HabitOptimizer() {
    const [data, setData] = useState(null); // останн≥ дан≥ користувача (масив за 7 дн≥в)
    const [analysis, setAnalysis] = useState(null);
    const [insights, setInsights] = useState("");
    const [loading, setLoading] = useState(false);

    // ƒл€ демо Ч ≥н≥ц≥ал≥зуЇмо пустими значенн€ми
    useEffect(() => {
        setData({
            days: [
                // приклад об'Їкта дн€
                // { date:'2025-12-01', sleep:7.5, steps:8000, calories:2000, water:6, screenHours:4, mood:4, workouts:1, stress:2, caffeine:1 }
            ]
        });
    }, []);

    const handleSave = async (payload) => {
        // payload: { days: [...] }
        setData(payload);
        // зберегти на сервер
        try {
            await axios.post("/api/habit/save", payload);
        } catch (e) { console.error(e); }
        // отримати анал≥з
        await runAnalysis(payload);
    };

    const runAnalysis = async (payload) => {
        setLoading(true);
        try {
            const res = await axios.post("/api/habit/analyze", payload);
            setAnalysis(res.data);
        } catch (e) {
            console.error(e);
        } finally { setLoading(false); }
    };

    const requestAIExplain = async () => {
        if (!analysis) return;
        setLoading(true);
        try {
            const res = await axios.post("/api/ai/explain", { analysis });
            setInsights(res.data.explanation);
        } catch (e) { console.error(e); setInsights("AI failed"); }
        finally { setLoading(false); }
    };

    return (
        <div className="habit-page">
            <div className="habit-card">
                <div className="habit-header">
                    <div>
                        <div className="habit-title">AI Habit Optimizer</div>
                        <div className="habit-sub small">ѕерсональний оптим≥затор звичок Ч 7-денний план, корел€ц≥њ та граф≥ки</div>
                    </div>
                    <div>
                        <button className="generate-btn" onClick={() => runAnalysis(data)}>Run quick analysis</button>
                        <button className="generate-btn" style={{ marginTop: 8 }} onClick={requestAIExplain}>{loading ? "Thinking..." : "AI: Explain recommendations"}</button>
                    </div>
                </div>

                <div className="habit-grid">
                    <div>
                        <section className="section">
                            <HabitForm initial={data} onSave={handleSave} />
                        </section>

                        <section className="section charts-wrap">
                            <HabitCharts data={analysis ? analysis.chartData : null} />
                        </section>

                        <section className="section">
                            <h4>AI Insights</h4>
                            <div className="ai-output">{insights || (analysis?.summary || "Press 'Run quick analysis' to generate summary")}</div>
                        </section>

                    </div>

                    <aside className="side-box">
                        <section className="section">
                            <h4>7-day plan</h4>
                            <div className="ai-output">{analysis?.plan7?.join("\n") || "No plan yet"}</div>
                        </section>

                        <section className="section">
                            <h4>Daily Challenge</h4>
                            <DailyChallenge analysis={analysis} />
                        </section>

                        <section className="section">
                            <h4>Badges</h4>
                            <Badges data={data} />
                        </section>

                        <section className="section microchat">
                            <h4 style={{ marginTop: 0 }}>Micro Chat</h4>
                            <MicroChat data={data} />
                        </section>
                    </aside>

                </div>
            </div>
        </div>
    );
}
