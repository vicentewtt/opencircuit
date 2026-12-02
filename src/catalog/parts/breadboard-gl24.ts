import { breadboard } from '../breadboard';
import { same, type PartDef, type PinDef } from '../types';

/**
 * K&H Project Boards GL-24: two 830-point breadboards stacked on a blue
 * base, with three binding posts on the left for the bench supply.
 * Upper board holes are prefixed "u", lower board holes "l".
 */

const BOARD_OFFSET = 110;
const POST_X = -370;
const POSTS = [
  { id: 'post-black', color: '#1f1f1f', y: 40, es: 'Borne negro', en: 'Black post' },
  { id: 'post-red', color: '#c62828', y: 100, es: 'Borne rojo', en: 'Red post' },
  { id: 'post-green', color: '#2e7d32', y: 160, es: 'Borne verde', en: 'Green post' },
];

const half = breadboard({
  type: 'breadboard-full',
  name: same('half'),
  keywords: [],
  columns: 63,
  originColumn: 31,
  rails: { firstColumn: 2, groups: 10 },
});

const boards = [
  { prefix: 'u', dy: -BOARD_OFFSET },
  { prefix: 'l', dy: BOARD_OFFSET },
];

const pins: PinDef[] = boards.flatMap(({ prefix, dy }) =>
  half.pins.map((pin) => ({ ...pin, id: `${prefix}${pin.id}`, name: same(`${prefix.toUpperCase()} ${pin.id}`), y: pin.y + dy })),
);
for (const post of POSTS) pins.push({ id: post.id, name: { es: post.es, en: post.en }, x: POST_X, y: post.y });

const bridges = boards.flatMap(({ prefix }) =>
  (half.bridges ?? []).map(([a, b]) => [`${prefix}${a}`, `${prefix}${b}`] as [string, string]),
);

const left = -400;
const top = half.bounds.y - BOARD_OFFSET - 12;
const width = half.bounds.x + half.bounds.width + 12 - left;
const height = half.bounds.y + half.bounds.height + BOARD_OFFSET + 12 - top;

const posts = POSTS.map(
  (post) => `
    <circle cx="${POST_X}" cy="${post.y}" r="11" fill="${post.color}" stroke="#0d0d0d" stroke-width="1"/>
    <circle cx="${POST_X}" cy="${post.y}" r="4" fill="#0d0d0d"/>`,
).join('');

const markup = `
  <rect x="${left}" y="${top}" width="${width}" height="${height}" rx="8" fill="#26307a" stroke="#141a4a"/>
  <rect x="${left + 12}" y="${top + 14}" width="52" height="64" rx="2" fill="#f2c200"/>
  <text x="${left + 38}" y="${top + 40}" font-size="9" font-family="serif" font-style="italic" font-weight="bold" text-anchor="middle" fill="#1a1a1a">Project</text>
  <text x="${left + 38}" y="${top + 52}" font-size="9" font-family="serif" font-style="italic" font-weight="bold" text-anchor="middle" fill="#1a1a1a">Boards</text>
  <text x="${left + 38}" y="${top + 68}" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="#1a1a1a">GL-24</text>
  ${posts}
  ${boards.map(({ dy }) => `<g transform="translate(0 ${dy})">${half.footprint({}, undefined)}</g>`).join('')}`;

const breadboardGl24: PartDef = {
  ...half,
  type: 'breadboard-gl24',
  name: { es: 'Protoboard GL-24 (doble, con bornes)', en: 'GL-24 breadboard (double, with binding posts)' },
  keywords: ['protoboard', 'breadboard', 'gl-24', 'gl24', 'project boards', 'bornes', 'binding posts', 'doble'],
  bounds: { x: left, y: top, width, height },
  pins,
  bridges,
  footprint: () => markup,
};

export default breadboardGl24;
