import {describe, expect, it} from 'vitest';
import transpileTypeScript from '../development/transpile-typescript.js';

describe('transpileTypeScript', () => {
    it('strips type annotations but keeps runtime code', () => {
        const output = transpileTypeScript('const x: number = 1;\nexport default x;\n');
        expect(output).not.toContain(': number');
        expect(output).toMatch(/const x\s+= 1/);
    });
});
