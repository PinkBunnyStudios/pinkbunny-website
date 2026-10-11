import React from 'react';
import './TextCard.css';

interface TextCardProps {
    title: string;
    children: React.ReactNode;
    buttonText?: string;
    onButtonClick?: () => void;
}

export default function TextCard({ title, children, buttonText, onButtonClick }: TextCardProps) {
    return (
        <div className="text-card">
            <h3 className="text-card-title">{title}</h3>
            <div className="text-card-content">{children}</div>
            {buttonText && (
                <button className="text-card-btn" onClick={onButtonClick}>
                    {buttonText.toUpperCase()}
                </button>
            )}
        </div>
    );
}