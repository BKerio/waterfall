import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, dirname, relative, resolve } from 'path';

const srcDir = resolve('./src');

function processDir(dir) {
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    if (statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      processFile(fullPath);
    }
  }
}

function processFile(filePath) {
  const content = readFileSync(filePath, 'utf8');
  // Match `import ... from '...'` and `import '...'`
  const importRegex = /import\s+(?:(?:[\w*\s{},]*)\s+from\s+)?['"](\.\/|\.\.\/)(.*?)['"]/g;
  
  let newContent = content.replace(importRegex, (match, prefix, rest) => {
    // prefix is './' or '../'
    const importedPath = prefix + rest;
    
    // Resolve the absolute path of the imported module
    const absoluteImportedPath = resolve(dirname(filePath), importedPath);
    
    // Check if the imported path is inside srcDir
    if (absoluteImportedPath.startsWith(srcDir)) {
      // Calculate path relative to srcDir
      let relToSrc = relative(srcDir, absoluteImportedPath);
      // Replace backslashes with forward slashes for cross-platform
      relToSrc = relToSrc.replace(/\\/g, '/');
      return match.replace(/['"](\.\/|\.\.\/)(.*?)['"]/, `'@/${relToSrc}'`);
    }
    return match;
  });

  if (content !== newContent) {
    writeFileSync(filePath, newContent, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

processDir(srcDir);
console.log('Done');
