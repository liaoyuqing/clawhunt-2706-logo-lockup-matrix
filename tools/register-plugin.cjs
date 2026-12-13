
const fs = require('fs');
const p = process.env.APPDATA + '/Figma/settings.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const ext = j.localFileExtensions || [];
const manifestPath = 'E:/AI接单/Clawhunt/delivery/work/2706/repo/figma/manifest.json';
const codePath = 'E:/AI接单/Clawhunt/delivery/work/2706/repo/figma/code.js';
if (ext.some(e => String(e.manifestPath).replace(/\\/g, '/') === manifestPath)) { console.log('ALREADY'); process.exit(0); }
let max = 0; for (const e of ext) if (typeof e.id === 'number' && e.id > max) max = e.id;
const mid = max + 1, cid = max + 2;
ext.push({ id: mid, manifestPath, lastKnownName: '2706 Logo Lockup Matrix', lastKnownPluginId: 'clawhunt-2706-logo-lockup-matrix', fileMetadata: { type: 'manifest', codeFileId: cid, uiFileIds: [] } });
ext.push({ id: cid, manifestPath: codePath, fileMetadata: { type: 'code', manifestFileId: mid } });
j.localFileExtensions = ext;
fs.writeFileSync(p, JSON.stringify(j));
console.log('ADDED ' + mid + '/' + cid);
