import spells2014 from 'public/spells-2014.json';
import spells2024 from 'public/spells-2024.json';
import { normalizeSpell, type Spell } from '@/store/useSpellStore';
import type { Ruleset } from './classProgression';

const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
const aliases: Record<string, string> = {
    melfsacidarrow: 'acidarrow',
    bigbyshand: 'arcanehand',
    evardsblacktentacles: 'blacktentacles',
    mordenkainensfaithfulhound: 'faithfulhound',
    mordenkainensmagnificentmansion: 'magnificentmansion',
    mordenkainensprivatesanctum: 'privatesanctum',
    ottosirresistibledance: 'irresistibledance',
    tashashideouslaughter: 'hideouslaughter',
    tensersfloatingdisk: 'floatingdisk',
    leomundstinyhut: 'tinyhut',
    drawmijsinstantsummons: 'instantsummons',
};
const index = (spells: typeof spells2014) => new Map(spells.map(spell => [key(spell.name), spell]));
const editions = { '2014': index(spells2014), '2024': index(spells2024) };

export function spellForEdition(spell: Spell, ruleset: Ruleset): Spell {
    if (spell.isCustom) return spell;
    const name = key(spell.name);
    const version = editions[ruleset].get(aliases[name] || name);
    if (!version) return spell;
    const castingTime = version.casting_time;
    const actionType = /bonus/i.test(castingTime) ? 'Bonus Action' : /reaction/i.test(castingTime) ? 'Reaction' : /action/i.test(castingTime) ? 'Action' : 'Minute';
    return normalizeSpell({
        ...spell,
        ...version,
        id: spell.id,
        name: spell.name,
        classes: spell.classes,
        components: version.components.join(', '),
        casting_time: castingTime,
        action_type: actionType,
        description: version.description + (version.higher_level ? '\n\nAt Higher Levels: ' + version.higher_level : ''),
    });
}
