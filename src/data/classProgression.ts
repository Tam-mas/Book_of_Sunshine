import progression2024 from './classProgression2024.json';

// D&D 5e Class Progression Data
// Spell slots, cantrips/spells known, and key features per character level (1-20)
// Focused on spellcasting classes: Bard, Cleric, Druid, Paladin, Ranger, Sorcerer, Warlock, Wizard

export type Ruleset = '2014' | '2024';

export type CasterType = 'full' | 'half' | 'warlock';

export interface LevelInfo {
    features: string[];          // Key features gained at this level
    cantripsKnown?: number;      // Total cantrips known at this level
    preparedSpells?: number;
    spellsKnown?: number;        // Total spells known (for "known" casters)
    preparedFormula?: string;    // For "prepared" casters, formula text
    invocationsKnown?: number;   // Warlock invocations
    warlockSlotLevel?: number;   // Pact-magic slot level
    warlockSlotCount?: number;   // Number of warlock slots
}

// Full-caster spell slot table (Bard, Cleric, Druid, Sorcerer, Wizard)
export const FULL_CASTER_SLOTS: number[][] = [
    [2, 0, 0, 0, 0, 0, 0, 0, 0],   // 1
    [3, 0, 0, 0, 0, 0, 0, 0, 0],   // 2
    [4, 2, 0, 0, 0, 0, 0, 0, 0],   // 3
    [4, 3, 0, 0, 0, 0, 0, 0, 0],   // 4
    [4, 3, 2, 0, 0, 0, 0, 0, 0],   // 5
    [4, 3, 3, 0, 0, 0, 0, 0, 0],   // 6
    [4, 3, 3, 1, 0, 0, 0, 0, 0],   // 7
    [4, 3, 3, 2, 0, 0, 0, 0, 0],   // 8
    [4, 3, 3, 3, 1, 0, 0, 0, 0],   // 9
    [4, 3, 3, 3, 2, 0, 0, 0, 0],   // 10
    [4, 3, 3, 3, 2, 1, 0, 0, 0],   // 11
    [4, 3, 3, 3, 2, 1, 0, 0, 0],   // 12
    [4, 3, 3, 3, 2, 1, 1, 0, 0],   // 13
    [4, 3, 3, 3, 2, 1, 1, 0, 0],   // 14
    [4, 3, 3, 3, 2, 1, 1, 1, 0],   // 15
    [4, 3, 3, 3, 2, 1, 1, 1, 0],   // 16
    [4, 3, 3, 3, 2, 1, 1, 1, 1],   // 17
    [4, 3, 3, 3, 3, 1, 1, 1, 1],   // 18
    [4, 3, 3, 3, 3, 2, 1, 1, 1],   // 19
    [4, 3, 3, 3, 3, 2, 2, 1, 1],   // 20
];

// Half-caster spell slot table (Paladin, Ranger)
export const HALF_CASTER_SLOTS: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],   // 1 (Paladin/Ranger have no spells at 1 in 2014 rules; 2024 grants at 1)
    [2, 0, 0, 0, 0, 0, 0, 0, 0],   // 2
    [3, 0, 0, 0, 0, 0, 0, 0, 0],   // 3
    [3, 0, 0, 0, 0, 0, 0, 0, 0],   // 4
    [4, 2, 0, 0, 0, 0, 0, 0, 0],   // 5
    [4, 2, 0, 0, 0, 0, 0, 0, 0],   // 6
    [4, 3, 0, 0, 0, 0, 0, 0, 0],   // 7
    [4, 3, 0, 0, 0, 0, 0, 0, 0],   // 8
    [4, 3, 2, 0, 0, 0, 0, 0, 0],   // 9
    [4, 3, 2, 0, 0, 0, 0, 0, 0],   // 10
    [4, 3, 3, 0, 0, 0, 0, 0, 0],   // 11
    [4, 3, 3, 0, 0, 0, 0, 0, 0],   // 12
    [4, 3, 3, 1, 0, 0, 0, 0, 0],   // 13
    [4, 3, 3, 1, 0, 0, 0, 0, 0],   // 14
    [4, 3, 3, 2, 0, 0, 0, 0, 0],   // 15
    [4, 3, 3, 2, 0, 0, 0, 0, 0],   // 16
    [4, 3, 3, 3, 1, 0, 0, 0, 0],   // 17
    [4, 3, 3, 3, 1, 0, 0, 0, 0],   // 18
    [4, 3, 3, 3, 2, 0, 0, 0, 0],   // 19
    [4, 3, 3, 3, 2, 0, 0, 0, 0],   // 20
];

// Warlock (Pact Magic): all slots are the same level, regain on short rest
// Tuple: [slotCount, slotLevel] at character level (index 0 = lvl 1)
export const WARLOCK_PACT_SLOTS: [number, number][] = [
    [1, 1],   // 1
    [2, 1],   // 2
    [2, 2],   // 3
    [2, 2],   // 4
    [2, 3],   // 5
    [2, 3],   // 6
    [2, 4],   // 7
    [2, 4],   // 8
    [2, 5],   // 9
    [2, 5],   // 10
    [3, 5],   // 11
    [3, 5],   // 12
    [3, 5],   // 13
    [3, 5],   // 14
    [3, 5],   // 15
    [3, 5],   // 16
    [4, 5],   // 17
    [4, 5],   // 18
    [4, 5],   // 19
    [4, 5],   // 20
];

export const PROFICIENCY_BONUS = (level: number): number =>
    Math.ceil(1 + level / 4);

// Per-class, per-level feature & spell-progression details
export const CLASS_PROGRESSION: Record<string, Record<number, LevelInfo>> = {
    Bard: {
        1: { features: ['Bardic Inspiration (d6)', 'Spellcasting'], cantripsKnown: 2, spellsKnown: 4 },
        2: { features: ['Jack of All Trades', 'Song of Rest (d6)'], cantripsKnown: 2, spellsKnown: 5 },
        3: { features: ['Bard College', 'Expertise'], cantripsKnown: 2, spellsKnown: 6 },
        4: { features: ['Ability Score Improvement'], cantripsKnown: 3, spellsKnown: 7 },
        5: { features: ['Bardic Inspiration (d8)', 'Font of Inspiration'], cantripsKnown: 3, spellsKnown: 8 },
        6: { features: ['Countercharm', 'Bard College feature'], cantripsKnown: 3, spellsKnown: 9 },
        7: { features: ['New spell level unlocked (4th)'], cantripsKnown: 3, spellsKnown: 10 },
        8: { features: ['Ability Score Improvement'], cantripsKnown: 3, spellsKnown: 11 },
        9: { features: ['Song of Rest (d8)', 'New spell level unlocked (5th)'], cantripsKnown: 3, spellsKnown: 12 },
        10: { features: ['Bardic Inspiration (d10)', 'Expertise', 'Magical Secrets'], cantripsKnown: 4, spellsKnown: 14 },
        11: { features: ['New spell level unlocked (6th)'], cantripsKnown: 4, spellsKnown: 15 },
        12: { features: ['Ability Score Improvement'], cantripsKnown: 4, spellsKnown: 15 },
        13: { features: ['Song of Rest (d10)', 'New spell level unlocked (7th)'], cantripsKnown: 4, spellsKnown: 16 },
        14: { features: ['Magical Secrets', 'Bard College feature'], cantripsKnown: 4, spellsKnown: 18 },
        15: { features: ['Bardic Inspiration (d12)', 'New spell level unlocked (8th)'], cantripsKnown: 4, spellsKnown: 19 },
        16: { features: ['Ability Score Improvement'], cantripsKnown: 4, spellsKnown: 19 },
        17: { features: ['Song of Rest (d12)', 'New spell level unlocked (9th)'], cantripsKnown: 4, spellsKnown: 20 },
        18: { features: ['Magical Secrets'], cantripsKnown: 4, spellsKnown: 22 },
        19: { features: ['Ability Score Improvement'], cantripsKnown: 4, spellsKnown: 22 },
        20: { features: ['Superior Inspiration'], cantripsKnown: 4, spellsKnown: 22 },
    },
    Cleric: {
        1: { features: ['Spellcasting', 'Divine Domain'], cantripsKnown: 3, preparedFormula: 'WIS mod + Cleric level' },
        2: { features: ['Channel Divinity (1/rest)', 'Divine Domain feature'], cantripsKnown: 3 },
        3: { features: ['New spell level unlocked (2nd)'], cantripsKnown: 3 },
        4: { features: ['Ability Score Improvement'], cantripsKnown: 4 },
        5: { features: ['Destroy Undead (CR 1/2)', 'New spell level unlocked (3rd)'], cantripsKnown: 4 },
        6: { features: ['Channel Divinity (2/rest)', 'Divine Domain feature'], cantripsKnown: 4 },
        7: { features: ['New spell level unlocked (4th)'], cantripsKnown: 4 },
        8: { features: ['Ability Score Improvement', 'Destroy Undead (CR 1)', 'Divine Domain feature'], cantripsKnown: 4 },
        9: { features: ['New spell level unlocked (5th)'], cantripsKnown: 4 },
        10: { features: ['Divine Intervention'], cantripsKnown: 5 },
        11: { features: ['Destroy Undead (CR 2)', 'New spell level unlocked (6th)'], cantripsKnown: 5 },
        12: { features: ['Ability Score Improvement'], cantripsKnown: 5 },
        13: { features: ['New spell level unlocked (7th)'], cantripsKnown: 5 },
        14: { features: ['Destroy Undead (CR 3)'], cantripsKnown: 5 },
        15: { features: ['New spell level unlocked (8th)'], cantripsKnown: 5 },
        16: { features: ['Ability Score Improvement'], cantripsKnown: 5 },
        17: { features: ['Destroy Undead (CR 4)', 'Divine Domain feature', 'New spell level unlocked (9th)'], cantripsKnown: 5 },
        18: { features: ['Channel Divinity (3/rest)'], cantripsKnown: 5 },
        19: { features: ['Ability Score Improvement'], cantripsKnown: 5 },
        20: { features: ['Divine Intervention Improvement (auto succeed)'], cantripsKnown: 5 },
    },
    Druid: {
        1: { features: ['Druidic', 'Spellcasting'], cantripsKnown: 2, preparedFormula: 'WIS mod + Druid level' },
        2: { features: ['Wild Shape', 'Druid Circle'], cantripsKnown: 2 },
        3: { features: ['New spell level unlocked (2nd)'], cantripsKnown: 2 },
        4: { features: ['Wild Shape Improvement', 'Ability Score Improvement'], cantripsKnown: 3 },
        5: { features: ['New spell level unlocked (3rd)'], cantripsKnown: 3 },
        6: { features: ['Druid Circle feature'], cantripsKnown: 3 },
        7: { features: ['New spell level unlocked (4th)'], cantripsKnown: 3 },
        8: { features: ['Wild Shape Improvement', 'Ability Score Improvement'], cantripsKnown: 3 },
        9: { features: ['New spell level unlocked (5th)'], cantripsKnown: 3 },
        10: { features: ['Druid Circle feature'], cantripsKnown: 4 },
        11: { features: ['New spell level unlocked (6th)'], cantripsKnown: 4 },
        12: { features: ['Ability Score Improvement'], cantripsKnown: 4 },
        13: { features: ['New spell level unlocked (7th)'], cantripsKnown: 4 },
        14: { features: ['Druid Circle feature'], cantripsKnown: 4 },
        15: { features: ['New spell level unlocked (8th)'], cantripsKnown: 4 },
        16: { features: ['Ability Score Improvement'], cantripsKnown: 4 },
        17: { features: ['New spell level unlocked (9th)'], cantripsKnown: 4 },
        18: { features: ['Timeless Body', 'Beast Spells'], cantripsKnown: 4 },
        19: { features: ['Ability Score Improvement'], cantripsKnown: 4 },
        20: { features: ['Archdruid'], cantripsKnown: 4 },
    },
    Paladin: {
        1: { features: ['Divine Sense', 'Lay on Hands'] },
        2: { features: ['Fighting Style', 'Spellcasting', 'Divine Smite'], preparedFormula: '½ Paladin level + CHA mod' },
        3: { features: ['Divine Health', 'Sacred Oath'] },
        4: { features: ['Ability Score Improvement'] },
        5: { features: ['Extra Attack', 'New spell level unlocked (2nd)'] },
        6: { features: ['Aura of Protection'] },
        7: { features: ['Sacred Oath feature'] },
        8: { features: ['Ability Score Improvement'] },
        9: { features: ['New spell level unlocked (3rd)'] },
        10: { features: ['Aura of Courage'] },
        11: { features: ['Improved Divine Smite (+1d8 radiant)'] },
        12: { features: ['Ability Score Improvement'] },
        13: { features: ['New spell level unlocked (4th)'] },
        14: { features: ['Cleansing Touch'] },
        15: { features: ['Sacred Oath feature'] },
        16: { features: ['Ability Score Improvement'] },
        17: { features: ['New spell level unlocked (5th)'] },
        18: { features: ['Aura improvements (30 ft radius)'] },
        19: { features: ['Ability Score Improvement'] },
        20: { features: ['Sacred Oath capstone'] },
    },
    Ranger: {
        1: { features: ['Favored Enemy', 'Natural Explorer'] },
        2: { features: ['Fighting Style', 'Spellcasting'], spellsKnown: 2 },
        3: { features: ['Ranger Archetype', 'Primeval Awareness'], spellsKnown: 3 },
        4: { features: ['Ability Score Improvement'], spellsKnown: 3 },
        5: { features: ['Extra Attack', 'New spell level unlocked (2nd)'], spellsKnown: 4 },
        6: { features: ['Favored Enemy and Natural Explorer improvements'], spellsKnown: 4 },
        7: { features: ['Ranger Archetype feature'], spellsKnown: 5 },
        8: { features: ['Ability Score Improvement', "Land's Stride"], spellsKnown: 5 },
        9: { features: ['New spell level unlocked (3rd)'], spellsKnown: 6 },
        10: { features: ['Hide in Plain Sight'], spellsKnown: 6 },
        11: { features: ['Ranger Archetype feature'], spellsKnown: 7 },
        12: { features: ['Ability Score Improvement'], spellsKnown: 7 },
        13: { features: ['New spell level unlocked (4th)'], spellsKnown: 8 },
        14: { features: ['Vanish'], spellsKnown: 8 },
        15: { features: ['Ranger Archetype feature'], spellsKnown: 9 },
        16: { features: ['Ability Score Improvement'], spellsKnown: 9 },
        17: { features: ['New spell level unlocked (5th)'], spellsKnown: 10 },
        18: { features: ['Feral Senses'], spellsKnown: 10 },
        19: { features: ['Ability Score Improvement'], spellsKnown: 11 },
        20: { features: ['Foe Slayer'], spellsKnown: 11 },
    },
    Sorcerer: {
        1: { features: ['Spellcasting', 'Sorcerous Origin'], cantripsKnown: 4, spellsKnown: 2 },
        2: { features: ['Font of Magic (Sorcery Points)'], cantripsKnown: 4, spellsKnown: 3 },
        3: { features: ['Metamagic (2 options)', 'New spell level unlocked (2nd)'], cantripsKnown: 4, spellsKnown: 4 },
        4: { features: ['Ability Score Improvement'], cantripsKnown: 5, spellsKnown: 5 },
        5: { features: ['New spell level unlocked (3rd)'], cantripsKnown: 5, spellsKnown: 6 },
        6: { features: ['Sorcerous Origin feature'], cantripsKnown: 5, spellsKnown: 7 },
        7: { features: ['New spell level unlocked (4th)'], cantripsKnown: 5, spellsKnown: 8 },
        8: { features: ['Ability Score Improvement'], cantripsKnown: 5, spellsKnown: 9 },
        9: { features: ['New spell level unlocked (5th)'], cantripsKnown: 5, spellsKnown: 10 },
        10: { features: ['Metamagic (3 options)'], cantripsKnown: 6, spellsKnown: 11 },
        11: { features: ['New spell level unlocked (6th)'], cantripsKnown: 6, spellsKnown: 12 },
        12: { features: ['Ability Score Improvement'], cantripsKnown: 6, spellsKnown: 12 },
        13: { features: ['New spell level unlocked (7th)'], cantripsKnown: 6, spellsKnown: 13 },
        14: { features: ['Sorcerous Origin feature'], cantripsKnown: 6, spellsKnown: 13 },
        15: { features: ['New spell level unlocked (8th)'], cantripsKnown: 6, spellsKnown: 14 },
        16: { features: ['Ability Score Improvement'], cantripsKnown: 6, spellsKnown: 14 },
        17: { features: ['Metamagic (4 options)', 'New spell level unlocked (9th)'], cantripsKnown: 6, spellsKnown: 15 },
        18: { features: ['Sorcerous Origin feature'], cantripsKnown: 6, spellsKnown: 15 },
        19: { features: ['Ability Score Improvement'], cantripsKnown: 6, spellsKnown: 15 },
        20: { features: ['Sorcerous Restoration (4 points / short rest)'], cantripsKnown: 6, spellsKnown: 15 },
    },
    Warlock: {
        1: { features: ['Otherworldly Patron', 'Pact Magic'], cantripsKnown: 2, spellsKnown: 2, invocationsKnown: 0, warlockSlotCount: 1, warlockSlotLevel: 1 },
        2: { features: ['Eldritch Invocations'], cantripsKnown: 2, spellsKnown: 3, invocationsKnown: 2, warlockSlotCount: 2, warlockSlotLevel: 1 },
        3: { features: ['Pact Boon'], cantripsKnown: 2, spellsKnown: 4, invocationsKnown: 2, warlockSlotCount: 2, warlockSlotLevel: 2 },
        4: { features: ['Ability Score Improvement'], cantripsKnown: 3, spellsKnown: 5, invocationsKnown: 2, warlockSlotCount: 2, warlockSlotLevel: 2 },
        5: { features: ['New invocation slot'], cantripsKnown: 3, spellsKnown: 6, invocationsKnown: 3, warlockSlotCount: 2, warlockSlotLevel: 3 },
        6: { features: ['Otherworldly Patron feature'], cantripsKnown: 3, spellsKnown: 7, invocationsKnown: 3, warlockSlotCount: 2, warlockSlotLevel: 3 },
        7: { features: ['New invocation slot'], cantripsKnown: 3, spellsKnown: 8, invocationsKnown: 4, warlockSlotCount: 2, warlockSlotLevel: 4 },
        8: { features: ['Ability Score Improvement'], cantripsKnown: 3, spellsKnown: 9, invocationsKnown: 4, warlockSlotCount: 2, warlockSlotLevel: 4 },
        9: { features: ['New invocation slot'], cantripsKnown: 3, spellsKnown: 10, invocationsKnown: 5, warlockSlotCount: 2, warlockSlotLevel: 5 },
        10: { features: ['Otherworldly Patron feature'], cantripsKnown: 4, spellsKnown: 10, invocationsKnown: 5, warlockSlotCount: 2, warlockSlotLevel: 5 },
        11: { features: ['Mystic Arcanum (6th level)'], cantripsKnown: 4, spellsKnown: 11, invocationsKnown: 5, warlockSlotCount: 3, warlockSlotLevel: 5 },
        12: { features: ['Ability Score Improvement', 'Invocation slot'], cantripsKnown: 4, spellsKnown: 11, invocationsKnown: 6, warlockSlotCount: 3, warlockSlotLevel: 5 },
        13: { features: ['Mystic Arcanum (7th level)'], cantripsKnown: 4, spellsKnown: 12, invocationsKnown: 6, warlockSlotCount: 3, warlockSlotLevel: 5 },
        14: { features: ['Otherworldly Patron feature'], cantripsKnown: 4, spellsKnown: 12, invocationsKnown: 6, warlockSlotCount: 3, warlockSlotLevel: 5 },
        15: { features: ['Mystic Arcanum (8th level)', 'Invocation slot'], cantripsKnown: 4, spellsKnown: 13, invocationsKnown: 7, warlockSlotCount: 3, warlockSlotLevel: 5 },
        16: { features: ['Ability Score Improvement'], cantripsKnown: 4, spellsKnown: 13, invocationsKnown: 7, warlockSlotCount: 3, warlockSlotLevel: 5 },
        17: { features: ['Mystic Arcanum (9th level)'], cantripsKnown: 4, spellsKnown: 14, invocationsKnown: 7, warlockSlotCount: 4, warlockSlotLevel: 5 },
        18: { features: ['Invocation slot'], cantripsKnown: 4, spellsKnown: 14, invocationsKnown: 8, warlockSlotCount: 4, warlockSlotLevel: 5 },
        19: { features: ['Ability Score Improvement'], cantripsKnown: 4, spellsKnown: 15, invocationsKnown: 8, warlockSlotCount: 4, warlockSlotLevel: 5 },
        20: { features: ['Eldritch Master (regain slots 1/long rest)'], cantripsKnown: 4, spellsKnown: 15, invocationsKnown: 8, warlockSlotCount: 4, warlockSlotLevel: 5 },
    },
    Wizard: {
        1: { features: ['Spellcasting', 'Arcane Recovery', 'Ritual Casting'], cantripsKnown: 3, preparedFormula: 'INT mod + Wizard level' },
        2: { features: ['Arcane Tradition'], cantripsKnown: 3 },
        3: { features: ['New spell level unlocked (2nd)'], cantripsKnown: 3 },
        4: { features: ['Ability Score Improvement'], cantripsKnown: 4 },
        5: { features: ['New spell level unlocked (3rd)'], cantripsKnown: 4 },
        6: { features: ['Arcane Tradition feature'], cantripsKnown: 4 },
        7: { features: ['New spell level unlocked (4th)'], cantripsKnown: 4 },
        8: { features: ['Ability Score Improvement'], cantripsKnown: 4 },
        9: { features: ['New spell level unlocked (5th)'], cantripsKnown: 4 },
        10: { features: ['Arcane Tradition feature'], cantripsKnown: 5 },
        11: { features: ['New spell level unlocked (6th)'], cantripsKnown: 5 },
        12: { features: ['Ability Score Improvement'], cantripsKnown: 5 },
        13: { features: ['New spell level unlocked (7th)'], cantripsKnown: 5 },
        14: { features: ['Arcane Tradition feature'], cantripsKnown: 5 },
        15: { features: ['New spell level unlocked (8th)'], cantripsKnown: 5 },
        16: { features: ['Ability Score Improvement'], cantripsKnown: 5 },
        17: { features: ['New spell level unlocked (9th)'], cantripsKnown: 5 },
        18: { features: ['Spell Mastery (pick a 1st & 2nd level spell, cast at will)'], cantripsKnown: 5 },
        19: { features: ['Ability Score Improvement'], cantripsKnown: 5 },
        20: { features: ['Signature Spells (two 3rd level spells, free once per rest)'], cantripsKnown: 5 },
    },
};

export const CASTER_TYPE: Record<string, CasterType> = {
    Bard: 'full',
    Cleric: 'full',
    Druid: 'full',
    Sorcerer: 'full',
    Wizard: 'full',
    Paladin: 'half',
    Ranger: 'half',
    Warlock: 'warlock',
};

// Helper to get slot array for a class at a given level
export function getSlotsForClass(className: string, level: number, ruleset: Ruleset = '2014'): number[] {
    const type = CASTER_TYPE[className];
    const idx = Math.max(0, Math.min(19, level - 1));
    if (type === 'full') return FULL_CASTER_SLOTS[idx];
    if (type === 'half') return ruleset === '2024' && idx === 0 ? [2, 0, 0, 0, 0, 0, 0, 0, 0] : HALF_CASTER_SLOTS[idx];
    if (type === 'warlock') {
        // Build a 9-slot array with only the pact slot level populated
        const [count, slotLevel] = WARLOCK_PACT_SLOTS[idx];
        const arr = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        if (slotLevel > 0) arr[slotLevel - 1] = count;
        return arr;
    }
    return [0, 0, 0, 0, 0, 0, 0, 0, 0];
}

// Rules data describes base, single-class progression; subclass additions vary.
export function getLevelInfo(className: string, level: number, ruleset: Ruleset): LevelInfo | undefined {
    if (ruleset === '2024') {
        const rows = progression2024[className as keyof typeof progression2024];
        return rows?.[level - 1];
    }
    const info = CLASS_PROGRESSION[className]?.[level];
    if (!info) return undefined;
    const formula = className === 'Cleric' || className === 'Druid' ? `Wisdom modifier + ${className} level (minimum 1)`
        : className === 'Wizard' ? 'Intelligence modifier + Wizard level (minimum 1)'
        : className === 'Paladin' && level >= 2 ? 'Charisma modifier + half Paladin level, rounded down (minimum 1)'
        : undefined;
    return { ...info, preparedFormula: formula };
}

export function describeLevelUp(className: string, fromLevel: number, toLevel: number, ruleset: Ruleset = '2014'): string[] {
    const changes: string[] = [];
    for (let level = fromLevel + 1; level <= Math.min(toLevel, 20); level++) {
        const prev = getLevelInfo(className, level - 1, ruleset);
        const next = getLevelInfo(className, level, ruleset);
        if (!next) continue;
        const entries: string[] = [...next.features];
        if (PROFICIENCY_BONUS(level) > PROFICIENCY_BONUS(level - 1)) entries.push(`Proficiency bonus increases to +${PROFICIENCY_BONUS(level)}.`);
        if (className === 'Wizard') entries.push('Add two Wizard spells to your spellbook.');
        if ((next.cantripsKnown ?? 0) > (prev?.cantripsKnown ?? 0)) entries.push(`Cantrips known: ${next.cantripsKnown} total.`);
        if ((next.spellsKnown ?? 0) > (prev?.spellsKnown ?? 0)) entries.push(`Spells known: ${next.spellsKnown} total.`);
        if ((next.preparedSpells ?? 0) > (prev?.preparedSpells ?? 0)) entries.push(`Prepared spells: ${next.preparedSpells} total (before extra spells from features).`);
        if ((next.invocationsKnown ?? 0) > (prev?.invocationsKnown ?? 0)) entries.push(`Eldritch Invocations: ${next.invocationsKnown} total.`);
        const oldSlots = getSlotsForClass(className, level - 1, ruleset);
        const newSlots = getSlotsForClass(className, level, ruleset);
        if (className === 'Warlock' && oldSlots.findIndex(Boolean) !== newSlots.findIndex(Boolean)) {
            entries.push(`Pact Magic slots become level ${newSlots.findIndex(Boolean) + 1}; they replace your lower-level Pact slots.`);
        } else {
            newSlots.forEach((count, i) => { if (count > oldSlots[i]) entries.push(`Level ${i + 1} spell slots: ${count} total.`); });
        }
        changes.push(`Level ${level}: ${entries.length ? entries.join(' · ') : 'No new base class features listed.'}`);
    }
    return changes;
}
