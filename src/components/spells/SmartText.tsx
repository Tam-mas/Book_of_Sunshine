'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import glossaryData from 'public/glossary.json';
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
const terms = glossaryData.flatMap((def: GlossaryDef) => {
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

const termRegex = new RegExp(`\\b(?:${terms.map(t => `(${t.pattern})`).join('|')})\\b`, 'gi');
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

function GlossaryDialog({ term, onClose }: { term: GlossaryDef; onClose: () => void }) {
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
            <p className="text-base leading-relaxed">{term.description}</p>
            <p className="mt-5 border-t border-neutral-700 pt-4 text-sm leading-relaxed text-neutral-400">
                Based on the 2024 rules. Some spells use older rules; check with your DM which edition applies.{' '}
                <a href={sourceFor(term)} target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">Read the official rules on D&amp;D Beyond</a>.
            </p>
        </dialog>,
        document.body,
    );
}

export default function SmartText({ text }: { text: string }) {
    const { showGlossary } = useSpellStore();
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
            {activeTerm && <GlossaryDialog term={activeTerm} onClose={() => setActiveTerm(null)} />}
        </>
    );
}
