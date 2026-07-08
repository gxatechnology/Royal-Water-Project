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

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.tsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace <!-- Comment --> with {/* Comment */}
    const regex = /<!--([\s\S]*?)-->/g;
    if (regex.test(content)) {
      content = content.replace(regex, (match, group) => {
        return `{/*${group}*/}`;
      });
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Cleaned up HTML comments in ${path.basename(filePath)}`);
    }
  }
});

console.log('Comments cleanup completed.');
