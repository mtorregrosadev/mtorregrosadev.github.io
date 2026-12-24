# Prototips guardats

GitHub Pages no publica les carpetes que comencen amb `_`. Per tant, això es queda al repositori però no surt a la web.

## pinta.html: la part de dalt com un programa de dibuix

- **Què fa:** el fons de la part de dalt es converteix en un llenç de píxels on el visitant pot dibuixar.
  - Té una paleta d'eines («eines»), una tira de patrons i tres colors.
  - Té desfer (Ctrl/Cmd+Z) i el botó «Desa», que baixa el dibuix en PNG.
  - En carregar, una mà fantasma dibuixa sola i després passa el torn al visitant.
- **Com obrir-lo:** el fitxer és autònom, només carrega les fonts de Google. Obre'l directament al navegador.
- **Mida:** està fet per ensenyar-se a escala dins d'un marc d'uns 728 px. L'escenari real fa 1440×780 i s'encongeix amb `transform`. La línia de dalt és només un peu explicatiu.

Per integrar-lo a la web:

1. Treu el peu i la capsa (`.proto-cap`, `.stage-box`), la barra de navegació simulada i el codi que escala l'escenari.
2. Posa el llenç i les dues paletes dins de `#hero`, darrere del text: `position: absolute; inset: 0`, amb el text per sobre.
3. Calcula les coordenades del punter amb `getBoundingClientRect()` del llenç, sense el factor d'escala del prototip.
4. Al mòbil, posa les eines en una sola fila sobre la tira de patrons i escurça la demostració de la mà fantasma.
5. Si conviu amb l'ordinador de la part de dalt (`computer.js`), el llenç ha d'anar només a la columna del text. Si no, el fons queda massa carregat.
