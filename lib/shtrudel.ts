import type { PresetId } from '@/types';

/**
 * Генератор Shtrudel промптов для Suno AI
 *
 * Shtrudel — структурированный синтаксис для музыкальных промптов
 * Документация: docs/SHTRUDEL.md
 */

// ============================================
// Типы
// ============================================

export interface ShtrudelConfig {
  preset: PresetId;
  duration: number; // секунды
  photoCount: number;
}

export interface ShtrudelSection {
  name: string;
  duration: number; // в барах или секундах
  directives: string[];
  lyrics: string[];
}

// ============================================
// Шаблоны по пресетам
// ============================================

const TEMPLATES: Record<PresetId, (duration: number) => string> = {
  melancholy: getMelancholyTemplate,
  warm: getWarmTemplate,
  minimal: getMinimalTemplate,
  hope: getHopeTemplate,
  cinematic: getCinematicTemplate,
};

// ============================================
// Генератор промптов
// ============================================

/**
 * Генерирует полный Shtrudel промпт для Suno
 */
export function generateShtrudelPrompt(config: ShtrudelConfig): string {
  const templateFn = TEMPLATES[config.preset];
  return templateFn(config.duration);
}

/**
 * Вычисляет оптимальную структуру трека
 */
export function calculateTrackStructure(
  duration: number
): { section: string; duration: number }[] {
  if (duration <= 30) {
    return [
      { section: 'Intro', duration: 6 },
      { section: 'Main', duration: 18 },
      { section: 'Outro', duration: 6 },
    ];
  }

  if (duration <= 60) {
    return [
      { section: 'Intro', duration: 8 },
      { section: 'Build', duration: 15 },
      { section: 'Peak', duration: 20 },
      { section: 'Settle', duration: 10 },
      { section: 'Outro', duration: 7 },
    ];
  }

  // > 60 секунд
  return [
    { section: 'Intro', duration: 10 },
    { section: 'Build', duration: 18 },
    { section: 'Peak', duration: 25 },
    { section: 'Breathe', duration: 15 },
    { section: 'Return', duration: 15 },
    { section: 'Outro', duration: duration - 83 },
  ];
}

// ============================================
// Шаблоны
// ============================================

function getMelancholyTemplate(duration: number): string {
  const tempo = duration > 60 ? 66 : 68;

  return `[Intro]
@tempo(${tempo}) @key(Dm) @mood(melancholic, introspective)
@instruments(soft piano, ambient reverb pad)
@dynamics(pp, gradually building)

Soft piano notes floating in empty space
Distant echoes of memories
Breath held between heartbeats

[Build]
@tempo(${tempo + 2}) @add(subtle strings, low drone)
@dynamics(p, slowly crescendo)

Strings enter like morning fog
Building tension beneath the surface
Weight of unspoken words gathering

[Peak]
@tempo(${tempo + 4}) @instruments(full piano, strings, subtle percussion)
@dynamics(mf)

The moment of release
Catharsis through sound
Everything felt, nothing said

[Settle]
@tempo(${tempo}) @remove(percussion)
@dynamics(mp to p)

Waves returning to shore
Acceptance settling in
Gentle resolution

[Outro]
@tempo(${tempo - 2}) @fade(gentle, 8 bars)
@remove(strings)
@instruments(solo piano, fading reverb)

Return to silence
Only echoes remain
Peace in emptiness`;
}

function getWarmTemplate(duration: number): string {
  const tempo = duration > 60 ? 74 : 76;

  return `[Intro]
@tempo(${tempo}) @key(G) @mood(nostalgic, warm, gentle)
@instruments(acoustic guitar fingerpicking, soft synth pad)
@dynamics(p)

Warm golden light through old photographs
Gentle memories awakening
Dust particles dancing in sunbeams

[Verse]
@add(subtle bass, light shaker)
@dynamics(mp)

Stories told through faded images
Each frame a chapter of the heart
Laughter echoes through the years

[Chorus]
@tempo(${tempo + 2}) @instruments(full acoustic arrangement, soft vocal harmonies)
@dynamics(mf, emotional warmth)

The beauty of what was
Lives on in what remains
Gratitude for moments shared

[Bridge]
@tempo(${tempo - 2}) @instruments(piano joins, guitar continues)
@dynamics(mp, intimate)

Time moves but memories stay
Golden threads connecting days
Heart remembers what mind forgets

[Outro]
@tempo(${tempo}) @fade(warm, 6 bars)
@instruments(guitar solo, ambient wash)
@dynamics(p to pp)

Soft landing into present moment
Holding warmth close
Grateful silence`;
}

function getMinimalTemplate(duration: number): string {
  const tempo = duration > 60 ? 58 : 60;

  return `[Intro]
@tempo(${tempo}) @key(Am) @mood(minimal, spacious, contemplative)
@instruments(single piano note, vast reverb)
@dynamics(ppp)

One note
Infinite space around it
Breath between sounds

[Movement]
@tempo(${tempo + 2}) @add(second piano voice, subtle granular texture)
@dynamics(pp, almost static)

Dialogue between silence and sound
Breathing room for thoughts
Stillness that speaks

[Drift]
@instruments(piano, granular atmosphere, distant field recordings)
@dynamics(pp)

Dissolving boundaries
Between music and atmosphere
Between presence and absence

[Float]
@tempo(${tempo}) @instruments(sustained tones, piano resonance)
@dynamics(ppp)

Hovering in emptiness
Weight suspended
Time stretched thin

[Fade]
@tempo(${tempo - 2}) @fade(infinite, 12 bars)
@instruments(reverb tail only)
@dynamics(ppp to silence)

Until only silence speaks
And even silence fades
Into something beyond`;
}

function getHopeTemplate(duration: number): string {
  const tempo = duration > 60 ? 72 : 74;

  return `[Intro]
@tempo(${tempo}) @key(C) @mood(bittersweet, hopeful, ascending)
@instruments(music box, soft strings)
@dynamics(p, delicate)

Light breaking through clouds
Promise of something beautiful
Dawn after long night

[Rise]
@tempo(${tempo + 4}) @add(piano, gentle celesta)
@dynamics(mp, building hope)

Step by step toward the light
Wounds becoming wisdom
Strength found in softness

[Bloom]
@tempo(${tempo + 8}) @instruments(full ensemble, piano lead, strings swell)
@dynamics(mf, triumphant but gentle)

Transformation complete
Beauty born from struggle
Heart opening wide

[Breathe]
@tempo(${tempo + 4}) @remove(strings intensity)
@instruments(piano, single violin, celesta)
@dynamics(mp, peaceful)

Accepting all that was
Embracing all that is
Ready for what comes

[Settle]
@tempo(${tempo + 2}) @fade(hopeful, 8 bars)
@instruments(piano, single violin)
@dynamics(p, peaceful resolution)

And so the story continues
With quiet confidence
Light held within`;
}

function getCinematicTemplate(duration: number): string {
  const baseTempo = duration > 60 ? 52 : 54;

  return `[Prelude]
@tempo(${baseTempo}) @key(Em) @mood(epic, anticipation, vastness)
@instruments(low drone, distant brass hint)
@dynamics(pp, tension building)

Before the storm
Gathering of forces
Destiny approaches

[Build]
@tempo(${baseTempo + 6}) @add(percussion buildup, strings crescendo)
@dynamics(p to mf, relentless growth)

Rising from the depths
Power awakening
Unstoppable momentum

[Apex]
@tempo(${baseTempo + 12}) @instruments(full cinematic orchestra, choir)
@dynamics(ff, maximum impact)

The moment of truth
Everything aligned
Universe holding breath

[Resolution]
@tempo(${baseTempo + 4}) @remove(percussion, brass)
@instruments(strings, solo piano, choir hum)
@dynamics(mf to p, noble descent)

Victory earned
Dust settling
New chapter beginning

[Epilogue]
@tempo(${baseTempo - 2}) @fade(majestic, 10 bars)
@instruments(solo cello, ambient space)
@dynamics(p to pp)

Legends written
In the hearts of those who witnessed
Echoes of greatness`;
}

// ============================================
// Утилиты
// ============================================

/**
 * Парсит Shtrudel промпт для анализа
 */
export function parseShtrudel(prompt: string): ShtrudelSection[] {
  const sections: ShtrudelSection[] = [];
  const sectionRegex = /\[(\w+)\]([\s\S]*?)(?=\[|$)/g;

  let match;
  while ((match = sectionRegex.exec(prompt)) !== null) {
    const name = match[1];
    const content = match[2].trim();

    const lines = content.split('\n').filter((l) => l.trim());
    const directives = lines.filter((l) => l.trim().startsWith('@'));
    const lyrics = lines.filter((l) => !l.trim().startsWith('@') && l.trim());

    sections.push({
      name,
      duration: 0, // TODO: вычислить из директив
      directives,
      lyrics,
    });
  }

  return sections;
}

/**
 * Извлекает темп из промпта
 */
export function extractTempo(prompt: string): number | null {
  const match = prompt.match(/@tempo\((\d+)\)/);
  return match ? parseInt(match[1]) : null;
}

/**
 * Извлекает тональность из промпта
 */
export function extractKey(prompt: string): string | null {
  const match = prompt.match(/@key\((\w+)\)/);
  return match ? match[1] : null;
}
