'use client';

import React from 'react';
import { AgentState } from '@/simulation/models';

interface Props {
    agent: AgentState | null;
}

export default function ReflexivityPanel({ agent }: Props) {
    if (!agent) {
        return (
            <div className="flex flex-col items-center justify-center h-64 glass rounded-xl border border-white/10 p-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                </div>
                <p className="text-gray-400 text-sm text-center">
                    Select an agent to view<br />reflexivity metrics
                </p>
            </div>
        );
    }

    const predictionHistory = agent.beliefs.prediction_history;
    const accuratePredictions = predictionHistory.filter(p => p.outcome).length;
    const accuracy = predictionHistory.length > 0
        ? (accuratePredictions / predictionHistory.length) * 100
        : 0;

    return (
        <div className="space-y-4">
            {/* Prediction Accuracy Card */}
            <div className="glass-strong rounded-xl p-5 border border-white/10 card-hover">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center glow-green">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-white">Prediction Accuracy</h4>
                        <p className="text-xs text-gray-400">{accuratePredictions} / {predictionHistory.length} correct</p>
                    </div>
                </div>

                {/* Circular Progress */}
                <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="transform -rotate-90 w-32 h-32">
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="8"
                            fill="none"
                        />
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="url(#gradient-accuracy)"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 56}`}
                            strokeDashoffset={`${2 * Math.PI * 56 * (1 - accuracy / 100)}`}
                            strokeLinecap="round"
                            className="transition-all duration-1000"
                        />
                        <defs>
                            <linearGradient id="gradient-accuracy" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#10b981" />
                                <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-3xl font-bold gradient-text-blue">{accuracy.toFixed(0)}%</div>
                            <div className="text-xs text-gray-500">Accuracy</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Predictions */}
            <div className="glass-strong rounded-xl p-5 border border-white/10">
                <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                    Recent Predictions
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                    {predictionHistory.slice(-5).reverse().map((pred, i) => (
                        <div
                            key={i}
                            className="glass rounded-lg p-3 border border-white/5 card-hover flex items-start gap-3"
                        >
                            <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${pred.outcome
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-red-500/20 text-red-400'
                                }`}>
                                {pred.outcome ? (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm text-gray-300 leading-snug">{pred.prediction}</div>
                                <div className="text-xs text-gray-600 mt-1 font-mono">Tick {pred.tick}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* World Perception */}
            <div className="glass-strong rounded-xl p-5 border border-white/10">
                <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    World Perception
                </h4>
                <div className="space-y-4">
                    {/* Resource Scarcity */}
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-gray-300">Resource Scarcity</span>
                            <span className="text-gray-400 font-semibold">{(agent.beliefs.world_model.resource_scarcity * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-3 bg-gray-900/50 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-500"
                                style={{ width: `${agent.beliefs.world_model.resource_scarcity * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Conflict Level */}
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-gray-300">Conflict Level</span>
                            <span className="text-gray-400 font-semibold">{(agent.beliefs.world_model.conflict_level * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-3 bg-gray-900/50 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full transition-all duration-500"
                                style={{ width: `${agent.beliefs.world_model.conflict_level * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
