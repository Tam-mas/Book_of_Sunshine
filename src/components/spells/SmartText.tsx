'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import glossaryData from 'public/glossary.json';
import conditions2014 from 'public/conditions-2014.json';
import { useSpellStore } from '@/store/useSpellStore';
import { X } from 'lucide-react';

interface GlossaryDef {
    name: string;
    description: string;
    category: string;
}

const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Weapon properties and masteries have ordinary meanings in spell text (for example,
// "light" and "slow"). Only match them when the surrounding text identifies the rule.
const overrides2014: Record<string, string> = {
    'Heavy': 'Small creatures have disadvantage on attack rolls with heavy weapons.',
    'Light': 'A light weapon is small and easy to handle, making it ideal for use when fighting with two weapons. When you take the Attack action and attack with a light melee weapon in one hand, you can use a bonus action to attack with a different light melee weapon in the other hand. You do not add your ability modifier to the bonus attack’s damage unless that modifier is negative.',
    'Ammunition': 'You can use a weapon with the ammunition property to make a ranged attack only if you have ammunition. Each attack expends one piece. Drawing the ammunition is part of the attack. At the end of the battle, you can recover half your expended ammunition by taking a minute to search the battlefield.',
    'Thrown': 'If a weapon has the thrown property, you can throw the weapon to make a ranged attack. If it is a melee weapon, use the same ability modifier for the attack and damage rolls that you would use for a melee attack with it.',
    'Action': 'On your turn you can take one action, such as Attack, Cast a Spell, Dash, Disengage, Dodge, Help, Hide, Ready, Search, or Use an Object.',
    'Opportunity Attack': 'You can make an opportunity attack when a hostile creature that you can see moves out of your reach. Use your reaction to make one melee attack against the provoking creature, immediately before it leaves your reach. Teleportation and movement that does not use its movement, action, or reaction do not provoke this attack.',
};
const conditionByName = new Map(conditions2014.map(condition => [condition.name, condition]));
const definitions2014 = glossaryData.filter(def => def.category !== 'Weapon Mastery').map(def =>
    conditionByName.get(def.name) || { ...def, description: overrides2014[def.name] || def.description }
);

const makeTerms = (definitions: GlossaryDef[]) => definitions.flatMap((def: GlossaryDef) => {
    const name = escapeRegex(def.name);
    if (def.category === 'Weapon Property') {
        return [{ pattern: `${name}(?=\\s+(?:weapon|property))`, def }];
    }
    if (def.category === 'Weapon Mastery') {
        return [{ pattern: `${name}(?=\\s+(?:mastery|property))`, def }];
    }
    if (def.category === 'Damage Type') {
        return [{ pattern: `${name}(?=\\s+damage\\b)`, def }];
    }
    const plurals: Record<string, string> = {
        'Action': 'actions?', 'Bonus Action': 'bonus actions?', 'Reaction': 'reactions?',
        'Opportunity Attack': 'opportunity attacks?', 'Saving Throw': 'saving throws?',
        'Ability Check': 'ability checks?', 'Attack Roll': 'attack rolls?',
        'Spell Attack': 'spell attacks?', 'Spell Slot': 'spell slots?',
    };
    return [{ pattern: plurals[def.name] || name, def }];
}).sort((a, b) => b.pattern.length - a.pattern.length);

const editionTerms = { '2014': makeTerms(definitions2014), '2024': makeTerms(glossaryData) };
const editionRegex = Object.fromEntries(Object.entries(editionTerms).map(([edition, terms]) =>
    [edition, new RegExp(`\\b(?:${terms.map(t => `(${t.pattern})`).join('|')})\\b`, 'gi')]
)) as Record<'2014' | '2024', RegExp>;
const rulesUrl = 'https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary';
const equipmentUrl = 'https://www.dndbeyond.com/sources/dnd/br-2024/equipment';
const playingUrl = 'https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game';
const spellsUrl = 'https://www.dndbeyond.com/sources/dnd/br-2024/spells';

function sourceFor(def: GlossaryDef) {
    if (def.category === 'Weapon Property' || def.category === 'Weapon Mastery') return equipmentUrl;
    if (def.category === 'Spellcasting') return spellsUrl;
    if (['Ability Score', 'Skill', 'Damage Type'].includes(def.category)) return playingUrl;
    return rulesUrl;
}

function GlossaryDialog({ term, ruleset, onClose }: { term: GlossaryDef; ruleset: '2014' | '2024'; onClose: () => void }) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    return createPortal(
        <dialog
            ref={ref}
            aria-labelledby="glossary-title"
            onCancel={(event) => { event.preventDefault(); onClose(); }}
            onClick={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
            }}
            className="m-auto w-[calc(100%-2rem)] max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-neutral-700 bg-neutral-900 p-6 text-neutral-300 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
            <button type="button" autoFocus onClick={onClose} aria-label="Close explanation" className="absolute right-4 top-4 rounded-full p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400">
                <X size={20} />
            </button>
            <h3 id="glossary-title" className="pr-10 font-serif text-2xl font-bold tracking-wide text-amber-500">{term.name}</h3>
            <p className="mb-4 mt-1 text-xs uppercase tracking-widest text-neutral-500">{term.category}</p>
            <p className="whitespace-pre-line text-base leading-relaxed">{term.description}</p>
            <p className="mt-5 border-t border-neutral-700 pt-4 text-sm leading-relaxed text-neutral-400">
                <a href={ruleset === '2014' ? 'https://www.dndbeyond.com/sources/dnd/basic-rules-2014' : sourceFor(term)} target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Read the official rules on D&amp;D Beyond</a>.
            </p>
        </dialog>,
        document.body,
    );
}

export default function SmartText({ text }: { text: string }) {
    const { showGlossary, profiles, activeProfileId } = useSpellStore();
    const ruleset = profiles[activeProfileId]?.ruleset || '2014';
    const terms = editionTerms[ruleset];
    const termRegex = editionRegex[ruleset];
    const [activeTerm, setActiveTerm] = useState<GlossaryDef | null>(null);

    const renderTerms = (str: string) => {
        if (!showGlossary) return str;
        const nodes: React.ReactNode[] = [];
        let last = 0;
        for (const match of str.matchAll(termRegex)) {
            const index = match.index;
            const defIndex = match.slice(1).findIndex(Boolean);
            nodes.push(str.slice(last, index));
            nodes.push(
                <button key={`${index}-${match[0]}`} type="button" onClick={() => setActiveTerm(terms[defIndex].def)} className="inline cursor-pointer border-b border-dotted border-amber-500/70 text-left text-amber-500 hover:border-amber-400 hover:text-amber-400 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-amber-400">
                    {match[0]}
                </button>,
            );
            last = index + match[0].length;
        }
        nodes.push(str.slice(last));
        return nodes;
    };

    return (
        <>
            <div className="space-y-3">
                {text.split('\n').filter(Boolean).map((paragraph, i) => (
                    <p key={i}>{paragraph.split(/(\*\*.*?\*\*)/g).map((part, j) =>
                        part.startsWith('**') && part.endsWith('**')
                            ? <strong key={j} className="font-bold text-neutral-200">{renderTerms(part.slice(2, -2))}</strong>
                            : <span key={j}>{renderTerms(part)}</span>,
                    )}</p>
                ))}
            </div>
            {activeTerm && <GlossaryDialog term={activeTerm} ruleset={ruleset} onClose={() => setActiveTerm(null)} />}
        </>
    );
}
