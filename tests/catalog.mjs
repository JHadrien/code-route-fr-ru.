import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = [];
const context = { window: { COURSE: catalog } };
for (let g = 0; g < 10; g++) {
  const script = readFileSync(resolve(root, 'content', `c${g}.js`), 'utf8');
  runInNewContext(script, context);
}

const mediaFiles = new Map();
const ids = new Set();
const stems = { fr: new Set(), ru: new Set() };
const counts = { video: 0, photo: 0, illustration: 0 };
const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

for (let g = 0; g < 10; g++) {
  assert.equal(catalog[g].length, 20, `category ${g + 1} length`);
  assert.equal(catalog[g].filter(q => q.media.type === 'video').length, 6, `category ${g + 1} video count`);
  for (const q of catalog[g]) {
    assert.equal(typeof q.id, 'string', 'versioned identifier');
    assert.ok(q.id.trim() && !ids.has(q.id), `${q.id} missing or duplicate identifier`);
    ids.add(q.id);
    for (const lang of ['fr', 'ru']) {
      const field = lang === 'fr' ? 'Fr' : 'Ru';
      const stem = normalize(q[lang]);
      assert.ok(stem && !stems[lang].has(stem), `${q.id} repeated ${lang} question`);
      stems[lang].add(stem);
      const opts = q['choices' + field];
      assert.equal(opts.length, 4, `${q.id} choices (${lang})`);
      assert.equal(new Set(opts.map(normalize)).size, 4, `${q.id} duplicate options`);
      assert.ok(opts.every(o => o.trim().length && !['oui', 'non', 'да', 'нет'].includes(normalize(o))), `${q.id} binary/empty answer`);
      assert.ok(q['ex' + field].trim().length, `${q.id} missing explanation`);
    }
    assert.ok(q.correct.length > 0 && q.correct.every(i => Number.isInteger(i) && i >= 0 && i < 4), `${q.id} invalid answer key`);
    assert.equal(new Set(q.correct).size, q.correct.length, `${q.id} duplicate correct index`);
    assert.match(q.source, /^https:\/\//, `${q.id} missing source`);
    const m = q.media;
    assert.ok(Object.hasOwn(counts, m.type), `${q.id} unknown media type`);
    counts[m.type]++;
    assert.ok(m.credit && m.license, `${q.id} attribution`);
    const path = resolve(root, m.src);
    assert.ok(!relative(root, path).startsWith('..' + sep) && existsSync(path), `${q.id} missing asset ${m.src}`);
    mediaFiles.set(path, m.type);
  }
}
assert.deepEqual([counts.video, counts.photo + counts.illustration], [60, 140]);

for (const [file, type] of mediaFiles) {
  if (type !== 'video') continue;
  const report = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));
  const video = report.streams.find(s => s.codec_type === 'video');
  assert.equal(video?.codec_name, 'h264', file);
  assert.equal(video.pix_fmt, 'yuv420p', file);
  assert.ok(Number(report.format.duration) > 0, file);
  execFileSync('ffmpeg', ['-v','error','-xerror','-threads','1','-i',file,'-f','null','-'], {stdio:'pipe'});
}
console.log(JSON.stringify({categories:catalog.length,questions:ids.size,mediaFiles:mediaFiles.size,...counts},null,2));
