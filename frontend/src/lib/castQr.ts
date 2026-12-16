import { encode } from 'uqr';

/**
 * A join code drawn for a TV: dark modules on a white card, the big words
 * beside it, on a dark screen -- a TV across the room is read by phones that
 * want dark on light, at a size a camera finds from the sofa. Returned as a
 * PNG's base64, which the integration keeps for the TV to fetch.
 */
export function partyCardPng(url: string, title: string, lines: string[]): string {
  const width = 1920;
  const height = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('No canvas');

  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, '#141a2b');
  background.addColorStop(1, '#2a1438');
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  // The code on its card, left of the middle.
  const { data, size } = encode(url, { ecc: 'M', border: 0 });
  const card = 760;
  const cardX = 200;
  const cardY = (height - card) / 2;
  const quiet = 56;
  const module = Math.floor((card - quiet * 2) / size);
  const drawn = module * size;
  const offset = (card - drawn) / 2;
  context.fillStyle = '#ffffff';
  roundRect(context, cardX, cardY, card, card, 48);
  context.fill();
  context.fillStyle = '#111111';
  data.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) context.fillRect(cardX + offset + x * module, cardY + offset + y * module, module, module);
    })
  );

  // The words at its right.
  const textX = cardX + card + 120;
  context.fillStyle = '#ffffff';
  context.font = '700 96px Roboto, "Helvetica Neue", Arial, sans-serif';
  context.textBaseline = 'top';
  let y = cardY + 120;
  for (const line of wrap(context, title, width - textX - 120)) {
    context.fillText(line, textX, y);
    y += 112;
  }
  context.fillStyle = 'rgba(255, 255, 255, 0.72)';
  context.font = '400 52px Roboto, "Helvetica Neue", Arial, sans-serif';
  y += 40;
  for (const text of lines) {
    for (const line of wrap(context, text, width - textX - 120)) {
      context.fillText(line, textX, y);
      y += 68;
    }
  }
  return canvas.toDataURL('image/png').replace(/^data:image\/png;base64,/, '');
}

function roundRect(context: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + w, y, x + w, y + h, r);
  context.arcTo(x + w, y + h, x, y + h, r);
  context.arcTo(x, y + h, x, y, r);
  context.arcTo(x, y, x + w, y, r);
  context.closePath();
}

/** Words broken into lines no wider than `max`. */
function wrap(context: CanvasRenderingContext2D, text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}
