import React, { useState } from 'react';
import { Eye, Layers } from 'lucide-react';

export default function RadarChart({ scores }) {
  const [showBenchmark, setShowBenchmark] = useState(true);

  if (!scores || scores.length === 0) return null;

  // SVG dimensions
  const size = 340;
  const center = size / 2;
  const radius = 120;
  const numAxes = scores.length;
  const angleStep = (Math.PI * 2) / numAxes;

  // Helper to convert polar coordinates to Cartesian
  const getCoordinates = (index, value, max = 10) => {
    const angle = index * angleStep - Math.PI / 2; // start from top
    const r = (value / max) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Generate grid circles / polygons (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [2, 4, 6, 8, 10];

  // Startup score points
  const points = scores.map((s, idx) => {
    const { x, y } = getCoordinates(idx, s.score);
    return `${x},${y}`;
  }).join(' ');

  // Benchmark score points
  const benchmarkPoints = scores.map((s, idx) => {
    const { x, y } = getCoordinates(idx, s.benchmark || 7.0);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <h4 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Layers size={18} color="var(--emerald-primary)" />
          Venture Radar Matrix
        </h4>
        <button 
          className="btn-glass"
          onClick={() => setShowBenchmark(!showBenchmark)}
          style={{ padding: '0.3rem 0.6rem', fontSize: '0.78rem' }}
        >
          <Eye size={12} />
          {showBenchmark ? 'Hide Benchmark' : 'Show Benchmark'}
        </button>
      </div>

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background Grid Rings */}
        {gridLevels.map((lvl) => {
          const gridPoints = scores.map((_, idx) => {
            const { x, y } = getCoordinates(idx, lvl);
            return `${x},${y}`;
          }).join(' ');

          return (
            <polygon
              key={`grid-${lvl}`}
              points={gridPoints}
              fill="none"
              stroke="rgba(255, 255, 255, 0.07)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axes Lines */}
        {scores.map((s, idx) => {
          const { x, y } = getCoordinates(idx, 10);
          return (
            <line
              key={`axis-${s.key}`}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Benchmark Polygon */}
        {showBenchmark && (
          <polygon
            points={benchmarkPoints}
            fill="rgba(6, 182, 212, 0.12)"
            stroke="rgba(6, 182, 212, 0.6)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        )}

        {/* Startup Score Polygon */}
        <polygon
          points={points}
          fill="rgba(16, 185, 129, 0.22)"
          stroke="#10b981"
          strokeWidth="2.5"
          filter="drop-shadow(0px 0px 8px rgba(16, 185, 129, 0.4))"
        />

        {/* Score Data Dots */}
        {scores.map((s, idx) => {
          const { x, y } = getCoordinates(idx, s.score);
          return (
            <circle
              key={`dot-${s.key}`}
              cx={x}
              cy={y}
              r="4.5"
              fill="#10b981"
              stroke="#090d16"
              strokeWidth="2"
            />
          );
        })}

        {/* Axis Labels */}
        {scores.map((s, idx) => {
          const { x, y } = getCoordinates(idx, 11.6);
          let textAnchor = "middle";
          if (x > center + 10) textAnchor = "start";
          if (x < center - 10) textAnchor = "end";

          return (
            <text
              key={`label-${s.key}`}
              x={x}
              y={y + 3}
              fill="var(--text-muted)"
              fontSize="10"
              fontWeight="600"
              textAnchor={textAnchor}
            >
              {s.name} ({s.score})
            </text>
          );
        })}
      </svg>

      <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: '10px', height: '10px', background: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
          <span>{scores[0]?.startupName || 'This Startup'}</span>
        </div>
        {showBenchmark && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: '10px', height: '10px', border: '1px dashed #06b6d4', background: 'rgba(6, 182, 212, 0.3)', borderRadius: '50%', display: 'inline-block' }}></span>
            <span>Seed Benchmark</span>
          </div>
        )}
      </div>
    </div>
  );
}
