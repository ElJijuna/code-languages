import { describe, expectTypeOf, it } from 'vitest';
import type * as Root from '../src';
import type * as Api from '../src/api';
import { api } from '../src/api';
import type * as LazyApi from '../src/api-lazy';

describe('public types', () => {
  it('exports every request and info type from the root entry', () => {
    expectTypeOf(api.language('unknown')).toEqualTypeOf<Root.LanguageRequest>();
    expectTypeOf(api.languages()).toEqualTypeOf<Root.LanguageCollectionRequest>();
    expectTypeOf(api.runtime('node')).toEqualTypeOf<Root.RuntimeRequest>();
    expectTypeOf(api.packageManager('npm')).toEqualTypeOf<Root.PackageManagerRequest>();
    expectTypeOf<Root.BaseLocale>().toEqualTypeOf<'en' | 'es' | 'it' | 'fr' | 'de' | 'pt'>();
  });

  it('exports data and info types from code-languages/api', () => {
    expectTypeOf<Api.Language>().toEqualTypeOf<Root.Language>();
    expectTypeOf<Api.LocalizedLanguage>().toEqualTypeOf<Root.LocalizedLanguage>();
    expectTypeOf<Api.Locale>().toEqualTypeOf<Root.Locale>();
    expectTypeOf<Api.BaseLocale>().toEqualTypeOf<Root.BaseLocale>();
    expectTypeOf<Api.LanguageStatus>().toEqualTypeOf<Root.LanguageStatus>();
    expectTypeOf(api.runtime('node').info()).toEqualTypeOf<Api.RuntimeInfo | undefined>();
    expectTypeOf(api.packageManager('npm').info()).toEqualTypeOf<
      Api.PackageManagerInfo | undefined
    >();
  });

  it('exports data types from code-languages/api/lazy', () => {
    expectTypeOf<LazyApi.LocalizedLanguage>().toEqualTypeOf<Root.LocalizedLanguage>();
    expectTypeOf<LazyApi.Language>().toEqualTypeOf<Root.Language>();
    expectTypeOf<LazyApi.Locale>().toEqualTypeOf<Root.Locale>();
  });

  it('types collection slugs as catalog slugs', () => {
    expectTypeOf(api.languages().slugs()).toEqualTypeOf<Root.LanguageSlug[]>();
  });
});
