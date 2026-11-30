import { rmSync, cpSync } from 'node:fs';

rmSync('out', { recursive: true, force: true });
cpSync('src', 'out/src', { recursive: true });
cpSync('dist', 'out/dist', { recursive: true });
