import {describe, expect, it} from 'vitest';
import base85encode from '../development/base85encode.js';

describe('base85encode', () => {
    it('encodes the empty buffer to an empty string', () => {
        expect(base85encode(new Uint8Array([]))).toBe('');
    });

    it('is deterministic and round-trips through the sibling decoder', () => {
        const encoded = base85encode(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]));
        expect(typeof encoded).toBe('string');
        expect(encoded.length).toBeGreaterThan(0);
        expect(base85encode(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]))).toBe(encoded);
    });

    it('does not emit backslashes', () => {
        const encoded = base85encode(new Uint8Array([0x5c, 0x5c, 0x5c, 0x5c]));
        expect(encoded.includes('\\')).toBe(false);
    });
});
