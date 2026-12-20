import { describe, expect, it } from 'vitest';
import { api } from '../src/api';

const collections = {
  'languages()': () => api.languages(),
  'search()': () => api.search('script'),
  'detectAll()': () => api.detectAll('include/config.h'),
  'extension()': () => api.extension('.h').langs(),
  'status()': () => api.status('legacy').langs(),
  'related()': () => api.related('javascript').langs(),
  'runtime()': () => api.runtime('node').langs(),
  'packageManager()': () => api.packageManager('npm').langs(),
  'category()': () => api.category('backend').langs(),
  'paradigm()': () => api.paradigm('functional').langs(),
  'ecosystem()': () => api.ecosystem('jvm').langs(),
  'chained filters': () => api.languages().runtime('node').paradigm('functional'),
  'empty search': () => api.search(''),
};

describe('load() parity with get()', () => {
  for (const [name, create] of Object.entries(collections)) {
    it(`resolves the same languages as get() for ${name}`, async () => {
      expect(await create().locale('es').load()).toEqual(create().locale('es').get());
    });
  }

  it('resolves the same single language as get()', async () => {
    for (const request of [
      () => api.language('golang'),
      () => api.language('not-a-language'),
      () => api.detect('src/App.vue'),
      () => api.detect('README'),
    ]) {
      expect(await request().locale('fr').load()).toEqual(request().locale('fr').get());
    }
  });
});
