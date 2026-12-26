'use client';

import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import type { SampleProgressStatus } from '@/features/curriculum/domain/practice-filter';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import { MathInlineText } from '@/shared/ui/MathMarkdown';
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const DIAGRAM_BADGE_MAP: Readonly<Record<string, string>> = {
  sample_j1_signed_sub: '数直線図解',
  sample_j1_linear_eq: '天秤図解',
  sample_j2_linear_func: 'グラフ図解',
  sample_j3_quadratic_eq: 'ステップ図解',
  sample_j1_algebraic_expr: 'ステップ図解',
  sample_j1_eq_word: '天秤図解',
  sample_j1_proportion: 'グラフ図解',
  sample_j1_plane_geometry: 'ステップ図解',
  sample_j2_simultaneous_eq: 'ステップ図解',
  sample_j2_literal_eq: '天秤図解',
  sample_j2_parallel_angles: 'ステップ図解',
  sample_j2_congruence_proof: 'ステップ図解',
  sample_j2_probability: 'ステップ図解',
  sample_j3_square_roots: '数直線図解',
  sample_j3_factorization: 'ステップ図解',
  sample_j3_quadratic_func: 'グラフ図解',
  sample_j3_circle_angles: 'ステップ図解',
  sample_j3_pythagorean: 'ステップ図解',
  sample_eng_j1_third_singular: '比較表図解',
  sample_eng_j2_infinitive_gerund: '比較表図解',
  sample_eng_j3_present_perfect: '比較表図解',
  sample_sci_j1_density: 'ステップ図解',
  sample_sci_j2_ohms_law: '比較表図解',
  sample_sci_j3_ions_acids: '比較表図解',
  sample_soc_j1_timezone: '数直線図解',
  sample_soc_j2_meiji_restoration: '年表図解',
  sample_soc_j3_three_powers: '比較表図解',
  sample_jpn_j1_parts_of_speech: '比較表図解',
  sample_jpn_j2_keigo: '比較表図解',
  sample_jpn_j3_kanbun: 'ステップ図解',
  // Library extra 47 units (77/77 coverage)
  sample_j1_signed_mul_div: '比較表図解',
  sample_j1_inverse_prop: '比較表図解',
  sample_j1_solid_geometry: 'ステップ図解',
  sample_j1_data_basic: '比較表図解',
  sample_j2_polynomial_ops: 'ステップ図解',
  sample_j2_simultaneous_word: 'ステップ図解',
  sample_j2_linear_func_eq: 'ステップ図解',
  sample_j2_triangles_quads: 'ステップ図解',
  sample_j3_expand_poly: 'ステップ図解',
  sample_j3_similarity: '比較表図解',
  sample_j3_sampling: 'ステップ図解',
  sample_eng_j1_be_vs_do: '比較表図解',
  sample_eng_j1_progressive: '比較表図解',
  sample_eng_j1_past_tense: '比較表図解',
  sample_eng_j2_future: '比較表図解',
  sample_eng_j2_infinitive: '比較表図解',
  sample_eng_j2_comparison: '比較表図解',
  sample_eng_j3_passive: '比較表図解',
  sample_eng_j3_participle: '比較表図解',
  sample_eng_j3_relative_pronoun: '比較表図解',
  sample_sci_j1_plants: '比較表図解',
  sample_sci_j1_light_sound: '比較表図解',
  sample_sci_j1_pressure: 'ステップ図解',
  sample_sci_j2_chemical_reaction: 'ステップ図解',
  sample_sci_j2_cells_body: '比較表図解',
  sample_sci_j2_weather: '比較表図解',
  sample_sci_j3_genetics: 'ステップ図解',
  sample_sci_j3_motion_energy: '比較表図解',
  sample_sci_j3_astronomy: 'ステップ図解',
  sample_soc_j1_climate: '比較表図解',
  sample_soc_j1_ancient_japan: '年表図解',
  sample_soc_j1_kamakura_muromachi: 'ステップ図解',
  sample_soc_j2_japan_regions: '比較表図解',
  sample_soc_j2_sengoku_edo: 'ステップ図解',
  sample_soc_j2_modern_wars: '年表図解',
  sample_soc_j3_showa_postwar: '年表図解',
  sample_soc_j3_constitution: '比較表図解',
  sample_soc_j3_market_economy: '比較表図解',
  sample_jpn_j1_sentence_structure: 'ステップ図解',
  sample_jpn_j1_fiction_reading: 'ステップ図解',
  sample_jpn_j1_expository_main_idea: '比較表図解',
  sample_jpn_j2_conjugation: '比較表図解',
  sample_jpn_j2_argument_structure: '比較表図解',
  sample_jpn_j2_kobun_basics: 'ステップ図解',
  sample_jpn_j3_kanji_idioms: '比較表図解',
  sample_jpn_j3_essay_writing: 'ステップ図解',
  sample_jpn_j3_poetry: '比較表図解',
  // Batch 2 extra 24 units (101/101 coverage)
  sample_j1_prime_factors: '比較表図解',
  sample_j2_parallelogram_cond: 'ステップ図解',
  sample_j3_quadratic_formula: '比較表図解',
  sample_j3_pythagorean_space: 'ステップ図解',
  sample_eng_j1_pronouns_plural: '比較表図解',
  sample_eng_j1_wh_questions: 'ステップ図解',
  sample_eng_j2_modals: '比較表図解',
  sample_eng_j2_conjunctions: '比較表図解',
  sample_eng_j3_indirect_questions: '比較表図解',
  sample_sci_j1_gases_changes: '比較表図解',
  sample_sci_j1_earthquakes_strata: '比較表図解',
  sample_sci_j2_circuits_power: 'ステップ図解',
  sample_sci_j2_mass_conservation: '比較表図解',
  sample_sci_j3_work_buoyancy: '比較表図解',
  sample_soc_j1_world_regions: '比較表図解',
  sample_soc_j1_jomon_yayoi_kofun: '年表図解',
  sample_soc_j2_japanese_industry: 'ステップ図解',
  sample_soc_j2_popular_rights: '年表図解',
  sample_soc_j3_finance_local_gov: '比較表図解',
  sample_jpn_j1_word_origin: '比較表図解',
  sample_jpn_j1_adverb_modifiers: '比較表図解',
  sample_jpn_j2_particles_aux: '比較表図解',
  sample_jpn_j2_conjugation_forms: 'ステップ図解',
  sample_jpn_j3_classics_works: '年表図解',
};

export function SampleProblemGrid({
  samples,
  progressBySampleId,
}: {
  samples: readonly SampleProblemRecord[];
  progressBySampleId?: Readonly<Record<string, SampleProgressStatus>>;
}) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleStartSample(sample: SampleProblemRecord): Promise<void> {
    if (loadingId) return;
    setLoadingId(sample.id);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          subjectId: sample.subjectId,
          inputMode: 'sample',
          sampleProblemId: sample.id,
          problemText: sample.problemText,
          stuckType: sample.defaultStuckType,
          learnerAttemptText: sample.sampleAttemptText ?? undefined,
        }),
      });
      const data = (await res.json()) as { sessionId?: string; detail?: string };
      if (!res.ok || !data.sessionId) {
        setErrorMsg(data.detail ?? 'サンプルを開けませんでした。もう一度試してね。');
        setLoadingId(null);
        return;
      }
      router.push(`/sessions/${data.sessionId}`);
    } catch {
      setErrorMsg('通信に失敗しました。少し時間をおいて試してね。');
      setLoadingId(null);
    }
  }

  return (
    <div className="space-y-3">
      {errorMsg ? (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-hint-50 px-4 py-3 text-sm text-hint-700"
        >
          {errorMsg}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {samples.map((sample) => {
          const isLoading = loadingId === sample.id;
          const diagramBadge = DIAGRAM_BADGE_MAP[sample.id] ?? '図解つき';
          const subjectMeta = getSubjectMeta(sample.subjectId);
          const progressStatus = progressBySampleId?.[sample.id];
          return (
            <article
              key={sample.id}
              className="group relative flex h-full flex-col rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs transition-all hover:border-brand-300 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${subjectMeta.badgeClassName}`}
                >
                  {subjectMeta.shortName}・{formatGradeLabel(sample.gradeLevel)}・{sample.unitTitle}
                </span>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-insight-50 px-2 py-0.5 text-xs font-medium text-insight-700">
                  {diagramBadge}
                </span>
                {progressStatus === 'needs_review' ? (
                  <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    要復習
                  </span>
                ) : progressStatus === 'completed' ? (
                  <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    クリア済
                  </span>
                ) : progressStatus === 'in_progress' ? (
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-hint-50 px-2 py-0.5 text-[11px] font-bold text-hint-700">
                    学習中
                  </span>
                ) : null}
              </div>

              <h3 className="mt-2.5 text-base font-bold text-ink">{sample.title}</h3>
              <p className="mt-1.5 line-clamp-2 flex-1 whitespace-pre-line rounded-xl bg-surface-muted/70 px-3 py-2 text-xs leading-relaxed text-ink-secondary">
                <MathInlineText text={sample.problemText} />
              </p>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="min-w-0 truncate text-[11px] text-ink-muted">
                  {STUCK_TYPE_LABELS[sample.defaultStuckType].label}
                </span>
                <button
                  type="button"
                  disabled={loadingId !== null}
                  onClick={() => void handleStartSample(sample)}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-brand-600 px-3.5 text-xs font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      準備中
                    </>
                  ) : (
                    <>
                      {progressStatus === 'needs_review'
                        ? '解き直す'
                        : progressStatus
                          ? 'もう一度'
                          : '1分で学ぶ'}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
