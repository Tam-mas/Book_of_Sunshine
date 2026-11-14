'use client';

import { useSpellStore } from '@/store/useSpellStore';
import { RotateCcw } from 'lucide-react';
import { FULL_CASTER_SLOTS, getSlotsForClass } from '@/data/classProgression';

export default function SpellSlotTracker() {
    const { profiles, activeProfileId, toggleSpellSlot, resetSpellSlots, setCharacterLevel } = useSpellStore();

    const activeProfile = profiles[activeProfileId];

    // Use a client hydration check to ensure the server mismatch does not happen
    if (!activeProfile || !activeProfile.spellSlots) return null;

    const { spellSlots, characterLevel } = activeProfile;
    const className = activeProfile.characterClass || '';
    const ruleset = activeProfile.ruleset || '2014';
    const maxSlots = className ? getSlotsForClass(className, characterLevel || 20, ruleset) : FULL_CASTER_SLOTS[(characterLevel || 20) - 1];

    return (
        <div className="bg-neutral-800/80 p-5 rounded-xl border border-neutral-700/50 shadow-lg mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                    <h2 className="text-xl font-bold text-amber-500 font-serif">Spell Slots</h2>
                    <select
                        value={characterLevel || 20}
                        onChange={(e) => setCharacterLevel(parseInt(e.target.value))}
                        className="bg-neutral-900 text-amber-500 border border-neutral-700 rounded-lg px-2 py-1 text-sm outline-none focus:border-amber-500/50 cursor-pointer"
                    >
                        {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
                            <option key={lvl} value={lvl}>Level {lvl}</option>
                        ))}
                    </select>
                </div>
                <button
                    onClick={resetSpellSlots}
                    className="flex justify-center items-center gap-2 text-sm text-neutral-400 hover:text-amber-400 transition-colors bg-neutral-900/50 px-3 py-1.5 rounded-lg"
                >
                    <RotateCcw className="w-4 h-4" />
                    <span>{className === 'Warlock' ? 'Short or Long Rest' : 'Long Rest'}</span>
                </button>
            </div>

            {!className && <p className="mb-3 text-sm text-neutral-400">Showing the original full-caster slots. Choose a character class in the Level Up Guide for class-specific slots. Your saved slots are kept.</p>}
            {className && !maxSlots.some(Boolean) && <p className="mb-3 text-sm text-neutral-400">This class has no spell slots at this level.</p>}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                {Array.from({ length: 9 }, (_, i) => i + 1).map((numLevel) => {
                    const slots = spellSlots[numLevel] || [];
                    const maxSlotsForLevel = maxSlots[numLevel - 1] || 0;

                    if (maxSlotsForLevel === 0) return null;

                    const displaySlots = Array.from({ length: maxSlotsForLevel }, (_, index) => slots[index] ?? false);

                    return (
                        <div key={numLevel} className="flex items-center justify-between border-b border-neutral-700/50 pb-2 last:border-0 lg:border-none lg:pb-0">
                            <span className="text-neutral-300 font-medium text-sm whitespace-nowrap pr-2">Level {numLevel}</span>
                            <div className="flex gap-2">
                                {displaySlots.map((isUsed, index) => (
                                    <button
                                        key={index}
                                        onClick={() => toggleSpellSlot(numLevel, index)}
                                        aria-label={`Toggle level ${numLevel} spell slot`}
                                        className={`w-6 h-6 rounded-md border-2 transition-all ${isUsed
                                            ? 'bg-neutral-600 border-neutral-500' // Used (dimmed)
                                            : 'bg-amber-500/20 border-amber-500 hover:bg-amber-500/40' // Available
                                            }`}
                                    >
                                        {isUsed && (
                                            <svg className="w-full h-full text-neutral-400 p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
