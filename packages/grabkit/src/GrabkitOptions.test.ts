import { describe, expect, it } from 'vitest';

import { resolveOptions } from './GrabkitOptions';

describe('resolveOptions', () => {
  it('resolveOptions leaves redirect undefined when factory and call omit it', () => {
    // Arrange
    const factory = {};
    const call = {};

    // Act
    const resolved = resolveOptions(factory, call);

    // Assert
    expect(resolved.redirect).toBeUndefined();
  });

  it('resolveOptions uses the factory redirect when the call omits one', () => {
    // Arrange
    const factory = { redirect: 'error' as const };
    const call = {};

    // Act
    const resolved = resolveOptions(factory, call);

    // Assert
    expect(resolved.redirect).toBe('error');
  });

  it('resolveOptions uses the call redirect when the factory omits one', () => {
    // Arrange
    const factory = {};
    const call = { redirect: 'manual' as const };

    // Act
    const resolved = resolveOptions(factory, call);

    // Assert
    expect(resolved.redirect).toBe('manual');
  });

  it('resolveOptions prefers the call redirect over the factory redirect', () => {
    // Arrange
    const factory = { redirect: 'follow' as const };
    const call = { redirect: 'error' as const };

    // Act
    const resolved = resolveOptions(factory, call);

    // Assert
    expect(resolved.redirect).toBe('error');
  });
});
