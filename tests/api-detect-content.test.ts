import { describe, expect, it } from 'vitest';
import { api } from '../src/api';
import { lazyApi } from '../src/api-lazy';

const bashScript = '#!/usr/bin/env bash\necho "deploy"';
const pythonScript = '#!/usr/bin/python3\nprint("hi")';

describe('detection with file content', () => {
  it('falls back to the shebang when the filename does not match', async () => {
    expect(api.detect('bin/deploy', { content: bashScript }).get()?.slug).toBe('bash');
    expect((await api.detect('bin/deploy', { content: bashScript }).load())?.slug).toBe('bash');
    expect(api.detectAll('bin/run', { content: pythonScript }).slugs()).toEqual(['python']);
  });

  it('prefers the filename match over the shebang', () => {
    expect(api.detect('script.py', { content: bashScript }).get()?.slug).toBe('python');
    expect(api.detectAll('include/config.h', { content: bashScript }).slugs()).toEqual([
      'c',
      'cpp',
    ]);
  });

  it('returns nothing when neither the filename nor the shebang match', () => {
    expect(api.detect('bin/deploy', { content: 'echo "no shebang"' }).get()).toBeUndefined();
    expect(api.detect('bin/deploy', { content: '#!/usr/bin/unknown' }).get()).toBeUndefined();
    expect(api.detectAll('bin/deploy', { content: '' }).slugs()).toEqual([]);
  });

  it('keeps the filename-only behavior when no content is given', () => {
    expect(api.detect('bin/deploy').get()).toBeUndefined();
    expect(api.detect('bin/deploy', {}).get()).toBeUndefined();
    expect(api.detectAll('bin/deploy').slugs()).toEqual([]);
  });

  it('localizes shebang matches', () => {
    expect(
      api.detect('bin/deploy', { content: pythonScript }).locale('es').get()?.resolvedLocale,
    ).toBe('es');
  });

  it('supports the same fallback in lazyApi', async () => {
    expect((await lazyApi.detect('bin/deploy', { content: bashScript }).load())?.slug).toBe('bash');
    expect(lazyApi.detectAll('bin/run', { content: pythonScript }).slugs()).toEqual(['python']);
    expect(lazyApi.detectAll('script.py', { content: bashScript }).slugs()).toEqual(['python']);
    expect(lazyApi.detectAll('bin/deploy').slugs()).toEqual([]);
  });
});
