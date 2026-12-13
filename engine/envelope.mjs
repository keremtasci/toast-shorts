// Lip-sync envelope for Toast: narration loudness per frame (24 fps) into <short>/envelope.js.
// Usage: node engine/envelope.mjs shorts/02-born-a-goldfish
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
const short = resolve(process.argv[2]), FPS = 24;
const pcm = execFileSync(process.env.FFMPEG || 'ffmpeg', ['-v', 'error', '-i', join(short, 'audio/voice.mp3'), '-ac', '1', '-ar', '24000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
const voice = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1), step = 24000 / FPS;
const rms = Array.from({ length: Math.ceil(voice.length / step) }, (_, i) => { const s = voice.subarray(i * step, (i + 1) * step); return Math.sqrt(s.reduce((a, v) => a + v * v, 0) / s.length); });
const ref = [...rms].sort((a, b) => a - b)[Math.floor(rms.length * .95)];
writeFileSync(join(short, 'envelope.js'), `const ENVELOPE = ${JSON.stringify(rms.map(v => +Math.min(1, v / ref).toFixed(2)))};\n`);
console.log(rms.length, 'frames');
