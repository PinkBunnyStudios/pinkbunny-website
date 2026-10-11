import React from 'react';
import './ImageCard.css';

interface ImageCardProps {
    src: string;
    alt: string;
    variant?: 'pink' | 'purple';
}

export default function ImageCard({ src, alt, variant = 'pink' }: ImageCardProps) {
    return (
        <div className={`image-card-container ${variant}`}>
            <img src={src} alt={alt} className="card-image" />
        </div>
    );
}