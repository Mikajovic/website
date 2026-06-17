# VecomProjects — website

Zelfstandige HTML5-website voor **VecomProjects**, een webdesign- en
developmentbedrijf uit Hengelo (OV). Licht en speels van uitstraling, clean
en overzichtelijk in opbouw, met veel frontend-animaties.

## Openen

Geen build-stap of dependencies nodig. Open simpelweg `index.html` in je browser:

```bash
# of serveer lokaal voor de zekerheid:
python3 -m http.server 8000
# → http://localhost:8000
```

## Structuur

```
index.html        # alle content & secties
css/styles.css    # licht thema, layout en animaties
js/main.js        # scroll-reveal, tellers, tilt, magnetische knoppen, menu
```

## Highlights

- **Licht, speels thema** met één accentkleur (violet) en spaarzame
  steunkleuren (koraal, mint, amber).
- **Animaties**: scroll-reveal met stagger, animerende tellers, roterende
  hero-tekst, "browser bouwt zichzelf"-illustratie, zwevende kaartjes,
  3D-tilt, magnetische knoppen, cursor-glow, marquee en meer.
- **Inline SVG-illustraties** — werkt overal, ook offline, geen externe
  afbeeldingen nodig.
- **Volledig responsive** met mobiel menu.
- **Toegankelijk**: respecteert `prefers-reduced-motion`, semantische HTML,
  toetsenbordvriendelijk.

## Inhoud aanpassen

- Teksten en secties: `index.html`.
- Kleuren en stijl: de CSS-variabelen bovenin `css/styles.css` (`:root`).
- Het contactformulier toont nu een client-side bevestiging. Koppel het aan
  een echte mail-/formulierservice door de `submit`-handler in `js/main.js`
  aan te passen.
