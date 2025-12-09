'use client';

import React, { useMemo, useState, useRef } from 'react';
import { WorldState, AgentState } from '@/simulation/models';

interface Props {
    world: WorldState;
    selectedAgentId: string | null;
    onSelectAgent: (id: string) => void;
}

export default function ColonyGraph({ world, selectedAgentId, onSelectAgent }: Props) {
    const agents = useMemo(() => Object.values(world.agents), [world.agents]);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const svgRef = useRef<SVGSVGElement>(null);

    // Simple force-directed layout or circular layout simulation
    // For hackathon, let's just place them randomly or in a circle if no positions
    const positions = useMemo(() => {
        const map: Record<string, { x: number; y: number }> = {};
        const count = agents.length;
        const centerX = 400;
        const centerY = 300;
        const spreadX = 350; // Horizontal spread
        const spreadY = 250; // Vertical spread

        agents.forEach((agent, i) => {
            // Create a seeded random based on agent ID for consistency
            const seed = agent.id.split('_')[1] ? parseInt(agent.id.split('_')[1]) : i;
            const random1 = Math.sin(seed * 12.9898) * 43758.5453;
            const random2 = Math.cos(seed * 78.233) * 43758.5453;

            // Use random values between -1 and 1
            const rx = (random1 - Math.floor(random1)) * 2 - 1;
            const ry = (random2 - Math.floor(random2)) * 2 - 1;

            // Scatter agents across the area with some clustering
            map[agent.id] = {
                x: centerX + rx * spreadX,
                y: centerY + ry * spreadY
            };
        });
        return map;
    }, [agents]);

    // Helper to get color by trait
    const getAgentColor = (agent: AgentState) => {
        // Color based on status_drive (Red) vs Cooperation (Blue)
        const r = Math.floor(agent.traits.status_drive * 255);
        const b = Math.floor(agent.traits.coalition_drive * 255);
        return `rgb(${r}, 50, ${b})`;
    };

    const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
        if (e.target === svgRef.current || (e.target as SVGElement).tagName === 'svg') {
            setIsDragging(true);
            setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }
    };

    const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
        if (isDragging) {
            setPan({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    return (
        <div className="w-full h-full flex items-center justify-center overflow-hidden">
            <svg
                ref={svgRef}
                width="800"
                height="600"
                viewBox="0 0 800 600"
                className="bg-gray-950 border border-gray-800 rounded-lg shadow-2xl"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
                <g transform={`translate(${pan.x}, ${pan.y})`}>
                    {/* Draw Connections (Alliances) */}
                    {agents.map(agent => (
                        agent.alliances.map(targetId => {
                            const start = positions[agent.id];
                            const end = positions[targetId];
                            if (!start || !end) return null;
                            return (
                                <line
                                    key={`${agent.id}-${targetId}`}
                                    x1={start.x} y1={start.y}
                                    x2={end.x} y2={end.y}
                                    stroke="rgba(255, 255, 255, 0.1)"
                                    strokeWidth="1"
                                />
                            );
                        })
                    ))}

                    {/* Draw Agents */}
                    {agents.map(agent => {
                        const pos = positions[agent.id];
                        if (!pos) return null;
                        const isSelected = selectedAgentId === agent.id;
                        const radius = 10 + (agent.status || 0) * 2;

                        return (
                            <g
                                key={agent.id}
                                transform={`translate(${pos.x}, ${pos.y})`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectAgent(agent.id);
                                }}
                                style={{
                                    cursor: 'pointer',
                                    opacity: isSelected ? 1 : 0.8
                                }}
                            >
                                {/* Outer glow ring for selected agent */}
                                {isSelected && (
                                    <circle
                                        r={radius + 8}
                                        fill="none"
                                        stroke="rgba(79, 172, 254, 0.5)"
                                        strokeWidth="3"
                                        className="animate-pulse"
                                    />
                                )}

                                {/* Agent circle */}
                                <circle
                                    r={radius}
                                    fill={getAgentColor(agent)}
                                    stroke={isSelected ? '#4facfe' : 'rgba(255,255,255,0.2)'}
                                    strokeWidth={isSelected ? '3' : '1'}
                                    style={{
                                        filter: isSelected ? 'drop-shadow(0 0 10px rgba(79, 172, 254, 0.8))' : 'none',
                                        transition: 'all 0.3s ease'
                                    }}
                                />

                                {/* Agent ID label */}
                                <text
                                    y={radius + 15}
                                    textAnchor="middle"
                                    fill={isSelected ? '#ffffff' : 'rgba(255,255,255,0.6)'}
                                    fontSize="10"
                                    fontWeight={isSelected ? 'bold' : 'normal'}
                                    style={{ pointerEvents: 'none', userSelect: 'none' }}
                                >
                                    {agent.id}
                                </text>
                            </g>
                        );
                    })}
                </g>
            </svg>
        </div>
    );
}
