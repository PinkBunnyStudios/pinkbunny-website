import React from 'react';
import './GitLabGraph.css';

interface GitLabGraphProps {
    title: string;
    dataPoints: number[];
}

export default function GitLabGraph({ title, dataPoints }: GitLabGraphProps) {
    const maxVal = Math.max(...dataPoints, 1);

    return (
        <div className="gitlab-card">
            <div className="gitlab-header">
                <span>{title}</span>
                <span className="gitlab-sub">GitLab/GitHub</span>
            </div>
            <div className="graph-container">
                {dataPoints.map((val, idx) => (
                    <div key={idx} className="graph-bar-wrapper">
                        <div
                            className="graph-bar"
                            style={{ height: `${(val / maxVal) * 100}%` }}
                            title={`Commits: ${val}`}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}