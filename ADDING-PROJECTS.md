# Com afegir un projecte

Un projecte nou toca tres llocs:

1. **La targeta**, a `index.html`, dins de la secció `#projects`. Quan la cliques, obre una finestra amb la galeria.
2. **Els textos** en anglès, castellà i català, a `translations.json` i a `main.js`.
3. **La pantalla de l'ordinador** de la part de dalt, a `computer.js`. Aquest pas és opcional.

## 1. Imatges i vídeos (`src/`)

- **Format:** les captures van en `.webp`.
  ```sh
  magick captura.png -resize 1280x -quality 82 src/projecte-inici.webp   # escriptori
  magick captura.png -resize 520x  -quality 82 src/projecte-inici.webp   # captura de mòbil
  ```
- **Vídeos:** en `.mp4` (H.264), sense so i d'uns 3 MB com a màxim. Cada vídeo porta una imatge de portada.
  ```sh
  ffmpeg -i gravacio.mov -vf "scale=960:-2,fps=30" -c:v libx264 -crf 27 -preset slow \
         -pix_fmt yuv420p -movflags +faststart -an src/projecte-demo.mp4
  ffmpeg -ss 1 -i src/projecte-demo.mp4 -frames:v 1 -c:v libwebp -quality 80 src/projecte-demo.webp
  ```
- **Noms de fitxer:** en minúscules i amb guions: `src/<projecte>-<què>.webp`.
- **Substituir un fitxer ja publicat:** posa-li un nom nou. GitHub Pages guarda els fitxers en memòria cau uns 10 minuts.

## 2. La targeta (`index.html`)

Hi ha dues zones:

- **Destacats:** dins de `<div class="projects-grid projects-featured">`. Aquestes targetes porten la classe `project-feature`.
- **Més projectes:** dins de `<details class="projects-archive">`. És la llista plegable.

El més fàcil és copiar la targeta d'un projecte semblant i canviar-ne els valors. L'estructura és aquesta:

```html
<article class="win-card project-win"
        data-modal-title="NomProjecte/"
        data-modal-name="NomProjecte"
        data-modal-desc="Descripció llarga en anglès (la substitueix la traducció)."
        data-i18n-desc="proj-nomprojecte-desc"
        data-modal-imgs="src/nomprojecte-1.webp,src/nomprojecte-2.webp"
        data-modal-tags="Python,FastAPI"
        data-modal-link="https://github.com/mtorregrosadev/NomProjecte">
  <div class="title-bar">
    <div class="dots" aria-hidden="true">
      <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
    </div>
    <span class="title-text">NomProjecte/</span>
  </div>
  <div class="project-img">
    <img loading="lazy" src="src/nomprojecte-1.webp" alt="NomProjecte · què es veu" class="project-screenshot" />
  </div>
  <div class="win-body">
    <h3 class="project-name">NomProjecte</h3>
    <p class="project-desc" data-i18n="proj-nomprojecte-card">Frase curta en anglès.</p>
    <div class="tag-list"><span class="tag">Python</span><span class="tag">FastAPI</span></div>
    <div class="project-actions">
      <button type="button" class="project-open" aria-haspopup="dialog" data-i18n="project-details">Details</button>
      <a href="https://github.com/mtorregrosadev/NomProjecte" target="_blank" rel="noopener" class="project-link" data-i18n="project-github">GitHub ↗</a>
    </div>
  </div>
</article>
```

La finestra del projecte llegeix aquests atributs:

| Atribut | Per a què serveix |
|---|---|
| `data-modal-title` | Títol de la finestra, amb `/` al final. L'ordinador de la part de dalt troba la targeta per aquest valor. |
| `data-modal-name`, `data-modal-desc`, `data-modal-tags` | Nom, descripció i etiquetes que surten a la finestra. |
| `data-i18n-desc` | Clau de la descripció traduïda. Si hi és, substitueix `data-modal-desc`. |
| `data-modal-video` | Primer element de la galeria: un vídeo. |
| `data-modal-poster` | Portada d'aquest vídeo. Si no n'hi ha, es fa servir la imatge de la targeta. |
| `data-modal-imgs` | Imatges de la galeria, separades per comes. Van després del vídeo. |
| `data-modal-videos` | Més vídeos, separats per comes. Van al final de la galeria. |
| `data-modal-youtube` | Un vídeo de YouTube. |
| `data-modal-video-en` | Una altra versió del primer vídeo, només per a l'anglès. |
| `data-modal-link`, `data-modal-linklabel` | Enllaç principal i el text del botó. |
| `data-modal-devpost`, `data-modal-linkedin` | Enllaços extra. |
| `data-modal-award` | Premi, si n'hi ha. |

**Vídeo a la mateixa targeta:** canvia l'`<img>` per aquest bloc. Es reprodueix només mentre es veu a la pantalla i respecta «reduir moviment».

```html
<div class="project-img project-preview-video">
  <video class="project-screenshot" data-autoplay src="src/nomprojecte.mp4" poster="src/nomprojecte.webp"
         muted loop playsinline preload="none" aria-label="NomProjecte · què es veu"></video>
</div>
```

## 3. Els textos (`translations.json` i `main.js`)

1. Afegeix les claus noves a `translations.json`, a `en`, `es` i `ca`. Normalment són `proj-nomprojecte-card` i `proj-nomprojecte-desc`.
2. Copia exactament les mateixes claus a l'objecte `FALLBACK` del principi de `main.js`, en els tres idiomes. És la còpia que es fa servir si el JSON no carrega.
3. Comprova que les dues còpies coincideixen:
   ```sh
   node tools/check-i18n.mjs
   ```

## 4. La pantalla de l'ordinador (opcional)

L'ordinador de la part de dalt obre els projectes de la llista `PROJECTS`, al principi de `computer.js`, un darrere l'altre.

1. **Fes la imatge d'1 bit** a partir d'una captura. Acaba a `src/computer/<id>.png`, com a molt de 216×190.
   ```sh
   tools/dither.sh src/nomprojecte-1.webp nomprojecte                 # normal
   tools/dither.sh src/captura-alta.webp nomprojecte -c 1024x560+0+0  # retalla primer la part de dalt
   tools/dither.sh src/captura-fosca.webp nomprojecte -n              # captura fosca: inverteix-la
   ```
   Cal ImageMagick 7 (`brew install imagemagick` al Mac).
2. **Dibuixa la icona:** 16 columnes i fins a 16 files. `#` és tinta i `.` és buit. Els `.` que queden tancats dins del dibuix es pinten de crema sols. Per exemple, una gota:
   ```js
   icon: [
     '.......##.......', '......#..#......', '.....#....#.....', '....#......#....',
     '...#........#...', '..#..........#..', '..#.##.......#..', '..#.#........#..',
     '..#..........#..', '...#........#...', '....##....##....', '......####......'],
   ```
3. **Afegeix l'entrada a `PROJECTS`:**
   ```js
   { id: 'nomprojecte', label: 'nomprojecte', card: 'NomProjecte/',
     img: 'src/computer/nomprojecte.png', cap: 'pc-cap-nomprojecte', icon: [ ... ] },
   ```
   - `card` ha de ser exactament el `data-modal-title` de la targeta.
   - `label` és el text sota la icona i el títol de la finestra. Que sigui curt: 12 caràcters com a molt.
4. **Afegeix la frase de sota la imatge** (`pc-cap-nomprojecte`) als tres idiomes, a `translations.json` i a `FALLBACK`. Després torna a executar `node tools/check-i18n.mjs`.

Coses a tenir en compte:

- **Ordre:** l'ordre de la llista és l'ordre en què el punter obre els projectes.
- **Quants n'hi caben:** 9 com a molt, en tres columnes de tres començant per la dreta. Recomano no passar de 6. Cada projecte allarga el bucle 4,3 segons, i les icones de la tercera columna queden tapades quan s'obre una finestra.
- **Projectes plegats:** si la targeta és dins de «Més projectes», en clicar la pantalla la llista es desplega sola.

## 5. Provar-ho

```sh
python3 -m http.server 8000   # i obre http://localhost:8000
```

Amb `file://` funciona igual, però fa servir els textos de `FALLBACK`.

Comprova:

- Escriptori i mòbil. A les eines de desenvolupador del navegador, prova una amplada de 390 px.
- Els tres idiomes (EN, ES i CA).
- Que la finestra del projecte s'obre i la galeria segueix l'ordre que vols.
- Si l'has posat a l'ordinador: que hi surt la icona, que la finestra s'obre amb la imatge i la frase, i que clicar la pantalla porta a la targeta.
- «Reduir moviment»: a les eines de desenvolupador, Rendering, `prefers-reduced-motion: reduce`. L'ordinador s'ha de quedar quiet, amb una finestra oberta.

Si canvies `styles.css`, `main.js` o `computer.js`, puja el número `?v=` de l'enllaç corresponent a `index.html`. Així els navegadors no fan servir la versió vella.

## 6. Publicar

Fes un commit i un push a `main`. GitHub Pages la publica en un minut, més o menys. Per veure com va:

```sh
gh api repos/mtorregrosadev/mtorregrosadev.github.io/pages/builds/latest --jq '.status, .commit'
```
