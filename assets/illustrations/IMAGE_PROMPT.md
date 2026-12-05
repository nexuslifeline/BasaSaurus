# Basa-Saurus Illustration Prompt

Use this prompt for every word image. Change only SUBJECT and FILIPINO WORD.

```
Create a high-quality 3D cartoon illustration for Basa-Saurus, a Filipino reading game for children aged 4–6.

SUBJECT: [INSERT OBJECT OR ANIMAL]
FILIPINO WORD: [INSERT FILIPINO WORD]

ART STYLE:
Premium 3D cartoon character and object illustration, similar to polished preschool animated mobile games. Soft rounded shapes, appealing proportions, smooth surfaces, beautiful soft lighting, gentle shadows, vibrant but balanced colors, and friendly visual presentation.

COMPOSITION:
- One main subject only.
- Centered composition.
- Subject should occupy approximately 75% of the image.
- Entire subject must be visible.
- Front-facing or three-quarter view where appropriate.
- Clean, solid, warm cream background.
- Soft natural shadow underneath.
- Square 1:1 aspect ratio.
- Consistent camera perspective and lighting.

EDUCATIONAL REQUIREMENTS:
The object must be immediately recognizable to a Filipino child aged 5.
The illustration must accurately represent the Filipino word.
Prioritize visual clarity over excessive decoration.
For animals, make the species unmistakable.
For objects, show the complete object clearly.

STRICT RULES:
- No text, letters, numbers, or labels.
- No watermark or logo.
- No borders or frames.
- No additional objects.
- No busy background.
- No photorealism.
- No scary or aggressive appearance.

CONSISTENCY:
This illustration belongs to a collection of 45 images for the same children's educational app. Maintain the same premium 3D cartoon rendering, lighting, camera angle, background, color treatment, and level of detail across every generated image.
```

Save files as:

- `level-1/<imageKey>.png`
- `level-2/<imageKey>.png`
- `level-3/<imageKey>.png`

Then register each file in `src/data/imageRegistry.ts` with a static import.
