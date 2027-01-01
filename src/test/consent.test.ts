import { beforeEach, describe, expect, it } from 'vitest';
import { canTrack, readChoice, saveChoices } from '@/lib/consent';
describe('Advertising permission', () => {
  beforeEach(() => { localStorage.clear(); Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, value: false }); });
  it('blocks advertising when the visitor refuses it, independently of analytics', async () => {
    saveChoices({ analytics: 'granted', advertising: 'denied' });
    expect(await canTrack('advertising')).toBe(false);
    expect(readChoice('analytics')).toBe('granted');
  });
  it('allows advertising only after a grant and stops after withdrawal', async () => {
    saveChoices({ advertising: 'granted' });
    expect(await canTrack('advertising')).toBe(true);
    saveChoices({ advertising: 'denied' });
    expect(await canTrack('advertising')).toBe(false);
  });
  it('honors the browser privacy signal over a saved acceptance', async () => {
    saveChoices({ advertising: 'granted' });
    Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, value: true });
    expect(await canTrack('advertising')).toBe(false);
  });
});
