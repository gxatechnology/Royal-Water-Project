import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

const srcDir = path.join(__dirname, '..', 'src');
const matches = [];

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.js')) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, idx) => {
      if (line.toLowerCase().includes('whatsapp') || line.includes('8800845716')) {
        matches.push({
          file: path.relative(path.join(__dirname, '..'), filePath),
          lineNum: idx + 1,
          content: line.trim()
        });
      }
    });
  }
});

console.log('--- WhatsApp Search Results ---');
matches.forEach(m => {
  console.log(`${m.file}:${m.lineNum} -> ${m.content}`);
});
console.log('--------------------------------');
