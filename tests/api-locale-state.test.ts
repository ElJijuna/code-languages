import { describe, expect, it } from 'vitest';
import { api } from '../src/api';
import { lazyApi } from '../src/api-lazy';

// Documents the current behavior: `.locale()` updates the request it is called on and
// returns that same request instead of a copy. Changing this is a breaking change.
describe('locale() request state', () => {
  it('returns the same single-language request', () => {
    const request = api.language('go');

    expect(request.locale('es')).toBe(request);
    expect(request.get()?.resolvedLocale).toBe('es');
  });

  it('shares the locale between branches of one saved collection request', () => {
    const backend = api.category('backend').langs();
    const es = backend.locale('es');
    const fr = backend.locale('fr');

    expect(es).toBe(fr);
    expect(es.first()?.resolvedLocale).toBe('fr');
  });

  it('copies the current locale into filters chained after it', () => {
    const base = api.languages().locale('es');
    const narrowed = base.runtime('node');

    base.locale('fr');

    expect(narrowed.first()?.resolvedLocale).toBe('es');
    expect(base.first()?.resolvedLocale).toBe('fr');
  });

  it('keeps independent chains independent', () => {
    expect(api.category('backend').langs().locale('es').first()?.resolvedLocale).toBe('es');
    expect(api.category('backend').langs().locale('fr').first()?.resolvedLocale).toBe('fr');
  });

  it('returns the same lazy requests', async () => {
    const request = lazyApi.language('go');
    const collection = lazyApi.detectAll('include/config.h');

    expect(request.locale('de')).toBe(request);
    expect(collection.locale('it')).toBe(collection);
    expect((await request.load())?.resolvedLocale).toBe('de');
    expect((await collection.load()).map((language) => language.resolvedLocale)).toEqual([
      'it',
      'it',
    ]);
  });
});
