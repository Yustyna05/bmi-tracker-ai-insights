import React, { useState } from "react";

export default function DailyChallenge({ analysis }) {
    const [done, setDone] = useState(false);
    const challenge = analysis?.dailyChallenge || "Walk 7,000 steps today";

    return (
        <div>
            <div className="small">{challenge}</div>
            <div style={{ marginTop: 8 }}>
                <button onClick={() => setDone(!done)} style={{ padding: "8px 12px" }}>{done ? "Completed ✔️" : "Mark as done"}</button>
            </div>
        </div>
    );
}
