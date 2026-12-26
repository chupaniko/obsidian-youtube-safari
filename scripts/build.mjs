import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
execFileSync(process.execPath, ['--check', 'src/main.js']);
mkdirSync('dist', { recursive: true });
copyFileSync('src/main.js', 'dist/main.js');
for (const name of ['manifest.json', 'styles.css']) {
  if (existsSync(name)) copyFileSync(name, 'dist/' + name);
}
