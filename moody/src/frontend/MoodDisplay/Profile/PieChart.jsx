import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function PieChart({items}) {

    const counts = {};
    const moods = items.map(item => item.Mood)
    // Loop through the array and count occurrences
    moods.forEach(emotion => {
    counts[emotion] = (counts[emotion] || 0) + 1;
    });

    console.log(counts)
    const data = {
    labels: Object.keys(counts),
    datasets: [
        {
        label: '# of occurances',
        data: Object.values(counts),
        backgroundColor: [
            'rgba(255, 0, 0, 0.4)',     // Red with 40% opacity
            'rgba(0, 0, 255, 0.4)',     // Blue with 40% opacity
            'rgba(0, 255, 0, 0.4)',     // Green with 40% opacity
            'rgba(255, 255, 0, 0.4)',   // Yellow with 40% opacity
            'rgba(255, 0, 255, 0.4)',   // Magenta with 40% opacity
            'rgba(0, 255, 255, 0.4)',   // Cyan with 40% opacity
            'rgba(128, 0, 0, 0.4)',     // Maroon with 40% opacity
            'rgba(0, 128, 0, 0.4)',     // Green (dark) with 40% opacity
            'rgba(0, 0, 128, 0.4)',     // Navy with 40% opacity
            'rgba(128, 128, 0, 0.4)',   // Olive with 40% opacity
            'rgba(128, 0, 128, 0.4)',   // Purple with 40% opacity
            'rgba(0, 128, 128, 0.4)',   // Teal with 40% opacity
            'rgba(255, 128, 0, 0.4)',   // Orange with 40% opacity
            'rgba(255, 0, 128, 0.4)',   // Pink with 40% opacity
            'rgba(128, 255, 0, 0.4)',   // Lime with 40% opacity
            'rgba(0, 255, 128, 0.4)',   // Aqua with 40% opacity
            'rgba(128, 0, 255, 0.4)',   // Indigo with 40% opacity
            'rgba(0, 128, 255, 0.4)',   // Sky Blue with 40% opacity
            'rgba(255, 128, 128, 0.4)', // Light Salmon with 40% opacity
            'rgba(128, 255, 128, 0.4)', // Pale Green with 40% opacity
            'rgba(128, 128, 255, 0.4)', // Lavender with 40% opacity
            'rgba(255, 204, 0, 0.4)',   // Gold with 40% opacity
            'rgba(0, 204, 255, 0.4)',   // Turquoise with 40% opacity
            'rgba(255, 102, 102, 0.4)', // Coral with 40% opacity
            'rgba(102, 255, 102, 0.4)', // Light Green with 40% opacity
            'rgba(102, 102, 255, 0.4)', // Slate Blue with 40% opacity
            'rgba(255, 51, 153, 0.4)',  // Hot Pink with 40% opacity
            'rgba(51, 255, 153, 0.4)',  // Mint Green with 40% opacity
            ],
        borderColor: [
            'rgba(255, 0, 0, 1)',     // Red with full opacity
            'rgba(0, 0, 255, 1)',     // Blue with full opacity
            'rgba(0, 255, 0, 1)',     // Green with full opacity
            'rgba(255, 255, 0, 1)',   // Yellow with full opacity
            'rgba(255, 0, 255, 1)',   // Magenta with full opacity
            'rgba(0, 255, 255, 1)',   // Cyan with full opacity
            'rgba(128, 0, 0, 1)',     // Maroon with full opacity
            'rgba(0, 128, 0, 1)',     // Green (dark) with full opacity
            'rgba(0, 0, 128, 1)',     // Navy with full opacity
            'rgba(128, 128, 0, 1)',   // Olive with full opacity
            'rgba(128, 0, 128, 1)',   // Purple with full opacity
            'rgba(0, 128, 128, 1)',   // Teal with full opacity
            'rgba(255, 128, 0, 1)',   // Orange with full opacity
            'rgba(255, 0, 128, 1)',   // Pink with full opacity
            'rgba(128, 255, 0, 1)',   // Lime with full opacity
            'rgba(0, 255, 128, 1)',   // Aqua with full opacity
            'rgba(128, 0, 255, 1)',   // Indigo with full opacity
            'rgba(0, 128, 255, 1)',   // Sky Blue with full opacity
            'rgba(255, 128, 128, 1)', // Light Salmon with full opacity
            'rgba(128, 255, 128, 1)', // Pale Green with full opacity
            'rgba(128, 128, 255, 1)', // Lavender with full opacity
            'rgba(255, 204, 0, 1)',   // Gold with full opacity
            'rgba(0, 204, 255, 1)',   // Turquoise with full opacity
            'rgba(255, 102, 102, 1)', // Coral with full opacity
            'rgba(102, 255, 102, 1)', // Light Green with full opacity
            'rgba(102, 102, 255, 1)', // Slate Blue with full opacity
            'rgba(255, 51, 153, 1)',  // Hot Pink with full opacity
            'rgba(51, 255, 153, 1)',  // Mint Green with full opacity
            ],
        borderWidth: 1,
        },
    ],
    };
    return <Pie data={data} />;
}

export default PieChart;
