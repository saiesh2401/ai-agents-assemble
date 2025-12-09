'use client';

import React from 'react';
import { AgentState } from '@/simulation/models';

interface Props {
    agent: AgentState | null;
}

export default function AgentSidebar({ agent }: Props) {
    if (!agent) {
        return (
            <div className="flex flex-col items-center justify-center h-64 glass rounded-xl border border-white/10 p-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <p className="text-gray-400 text-sm text-center">
                    Select an agent from the colony map<br />to view detailed profile
                </p>
            </div>
        );
    }

    const traits = [
        { name: 'Status Drive', value: agent.traits.status_drive, color: 'from-yellow-500 to-orange-500' },
        { name: 'Coalition', value: agent.traits.coalition_drive, color: 'from-blue-500 to-cyan-500' },
        { name: 'Trust', value: agent.traits.trustworthiness, color: 'from-green-500 to-emerald-500' },
        { name: 'Risk Taking', value: agent.traits.risk_taking, color: 'from-red-500 to-pink-500' },
        { name: 'Aggression', value: agent.traits.aggression, color: 'from-purple-500 to-violet-500' },
        { name: 'Empathy', value: agent.traits.empathy, color: 'from-pink-500 to-rose-500' },
    ];

    return (
        <div className="space-y-4">
            {/* Agent Header Card */}
            <div className="glass-strong rounded-xl p-6 border border-white/10 card-hover relative overflow-hidden">
                {/* Background glow effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>

                <div className="flex items-center gap-4 mb-5 relative z-10">
                    <div className="relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl glow shadow-xl">
                            {agent.id.slice(-2)}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-950 flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-white font-mono">{agent.id}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-blue-400/70">Generation {agent.generation}</span>
                            <span className="text-gray-600">•</span>
                            <span className="text-xs text-purple-400/70">Active</span>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 relative z-10">
                    <div className="glass rounded-xl p-4 border border-green-500/20 card-hover group">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="text-xs text-green-400/70 font-medium">Resources</div>
                        </div>
                        <div className="text-2xl font-bold text-green-400 animate-counter">{agent.resources}</div>
                    </div>
                    <div className="glass rounded-xl p-4 border border-yellow-500/20 card-hover group">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <div className="text-xs text-yellow-400/70 font-medium">Status</div>
                        </div>
                        <div className="text-2xl font-bold text-yellow-400 animate-counter">{agent.status.toFixed(1)}</div>
                    </div>
                </div>
            </div>

            {/* Traits Section */}
            <div className="glass-strong rounded-xl p-5 border border-white/10">
                <h4 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    Personality Traits
                </h4>
                <div className="space-y-4">
                    {traits.map((trait, index) => (
                        <div key={trait.name} className="group animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                            <div className="flex justify-between text-xs mb-2">
                                <span className="text-gray-300 group-hover:text-white transition-colors font-medium">{trait.name}</span>
                                <span className="text-gray-400 font-bold font-mono">{(trait.value * 100).toFixed(0)}%</span>
                            </div>
                            <div className="h-2.5 bg-gray-900/50 rounded-full overflow-hidden relative">
                                <div
                                    className={`h-full bg-gradient-to-r ${trait.color} transition-all duration-700 rounded-full relative`}
                                    style={{ width: `${trait.value * 100}%` }}
                                >
                                    <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Psychology Card */}
            <div className="glass-strong rounded-xl p-5 border border-white/10">
                <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    Psychology Profile
                </h4>
                <div className="space-y-3 text-sm">
                    <div className="glass rounded-lg p-3 border border-purple-500/10">
                        <div className="text-xs text-purple-400/70 mb-1">Primary Goal</div>
                        <div className="text-white font-medium">{agent.psychology.primary_goal.replace(/_/g, ' ')}</div>
                    </div>
                    <div className="glass rounded-lg p-3 border border-blue-500/10">
                        <div className="text-xs text-blue-400/70 mb-1">Strategy</div>
                        <div className="text-white font-medium">{agent.psychology.cooperation_style.replace(/_/g, ' ')}</div>
                    </div>
                </div>
            </div>

            {/* Alliances */}
            {agent.alliances.length > 0 && (
                <div className="glass-strong rounded-xl p-5 border border-white/10">
                    <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        Active Alliances
                        <span className="ml-auto text-xs text-gray-500 font-normal">{agent.alliances.length}</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {agent.alliances.map((allyId) => (
                            <div key={allyId} className="glass px-4 py-2 rounded-xl border border-green-500/30 text-xs text-green-400 font-medium card-hover flex items-center gap-2 font-mono">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                                {allyId}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
