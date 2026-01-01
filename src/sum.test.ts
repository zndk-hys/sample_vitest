import {expect, test} from 'vitest';
import {sum} from './sum';

test('adds 1 + 2 to equal 3', () => {
    // Act
    const result = sum(1, 2);

    // Assert
    expect(result).toBe(3);
});