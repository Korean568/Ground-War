// public/index.html → claude.ai 아티팩트용 public/artifact.html
// - 문서 골격(doctype/html/head/body)과 charset/viewport meta 제거 (아티팩트가 자동으로 감쌈)
// - P2P(peerjs)와 CLKKY 오프닝은 아티팩트 판에서 제외
// - window.NW_OFFLINE = true → 아티팩트의 실시간 room 기능으로 멀티플레이
// 사용법: node scripts/build-artifact.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const src = path.join(root, 'public', 'index.html');
const out = path.join(root, 'public', 'artifact.html');
let h = fs.readFileSync(src, 'utf8');
h = h.replace(/<!DOCTYPE html>\s*/i, '').replace(/<\/?html[^>]*>/gi, '').replace(/<\/?head>/gi, '').replace(/<\/?body>/gi, '')
  .replace(/\s*<script src="lib\/peerjs\.min\.js"><\/script>/, '')
  .replace(/\s*<script src="clkky-opening\.js"[^>]*><\/script>/, '')
  .replace(/<meta charset[^>]*>\s*/i, '').replace(/<meta name="viewport"[^>]*>\s*/i, '');
h = h.replace(/<title>[^<]*<\/title>/, m => m + '\n<style>:root{color-scheme:dark}html,body{height:100%;background:#0d1117}</style>\n<script>window.NW_OFFLINE = true;</script>');
fs.writeFileSync(out, h.trim() + '\n');
console.log('built', path.relative(root, out), h.length, 'chars');
