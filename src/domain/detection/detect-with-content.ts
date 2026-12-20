import { detectLanguageSlugs } from '@/domain/detection/detect-slugs';
import { detectLanguageSlugByShebang } from '@/domain/detection/shebang';
import type { LanguageSlug } from '@/domain/language/registry';

export interface DetectOptions {
  /**
   * File content used when the filename alone does not match any language.
   *
   * Only the shebang line is read, so `#!/usr/bin/env python3` detects Python for an
   * extensionless script. A filename match always wins over the shebang.
   */
  content?: string;
}

/**
 * Detects every language slug for a filename, best match first, falling back to the
 * shebang in `options.content` when the filename does not match anything.
 */
export const detectSlugsWithContent = (
  filename: string,
  options?: DetectOptions,
): LanguageSlug[] => {
  const slugs = detectLanguageSlugs(filename);

  if (slugs.length > 0 || options?.content === undefined) {
    return slugs;
  }

  const shebangSlug = detectLanguageSlugByShebang(options.content);

  return shebangSlug ? [shebangSlug] : [];
};
