import React from 'react';
import { Line } from 'react-chartjs-2';

export default function BMIChart() {
    // עטלקאסמג³ האם³
    const data = {
        labels: ['Jan', 'Feb', 'Mar'],
        datasets: [
            {
                label: 'Weight (kg)',
                data: [70, 69, 68],
                fill: false,
            }
        ]
    };

    return <Line data={data} />;
}