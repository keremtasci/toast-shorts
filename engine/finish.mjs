// Mixes the soundtrack onto <short>/video-silent.mp4 and writes <short>/short.mp4:
// voice in front, a quiet music bed that ducks under it, ElevenLabs effects at the times scene.js gives, -14 LUFS.
// Usage: node engine/finish.mjs shorts/02-born-a-goldfish
// Music comes from the Toast channel's YouTube Audio Library folder (not in this repo): set MUSIC_DIR, or keep
// this repo inside the main "toast" repo so ../library/youtube-audio-library is found.
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), short = resolve(process.argv[2]), FF = process.env.FFMPEG || 'ffmpeg';
const src = join(short, 'video-silent.mp4'), out = join(short, 'short.mp4');
const { duration, sfx, music, gain } = JSON.parse(readFileSync(src + '.json', 'utf8'));
const musicFile = join(process.env.MUSIC_DIR || join(here, '../../library/youtube-audio-library'), music + '.mp3');
if (!existsSync(musicFile)) throw new Error('Music not found: ' + musicFile + ' (set MUSIC_DIR)');
// Music tracks are mastered at different loudness, so measure each one and set the bed to MUSIC_LUFS (gain.music overrides).
const MUSIC_LUFS = gain?.music ?? -36;
const meas = spawnSync(FF, ['-hide_banner', '-nostats', '-t', String(Math.ceil(duration)), '-i', musicFile, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/I:\s+(-?[\d.]+) LUFS\s*\n\s*Threshold/);
const musicVol = meas ? 10 ** ((MUSIC_LUFS - +meas[1]) / 20) : 0.08;
const GAIN = { pop: .35, ...gain }, files = [...new Set(sfx.map(([n]) => n))];
const inputs = ['-i', src, '-i', join(short, 'audio/voice.mp3'), '-stream_loop', '-1', '-i', musicFile, ...files.flatMap(n => ['-i', join(short, `audio/${n}.mp3`)])];
const fx = sfx.map(([n, t], i) => `[${3 + files.indexOf(n)}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${GAIN[n] ?? .5},adelay=${Math.round(t * 1000)}:all=1[e${i}]`);
const graph = [
  '[1:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit[v][key]',
  `[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=${musicVol.toFixed(4)},afade=t=out:st=${(duration - .6).toFixed(2)}:d=0.6[m0]`,
  '[m0][key]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[m]',
  ...fx,
  `[v][m]${sfx.map((_, i) => `[e${i}]`).join('')}amix=inputs=${2 + sfx.length}:duration=first:normalize=0,atrim=0:${duration},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`,
].join(';');
const r = spawnSync(FF, ['-y', '-v', 'error', ...inputs, '-filter_complex', graph, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-t', String(duration), out], { encoding: 'utf8' });
if (r.status) throw new Error(r.stderr);
console.log('wrote', out, '(music', meas ? meas[1] + ' LUFS ->' : 'unmeasured ->', MUSIC_LUFS + ')');
