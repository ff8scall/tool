import React from 'react';
import { abilities, toPoints } from '../data/abilities';

const CENTER = 160;
const RADIUS = 105;
const point = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / abilities.length - Math.PI / 2;
    return [CENTER + Math.cos(angle) * RADIUS * ratio, CENTER + Math.sin(angle) * RADIUS * ratio];
};
const ring = (ratio) => abilities.map((_, i) => point(i, ratio).join(',')).join(' ');

const AbilityRadar = ({ scores, isEn }) => {
    const points = abilities.map((a) => (scores[a.id] === undefined ? 0 : toPoints(a, scores[a.id])));
    const label = abilities.map((a, i) => `${a.axis[isEn ? 'en' : 'ko']} ${scores[a.id] === undefined ? '-' : points[i]}`).join(', ');

    return (
        <svg viewBox="-30 20 380 280" role="img" aria-label={label} className="w-full max-w-md mx-auto text-foreground">
            {[0.25, 0.5, 0.75, 1].map((ratio) => (
                <polygon key={ratio} points={ring(ratio)} fill="none" stroke="currentColor" strokeOpacity="0.18" />
            ))}
            {abilities.map((a, i) => {
                const [x, y] = point(i, 1);
                return <line key={a.id} x1={CENTER} y1={CENTER} x2={x} y2={y} stroke="currentColor" strokeOpacity="0.12" />;
            })}
            <polygon
                points={abilities.map((_, i) => point(i, points[i] / 100).join(',')).join(' ')}
                fill="#6366f1"
                fillOpacity="0.4"
                stroke="#818cf8"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            {abilities.map((a, i) => {
                const [x, y] = point(i, 1.12);
                const side = Math.abs(x - CENTER) < 1 ? 'middle' : x > CENTER ? 'start' : 'end';
                return (
                    <text key={a.id} x={x} y={y} textAnchor={side} dominantBaseline="middle" fontSize="12" fontWeight="700" fill="currentColor" fillOpacity={scores[a.id] === undefined ? 0.45 : 1}>
                        {a.axis[isEn ? 'en' : 'ko']}
                    </text>
                );
            })}
        </svg>
    );
};

export default AbilityRadar;
