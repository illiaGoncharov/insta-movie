# Гайд по стилям

## Референс: @savemymind

Instagram: https://instagram.com/savemymind

### Визуальный анализ

#### Техника рисования

- **Линии:** Тонкие, деликатные, часто незамкнутые. Создают ощущение наброска, недосказанности
- **Штриховка:** Минимальная, используется для создания объёма в ключевых местах
- **Текстуры:** Практически отсутствуют. Чистые поверхности, акцент на контуре
- **Negative space:** Основа стиля. 60-70% пространства остаётся пустым

#### Цветовая палитра

- **Преобладает монохром:** чёрные линии на белом/кремовом фоне
- **Редкие акценты:** приглушённый красный, пыльный синий
- **Контраст:** Низкий-средний, мягкие переходы
- **Атмосфера:** Выцветшие страницы старой книги

#### Композиция

- **Расположение:** Фигуры часто смещены от центра, "дышащие" края
- **Фокус:** Одна-две фигуры, редко сложные сцены
- **Масштаб:** Фигуры занимают 30-50% пространства
- **Баланс:** Асимметричный, но уравновешенный пустотой

#### Атмосфера и эмоции

- Меланхолия без депрессивности
- Созерцательное одиночество
- Ностальгия по невозвратному
- Интимность, тихие моменты
- Принятие уязвимости

#### Фирменные приёмы

1. Фигуры со спины или в профиль (избегание прямого взгляда)
2. Руки как главный выразительный элемент
3. Парящие/отделённые элементы тела
4. Два человека как единое целое
5. Природные метафоры (птицы, растения, вода)

---

## Промпты для стилизации

### Stable Diffusion (через Replicate)

#### Основной промпт (Positive)

```
minimalist line art illustration, single continuous thin black ink lines on cream white paper, 
delicate sketch style, negative space composition, 70% empty space, 
melancholic atmosphere, figure study, artistic anatomy, 
soft shadows, no harsh contrast, gentle gradients,
graphic novel aesthetic, contemplative mood, 
hand-drawn feel, imperfect lines, organic strokes,
inspired by @savemymind instagram artist style,
high quality, detailed linework, artistic illustration
```

#### Negative промпт

```
photorealistic, 3d render, anime, cartoon, colorful, saturated colors,
busy background, cluttered composition, centered composition,
thick outlines, bold lines, harsh contrast, sharp edges,
digital art look, perfect symmetry, corporate style,
watermark, text, signature, frame, border,
low quality, blurry, noisy, artifacts,
multiple figures crowded, complex scenes
```

#### Рекомендуемые настройки

| Параметр | Значение |
|----------|----------|
| Model | SDXL или SD 2.1 |
| Sampler | DPM++ 2M Karras |
| Steps | 30-40 |
| CFG Scale | 7-9 |
| Size | 1024x1024 (затем crop) |
| Seed | Random для вариативности |

#### LoRA/Embeddings (если доступны)

- `line_art_style` — для усиления линейного стиля
- `minimalist_illustration` — для чистоты композиции
- `sketch_aesthetic` — для текстуры бумаги

### Midjourney

#### Базовый промпт

```
minimalist line art portrait, thin black ink on cream paper, 
@savemymind style, melancholic, contemplative figure, 
70% negative space, delicate sketch, graphic novel aesthetic 
--style raw --stylize 200 --chaos 15 --ar 1:1
```

#### Вариации по типу фото

**Портрет (лицо крупным планом):**
```
profile portrait in minimalist line art, single figure, 
thin delicate strokes, contemplative gaze, 
soft shadows, cream background, intimate mood
--style raw --stylize 150 --ar 4:5
```

**Фигура в полный рост:**
```
figure study, minimalist ink drawing, person from behind,
organic body language, flowing lines, vast empty space,
poetic solitude, artistic anatomy
--style raw --stylize 200 --ar 3:4
```

**Два человека:**
```
couple illustration, intertwined figures, minimalist line art,
two becoming one, shared silhouette, intimate connection,
delicate linework, emotional resonance
--style raw --stylize 250 --ar 1:1
```

**Пейзаж/место:**
```
architectural sketch, minimalist landscape, 
single structure in vast space, ink on paper,
contemplative atmosphere, lonely beauty
--style raw --stylize 180 --ar 16:9
```

---

## Пресеты настроек

| Пресет | Описание | Дополнительные промпт-модификаторы |
|--------|----------|-----------------------------------|
| **Melancholy** | Классический стиль @savemymind, максимум пустоты | `melancholic, solitary figure, vast emptiness` |
| **Warm** | Теплее, с лёгкими сепия-тонами | `warm sepia tones, nostalgic, golden hour feeling` |
| **Minimal** | Экстремальный минимализм, почти абстракция | `extreme minimalism, abstract figure, single stroke essence` |
| **Hope** | Светлее, больше воздуха и света | `hopeful atmosphere, light breaking through, gentle warmth` |
| **Cinematic** | Более драматичный, киношный | `cinematic composition, dramatic shadows, film noir influence` |

---

## Чего ИЗБЕГАТЬ при стилизации

### ❌ Разрушители стиля

1. **Яркие насыщенные цвета** — стиль строится на монохроме
2. **Центрированная композиция** — нарушает баланс пустоты
3. **Толстые линии** — теряется деликатность
4. **Заполненный фон** — убивает negative space
5. **Прямой взгляд в камеру** — противоречит интимности стиля
6. **Чёткие, "цифровые" линии** — нужна органичность
7. **Сложные многофигурные сцены** — стиль про изоляцию

### ⚠️ Предупреждения

- Групповые фото плохо стилизуются — лучше разбить на отдельные
- Фото с загруженным фоном требуют предварительной обработки
- Слишком тёмные фото теряют детали при стилизации

---

## Примеры трансформации

### До → После (концептуально)

**Селфи с улыбкой:**
→ Профиль с закрытыми глазами, руки у лица, мечтательность

**Фото на фоне города:**
→ Одинокая фигура, город как тонкий силуэт на горизонте, акцент на позе

**Фото с другом:**
→ Две фигуры, сливающиеся в одну, общий контур, переплетённые руки

**Пейзаж:**
→ Минимальные штрихи горизонта, много неба, одинокий элемент (дерево, дом)
