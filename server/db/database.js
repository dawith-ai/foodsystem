// server/db/database.js - JSON 파일 기반 데이터베이스
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');

function readCollection(name) {
  const file = path.join(dataDir, `${name}.json`);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

function writeCollection(name, data) {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, `${name}.json`), JSON.stringify(data, null, 2), 'utf-8');
}

function nextId(collection) {
  if (collection.length === 0) return 1;
  return Math.max(...collection.map(i => i.id || 0)) + 1;
}

module.exports = { readCollection, writeCollection, nextId };
