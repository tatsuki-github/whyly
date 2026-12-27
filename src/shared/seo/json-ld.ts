import { WHYLY_SITE_URL, toSafePublicUrl } from '@/shared/share/share-utils';

const SAFE_UNIT_ID_REGEX = /^[a-z0-9_]{1,64}$/;

export function isValidUnitId(id: string): boolean {
  return SAFE_UNIT_ID_REGEX.test(id);
}

/**
 * Serializes JSON-LD safely for embedding inside <script type="application/ld+json">.
 * Escapes HTML/script breakout characters and JS line separators.
 */
export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toSafePublicUrl(item.path),
    })),
  };
}

export function buildUnitLearningResourceJsonLd(params: {
  readonly unitId: string;
  readonly title: string;
  readonly description: string;
  readonly subjectName: string;
  readonly gradeLabel: string;
  readonly domainCategory: string;
  readonly problemIds: readonly string[];
}): Record<string, unknown> {
  const url = toSafePublicUrl(`/u/${encodeURIComponent(params.unitId)}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${params.title}｜${params.subjectName}・${params.gradeLabel}`,
    description: params.description,
    url,
    inLanguage: 'ja',
    learningResourceType: '単元解説・練習問題',
    educationalLevel: `中学${params.gradeLabel.replace(/^中/, '')}年`,
    about: {
      '@type': 'Thing',
      name: `${params.subjectName} ${params.domainCategory} ${params.title}`,
    },
    isAccessibleForFree: true,
    provider: {
      '@type': 'Organization',
      name: 'ワイリー（Whyly）',
      url: WHYLY_SITE_URL,
    },
    hasPart: params.problemIds.map((pid) => ({
      '@type': 'LearningResource',
      url: toSafePublicUrl(`/p/${encodeURIComponent(pid)}`),
    })),
  };
}

export function buildProblemLearningResourceJsonLd(params: {
  readonly sampleId: string;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly title: string;
  readonly description: string;
  readonly subjectName: string;
  readonly gradeLabel: string;
  readonly aspectLabel: string;
  readonly ogImageUrl: string;
}): Record<string, unknown> {
  const url = toSafePublicUrl(`/p/${encodeURIComponent(params.sampleId)}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: params.title,
    description: params.description,
    url,
    image: toSafePublicUrl(params.ogImageUrl),
    inLanguage: 'ja',
    learningResourceType: `解説カード・${params.aspectLabel}`,
    educationalLevel: `中学${params.gradeLabel.replace(/^中/, '')}年`,
    isPartOf: {
      '@type': 'LearningResource',
      name: `${params.unitTitle}｜${params.subjectName}・${params.gradeLabel}`,
      url: toSafePublicUrl(`/u/${encodeURIComponent(params.unitId)}`),
    },
    about: {
      '@type': 'Thing',
      name: `${params.subjectName} ${params.unitTitle}`,
    },
    isAccessibleForFree: true,
    provider: {
      '@type': 'Organization',
      name: 'ワイリー（Whyly）',
      url: WHYLY_SITE_URL,
    },
  };
}
