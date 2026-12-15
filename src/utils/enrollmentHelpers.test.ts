import { describe, expect, it } from 'vitest';
import { resolveSelectedKeyAfterFilter } from './enrollmentHelpers';

describe('enrollmentHelpers', () => {
  it('resets selection to empty string when filtered list is empty', () => {
    const result = resolveSelectedKeyAfterFilter(
      [],
      (item: { id: string }) => item.id,
      'previous-user'
    );
    expect(result).toBe('');
  });

  it('keeps current selection when still present in filtered list', () => {
    const items = [{ id: 'u1' }, { id: 'u2' }];
    const result = resolveSelectedKeyAfterFilter(items, (item) => item.id, 'u2');
    expect(result).toBe('u2');
  });

  it('selects first matching item when previous selection is filtered out', () => {
    const items = [{ id: 'u2' }, { id: 'u3' }];
    const result = resolveSelectedKeyAfterFilter(items, (item) => item.id, 'u1');
    expect(result).toBe('u2');
  });
});
