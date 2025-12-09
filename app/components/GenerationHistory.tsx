'use client';

import React from 'react';

interface Props {
    generations: {
        generation: number;
        avgFitness: number;
        population: number;
    }[];
}

export default function GenerationHistory({ generations }: Props) {
    if (generations.length === 0) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-3">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto">
                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <p className="text-gray-400 text-sm font-medium">No generation history yet</p>
                    <p className="text-gray-600 text-xs">Run simulations to see evolution trends</p>
                </div>
            </div>
        );
    }

    const maxFitness = Math.max(...generations.map(g => g.avgFitness), 1);
    const maxPop = Math.max(...generations.map(g => g.population), 1);

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center glow">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-white">Evolution Timeline</h3>
                        <p className="text-xs text-gray-500">{generations.length} generation{generations.length !== 1 ? 's' : ''} tracked</p>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-gradient-to-r from-blue-600 to-cyan-400"></div>
                        <span className="text-xs text-gray-400">Fitness</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-gradient-to-r from-purple-600 to-pink-400"></div>
                        <span className="text-xs text-gray-400">Population</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-8">
                {/* Fitness Chart */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="text-sm font-bold text-blue-400">Average Fitness</div>
                        <div className="text-xs text-gray-500 font-mono">{maxFitness.toFixed(1)} max</div>
                    </div>
                    <div className="flex items-end gap-2 h-32 bg-gradient-to-t from-blue-950/30 to-transparent rounded-xl p-3 border border-blue-500/10">
                        {generations.map((gen, i) => (
                            <div
                                key={i}
                                className="group relative flex-1 bg-gradient-to-t from-blue-600 via-blue-500 to-cyan-400 rounded-t-lg transition-all hover:opacity-80 cursor-pointer animate-slide-up shadow-lg shadow-blue-500/20"
                                style={{
                                    height: `${(gen.avgFitness / maxFitness) * 100}%`,
                                    animationDelay: `${i * 50}ms`
                                }}
                            >
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    <div className="glass-strong px-3 py-2 rounded-lg border border-blue-500/30 shadow-xl">
                                        <div className="text-blue-400 font-bold text-sm">{gen.avgFitness.toFixed(2)}</div>
                                        <div className="text-gray-400 text-[10px] font-mono">Gen {gen.generation}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Population Chart */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="text-sm font-bold text-purple-400">Population Size</div>
                        <div className="text-xs text-gray-500 font-mono">{maxPop} agents</div>
                    </div>
                    <div className="flex items-end gap-2 h-32 bg-gradient-to-t from-purple-950/30 to-transparent rounded-xl p-3 border border-purple-500/10">
                        {generations.map((gen, i) => (
                            <div
                                key={i}
                                className="group relative flex-1 bg-gradient-to-t from-purple-600 via-purple-500 to-pink-400 rounded-t-lg transition-all hover:opacity-80 cursor-pointer animate-slide-up shadow-lg shadow-purple-500/20"
                                style={{
                                    height: `${(gen.population / maxPop) * 100}%`,
                                    animationDelay: `${i * 50}ms`
                                }}
                            >
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                    <div className="glass-strong px-3 py-2 rounded-lg border border-purple-500/30 shadow-xl">
                                        <div className="text-purple-400 font-bold text-sm">{gen.population}</div>
                                        <div className="text-gray-400 text-[10px] font-mono">Gen {gen.generation}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
