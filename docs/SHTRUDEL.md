# Shtrudel — язык музыкальных промптов для Suno

## Что такое Shtrudel

Shtrudel — это структурированный синтаксис для создания детальных музыкальных промптов в Suno AI. Позволяет контролировать темп, инструменты, динамику и структуру трека.

## Базовый синтаксис

### Секции
```shtrudel
[Intro]      # Вступление
[Verse]      # Куплет
[Chorus]     # Припев
[Bridge]     # Бридж
[Build]      # Нарастание
[Drop]       # Кульминация
[Outro]      # Завершение
```

### Директивы (@)
```shtrudel
@tempo(72)                    # BPM
@key(Am)                      # Тональность
@mood(melancholic, dreamy)    # Настроение (можно несколько)
@instruments(piano, strings)  # Инструменты
@dynamics(pp)                 # Громкость: ppp, pp, p, mp, mf, f, ff, fff
@add(drums)                   # Добавить инструмент
@remove(bass)                 # Убрать инструмент
@fade(gentle, 8 bars)         # Затухание
```

### Текстовые описания
После директив можно добавлять поэтические описания — они влияют на "feel" музыки:
```shtrudel
[Intro]
@tempo(60) @instruments(piano)
Soft notes floating in empty space
Morning light through dusty windows
```

---

## Шаблоны под стиль @savemymind

### Шаблон 1: Melancholy (Меланхолия/Созерцание)

Основной стиль для большинства генераций.

```shtrudel
[Intro]
@tempo(68) @key(Dm) @mood(melancholic, introspective)
@instruments(soft piano, ambient reverb pad)
@dynamics(pp, gradually building)

Soft piano notes floating in empty space
Distant echoes of memories
Breath held between heartbeats

[Build]
@tempo(70) @add(subtle strings, low drone)
@dynamics(p, slowly crescendo)

Strings enter like morning fog
Building tension beneath the surface
Weight of unspoken words gathering

[Peak]
@tempo(72) @instruments(full piano, strings, subtle percussion)
@dynamics(mf)

The moment of release
Catharsis through sound
Everything felt, nothing said

[Settle]
@tempo(68) @remove(percussion)
@dynamics(mp to p)

Waves returning to shore
Acceptance settling in
Gentle resolution

[Outro]
@tempo(66) @fade(gentle, 8 bars)
@remove(strings)
@instruments(solo piano, fading reverb)

Return to silence
Only echoes remain
Peace in emptiness
```

**Характеристики:**
- Темп: 66-72 BPM
- Тональность: минорные (Dm, Am, Em)
- Инструменты: фортепиано, струнные, ambient pads
- Длительность: 60-90 секунд

---

### Шаблон 2: Warm (Ностальгия/Тепло)

Для тёплых, ностальгических коллекций фото.

```shtrudel
[Intro]
@tempo(76) @key(G) @mood(nostalgic, warm, gentle)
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
@tempo(78) @instruments(full acoustic arrangement, soft vocal harmonies)
@dynamics(mf, emotional warmth)

The beauty of what was
Lives on in what remains
Gratitude for moments shared

[Bridge]
@tempo(74) @instruments(piano joins, guitar continues)
@dynamics(mp, intimate)

Time moves but memories stay
Golden threads connecting days
Heart remembers what mind forgets

[Outro]
@tempo(74) @fade(warm, 6 bars)
@instruments(guitar solo, ambient wash)
@dynamics(p to pp)

Soft landing into present moment
Holding warmth close
Grateful silence
```

**Характеристики:**
- Темп: 74-78 BPM
- Тональность: мажорные (G, C, D)
- Инструменты: акустическая гитара, мягкий синтезатор, лёгкая перкуссия
- Длительность: 45-75 секунд

---

### Шаблон 3: Minimal (Минимализм/Ambient)

Для максимально минималистичных стилизаций.

```shtrudel
[Intro]
@tempo(60) @key(Am) @mood(minimal, spacious, contemplative)
@instruments(single piano note, vast reverb)
@dynamics(ppp)

One note
Infinite space around it
Breath between sounds

[Movement]
@tempo(62) @add(second piano voice, subtle granular texture)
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
@tempo(60) @instruments(sustained tones, piano resonance)
@dynamics(ppp)

Hovering in emptiness
Weight suspended
Time stretched thin

[Fade]
@tempo(58) @fade(infinite, 12 bars)
@instruments(reverb tail only)
@dynamics(ppp to silence)

Until only silence speaks
And even silence fades
Into something beyond
```

**Характеристики:**
- Темп: 58-62 BPM (очень медленно)
- Тональность: Am, открытые тональности
- Инструменты: одиночные ноты фортепиано, granular synthesis, field recordings
- Длительность: 60-120 секунд

---

### Шаблон 4: Hope (Надежда/Светлая грусть)

Для историй о преодолении, росте.

```shtrudel
[Intro]
@tempo(72) @key(C) @mood(bittersweet, hopeful, ascending)
@instruments(music box, soft strings)
@dynamics(p, delicate)

Light breaking through clouds
Promise of something beautiful
Dawn after long night

[Rise]
@tempo(76) @add(piano, gentle celesta)
@dynamics(mp, building hope)

Step by step toward the light
Wounds becoming wisdom
Strength found in softness

[Bloom]
@tempo(80) @instruments(full ensemble, piano lead, strings swell)
@dynamics(mf, triumphant but gentle)

Transformation complete
Beauty born from struggle
Heart opening wide

[Breathe]
@tempo(76) @remove(strings intensity)
@instruments(piano, single violin, celesta)
@dynamics(mp, peaceful)

Accepting all that was
Embracing all that is
Ready for what comes

[Settle]
@tempo(74) @fade(hopeful, 8 bars)
@instruments(piano, single violin)
@dynamics(p, peaceful resolution)

And so the story continues
With quiet confidence
Light held within
```

**Характеристики:**
- Темп: 72-80 BPM
- Тональность: мажорные с минорными оттенками (C, Am, F)
- Инструменты: музыкальная шкатулка, фортепиано, струнные, челеста
- Длительность: 60-90 секунд

---

### Шаблон 5: Cinematic (Эпик/Кинематографичность)

Для драматичных, насыщенных коллекций.

```shtrudel
[Prelude]
@tempo(54) @key(Em) @mood(epic, anticipation, vastness)
@instruments(low drone, distant brass hint)
@dynamics(pp, tension building)

Before the storm
Gathering of forces
Destiny approaches

[Build]
@tempo(60) @add(percussion buildup, strings crescendo)
@dynamics(p to mf, relentless growth)

Rising from the depths
Power awakening
Unstoppable momentum

[Apex]
@tempo(66) @instruments(full cinematic orchestra, choir)
@dynamics(ff, maximum impact)

The moment of truth
Everything aligned
Universe holding breath

[Resolution]
@tempo(58) @remove(percussion, brass)
@instruments(strings, solo piano, choir hum)
@dynamics(mf to p, noble descent)

Victory earned
Dust settling
New chapter beginning

[Epilogue]
@tempo(52) @fade(majestic, 10 bars)
@instruments(solo cello, ambient space)
@dynamics(p to pp)

Legends written
In the hearts of those who witnessed
Echoes of greatness
```

**Характеристики:**
- Темп: 52-66 BPM (медленный, величественный)
- Тональность: минорные, эпические (Em, Cm, Dm)
- Инструменты: оркестр, хор, дроны, эпическая перкуссия
- Длительность: 75-120 секунд

---

## Формулы расчёта

### Длительность трека

```
total_duration = (photo_count × seconds_per_photo) + intro + outro

Рекомендации:
- 5 фото: 35-45 секунд (6 сек/фото + 5 сек intro/outro)
- 10 фото: 55-70 секунд (5.5 сек/фото + 5-10 сек intro/outro)
- 15 фото: 75-95 секунд (5 сек/фото + 5-10 сек intro/outro)
```

### Структура секций

```
Для 60-секундного трека:
[Intro]  - 8 сек  (13%)
[Build]  - 12 сек (20%)
[Peak]   - 15 сек (25%)
[Settle] - 15 сек (25%)
[Outro]  - 10 сек (17%)
```

### Темп под настроение

| Пресет | BPM Range | Характер |
|--------|-----------|----------|
| Melancholy | 65-72 | Медленный, задумчивый |
| Warm | 74-80 | Умеренный, тёплый |
| Minimal | 58-64 | Очень медленный, статичный |
| Hope | 72-82 | Умеренно-быстрый, восходящий |
| Cinematic | 52-66 | Переменный, драматичный |

---

## Генератор промптов (TypeScript)

```typescript
interface ShtrudelConfig {
  preset: 'melancholy' | 'warm' | 'minimal' | 'hope' | 'cinematic';
  duration: number; // секунды
  photoCount: number;
}

function generateShtrudelPrompt(config: ShtrudelConfig): string {
  const templates = {
    melancholy: getMelancholyTemplate,
    warm: getWarmTemplate,
    minimal: getMinimalTemplate,
    hope: getHopeTemplate,
    cinematic: getCinematicTemplate,
  };
  
  const template = templates[config.preset](config.duration);
  return template;
}
```

См. `lib/shtrudel.ts` для полной реализации.

---

## Советы по использованию

### Для лучших результатов:

1. **Будь конкретным с инструментами** — "soft piano" лучше чем просто "piano"
2. **Используй поэтические описания** — они влияют на эмоциональную окраску
3. **Контролируй динамику** — резкие скачки звучат неестественно
4. **Добавляй постепенно** — @add лучше чем сразу все инструменты
5. **Fade важен** — без него трек обрывается резко

### Избегай:

1. ❌ Слишком много инструментов одновременно
2. ❌ Резких смен темпа (больше 10 BPM)
3. ❌ Очень коротких секций (меньше 4 тактов)
4. ❌ Противоречивых настроений в одной секции
5. ❌ Отсутствия @fade в [Outro]
