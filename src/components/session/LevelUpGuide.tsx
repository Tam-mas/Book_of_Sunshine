'use client';

import { useState } from 'react';
import { useSpellStore } from '@/store/useSpellStore';
import { CASTER_TYPE, describeLevelUp, getLevelInfo, getSlotsForClass, PROFICIENCY_BONUS, type Ruleset } from '@/data/classProgression';
import { Sparkles } from 'lucide-react';

const inputClass = 'rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-200 focus:outline-2 focus:outline-amber-400';

export default function LevelUpGuide() {
    const { profiles, activeProfileId, setCharacterClass, setRuleset } = useSpellStore();
    const [preview, setPreview] = useState<number | null>(null);
    const [expanded, setExpanded] = useState(false);
    const profile = profiles[activeProfileId];
    if (!profile) return null;
    const className = profile.characterClass || '';
    const ruleset = profile.ruleset || '2014';
    const level = profile.characterLevel || 20;
    const target = level < 20 ? (preview && preview > level && preview <= 20 ? preview : level + 1) : null;
    const info = getLevelInfo(className, level, ruleset);
    const slots = getSlotsForClass(className, level, ruleset);
    const source = ruleset === '2014' ? 'https://www.dndbeyond.com/sources/dnd/basic-rules-2014/classes' : 'https://www.dndbeyond.com/sources/dnd/br-2024/character-classes';

    return (
        <section className="mb-8 rounded-xl border border-neutral-700/50 bg-neutral-800/80 p-5 shadow-lg" aria-labelledby="level-up-title">
            <div className="mb-4 flex items-center gap-2"><Sparkles className="h-5 w-5 text-amber-500" /><h2 id="level-up-title" className="font-serif text-xl font-bold text-amber-500">Level Up Guide</h2></div>
            <div className="mb-4 flex flex-wrap gap-4">
                <label className="flex flex-col gap-1 text-xs font-semibold text-neutral-400">Rules edition
                    <select className={inputClass} value={ruleset} onChange={e => { setRuleset(e.target.value as Ruleset); setPreview(null); }}>
                        <option value="2014">2014 rules</option><option value="2024">2024 rules</option>
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-xs font-semibold text-neutral-400">Character class
                    <select className={inputClass} value={className} onChange={e => { setCharacterClass(e.target.value); setPreview(null); }}>
                        <option value="">Select a class</option>
                        {Object.keys(CASTER_TYPE).sort().map(name => <option key={name} value={name}>{name}</option>)}
                    </select>
                </label>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-neutral-400">For single-class characters. Subclasses, feats, optional rules, ability scores and other features can change these totals. Check your character sheet and the <a className="text-amber-400 underline" href={source} target="_blank" rel="noopener noreferrer">official {ruleset} class rules</a>. This selection changes the guide and slot tracker; it does not change spell descriptions or glossary rules.</p>
            {!info ? <p className="text-sm text-neutral-400">Choose a spellcasting class to see its progression and spell slots. Use the level selector in Spell Slots to set your current level.</p> : <>
                <div className="mb-4 rounded-lg border border-neutral-700/50 bg-neutral-900/60 p-4">
                    <h3 className="mb-2 text-sm font-semibold text-amber-400">{className} · Level {level}</h3>
                    <p className="text-sm text-neutral-300">Proficiency bonus: +{PROFICIENCY_BONUS(level)}{info.cantripsKnown !== undefined && ` · Cantrips: ${info.cantripsKnown}`}{info.spellsKnown !== undefined && ` · Spells known: ${info.spellsKnown}`}{info.preparedSpells !== undefined && ` · Prepared spells: ${info.preparedSpells}`}{info.invocationsKnown !== undefined && ` · Invocations: ${info.invocationsKnown}`}</p>
                    {info.preparedFormula && <p className="mt-2 text-sm text-neutral-300">Prepared spells: {info.preparedFormula}</p>}
                    {info.features.length > 0 && <p className="mt-2 text-sm text-neutral-400">Features gained at this level: {info.features.join(' · ')}</p>}
                    <p className="mt-2 text-sm text-neutral-400">{className === 'Warlock' ? 'Pact Magic slots' : 'Spell slots'}: {slots.some(Boolean) ? slots.map((n, i) => n ? `${n} × level ${i + 1}` : '').filter(Boolean).join(', ') : 'None'}</p>
                </div>
                {target ? <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                    <label className="flex flex-wrap items-center gap-3 text-sm text-amber-400">Preview progression to
                        <select className={inputClass} value={target} onChange={e => setPreview(Number(e.target.value))}>
                            {Array.from({ length: 20 - level }, (_, i) => level + i + 1).map(n => <option key={n} value={n}>Level {n}</option>)}
                        </select>
                    </label>
                    <ul className="mt-3 space-y-3 text-sm leading-relaxed text-neutral-200">{describeLevelUp(className, level, target, ruleset).map((change, i) => <li key={i}>{change}</li>)}</ul>
                </div> : <p className="text-sm text-neutral-400">Your character is at level 20.</p>}
                <button type="button" aria-expanded={expanded} className="mt-4 text-sm text-amber-400 underline" onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide' : 'Show'} full class progression</button>
                {expanded && <ol className="mt-3 max-h-96 space-y-2 overflow-y-auto text-sm text-neutral-300">{Array.from({length: 20}, (_, i) => i + 1).map(n => {const row = getLevelInfo(className, n, ruleset); return <li key={n} className="rounded bg-neutral-900/60 p-3"><strong className="text-amber-400">Level {n}{n === level ? ' (current)' : ''}:</strong> {row?.features.join(' · ') || 'No new base class features listed'}</li>;})}</ol>}
            </>}
        </section>
    );
}
