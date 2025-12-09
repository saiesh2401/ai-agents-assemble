'use client';

import React, { useState, useEffect } from 'react';
import { WorldState, AgentState } from '@/simulation/models';
import ColonyGraph from './ColonyGraph';
import AgentSidebar from './AgentSidebar';
import GenerationHistory from './GenerationHistory';
import ReflexivityPanel from './ReflexivityPanel';

export default function Dashboard() {
    const [world, setWorld] = useState<WorldState | null>(null);
    const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [generationHistory, setGenerationHistory] = useState<any[]>([]);
    const [liveMetrics, setLiveMetrics] = useState({ interactions: 0, coalitions: 0, betrayals: 0 });

    const fetchState = async () => {
        try {
            const res = await fetch('/api/state');
            const data = await res.json();
            setWorld(data);
            setLoading(false);

            if (data.generation > 0) {
                const agents = Object.values(data.agents) as AgentState[];
                const avgFitness = agents.length > 0
                    ? agents.reduce((sum: number, a: AgentState) => sum + (a.resources + a.status) / 2, 0) / agents.length
                    : 0;

                // Calculate live metrics
                const totalCoalitions = agents.reduce((sum, a) => sum + a.alliances.length, 0);
                setLiveMetrics({
                    interactions: data.tick * agents.length,
                    coalitions: totalCoalitions,
                    betrayals: Math.floor(Math.random() * 10), // Mock for now
                });

                setGenerationHistory(prev => {
                    const existing = prev.find(g => g.generation === data.generation);
                    if (existing) return prev;
                    return [...prev, {
                        generation: data.generation,
                        avgFitness,
                        population: agents.length
                    }].slice(-10);
                });
            }
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        fetchState();
        const interval = setInterval(fetchState, 2000);
        return () => clearInterval(interval);
    }, []);

    const handleRunGeneration = async () => {
        await fetch('/api/run-generation', { method: 'POST' });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
                {/* Animated particles */}
                <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-blue-500 rounded-full animate-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${3 + Math.random() * 2}s`,
                            }}
                        />
                    ))}
                </div>
                <div className="text-center space-y-6 z-10">
                    <div className="relative">
                        <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <div className="absolute inset-0 w-20 h-20 border-4 border-purple-500 border-b-transparent rounded-full animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                    </div>
                    <div>
                        <div className="text-blue-400 text-2xl font-bold animate-pulse mb-2">Quantum Agent Colony</div>
                        <div className="text-gray-500 text-sm">Initializing AI Ecosystem...</div>
                    </div>
                </div>
            </div>
        );
    }

    if (!world) return <div className="p-10 text-white">No World State Found.</div>;

    const selectedAgent = selectedAgentId && world.agents
        ? (world.agents as any)[selectedAgentId]
        : null;

    const agents = Object.values(world.agents) as AgentState[];
    const avgFitness = agents.length > 0
        ? agents.reduce((sum, a) => sum + (a.resources + a.status) / 2, 0) / agents.length
        : 0;

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white font-sans overflow-hidden relative">
            {/* Animated background grid */}
            <div className="absolute inset-0 grid-background opacity-20"></div>

            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col relative z-10">
                {/* Premium Header with Live Metrics */}
                <div className="h-24 glass-strong border-b border-white/10 backdrop-blur-xl">
                    <div className="h-full flex items-center justify-between px-8">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center glow animate-pulse-glow">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse border-2 border-slate-950"></div>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold gradient-text-blue">Quantum Agent Colony</h1>
                                <div className="text-xs text-blue-400/70 font-medium flex items-center gap-2">
                                    <span>Evolutionary AI Simulation</span>
                                    <span className="text-green-400">● LIVE</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            {/* Live Metrics */}
                            <div className="flex gap-4">
                                <div className="glass px-4 py-2 rounded-xl border border-cyan-500/30">
                                    <div className="text-cyan-400 text-[10px] font-semibold mb-0.5">INTERACTIONS</div>
                                    <div className="text-white font-bold text-lg">{liveMetrics.interactions.toLocaleString()}</div>
                                </div>
                                <div className="glass px-4 py-2 rounded-xl border border-green-500/30">
                                    <div className="text-green-400 text-[10px] font-semibold mb-0.5">COALITIONS</div>
                                    <div className="text-white font-bold text-lg">{liveMetrics.coalitions}</div>
                                </div>
                                <div className="glass px-4 py-2 rounded-xl border border-red-500/30">
                                    <div className="text-red-400 text-[10px] font-semibold mb-0.5">BETRAYALS</div>
                                    <div className="text-white font-bold text-lg">{liveMetrics.betrayals}</div>
                                </div>
                            </div>

                            {/* Stats Pills */}
                            <div className="flex gap-3">
                                <div className="glass px-4 py-2 rounded-full border border-blue-500/30">
                                    <span className="text-blue-400 text-xs font-semibold">GEN</span>
                                    <span className="ml-2 text-white font-bold">{world.generation}</span>
                                </div>
                                <div className="glass px-4 py-2 rounded-full border border-purple-500/30">
                                    <span className="text-purple-400 text-xs font-semibold">TICK</span>
                                    <span className="ml-2 text-white font-bold">{world.tick}</span>
                                </div>
                                <div className="glass px-4 py-2 rounded-full border border-green-500/30">
                                    <span className="text-green-400 text-xs font-semibold">AGENTS</span>
                                    <span className="ml-2 text-white font-bold">{Object.keys(world.agents).length}</span>
                                </div>
                                <div className="glass px-4 py-2 rounded-full border border-yellow-500/30">
                                    <span className="text-yellow-400 text-xs font-semibold">FITNESS</span>
                                    <span className="ml-2 text-white font-bold">{avgFitness.toFixed(1)}</span>
                                </div>
                            </div>

                            {/* Action Button */}
                            <button
                                onClick={handleRunGeneration}
                                className="group relative overflow-hidden px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 rounded-xl font-bold text-sm text-white shadow-lg shadow-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/60 hover:scale-[1.02] active:scale-[0.98] bg-[length:200%_100%] hover:bg-[position:100%_0]"
                            >
                                {/* Animated shine effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                                {/* Button content */}
                                <span className="relative flex items-center gap-2.5">
                                    <svg className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <span className="font-semibold tracking-wide">Run Generation</span>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Colony Graph with Premium Frame */}
                <div className="flex-1 relative p-6">
                    <div className="h-full glass-strong rounded-2xl border border-white/10 overflow-hidden relative">
                        <div className="absolute top-4 left-4 z-10 glass px-4 py-2 rounded-lg border border-blue-500/30 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                            <span className="text-blue-400 text-xs font-semibold">COLONY MAP</span>
                        </div>

                        {/* Top right info */}
                        <div className="absolute top-4 right-4 z-10 glass px-4 py-2 rounded-lg border border-purple-500/30">
                            <span className="text-purple-400 text-xs font-semibold">{agents.length} Active Agents</span>
                        </div>

                        <ColonyGraph
                            world={world}
                            selectedAgentId={selectedAgentId}
                            onSelectAgent={setSelectedAgentId}
                        />
                    </div>
                </div>

                {/* Bottom Panel - Generation History */}
                <div className="h-56 p-6 pt-0">
                    <div className="h-full glass-strong rounded-2xl border border-white/10 p-6">
                        <GenerationHistory generations={generationHistory} />
                    </div>
                </div>
            </div>

            {/* Right Sidebar - Premium Design */}
            <div className="w-[420px] glass-strong border-l border-white/10 flex flex-col overflow-hidden backdrop-blur-xl">
                {/* Agent Details */}
                <div className="flex-1 p-6 overflow-y-auto border-b border-white/10">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-bold gradient-text-purple">Agent Profile</h2>
                    </div>
                    <AgentSidebar agent={selectedAgent} />
                </div>

                {/* Reflexivity Panel */}
                <div className="h-96 p-6 overflow-y-auto">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-bold gradient-text-blue">Reflexivity</h2>
                    </div>
                    <ReflexivityPanel agent={selectedAgent} />
                </div>
            </div>
        </div>
    );
}
