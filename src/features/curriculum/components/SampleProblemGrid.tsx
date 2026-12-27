'use client';

import {
  ProblemShareModal,
  type ProblemShareTarget,
} from '@/features/curriculum/components/ProblemShareModal';
import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import {
  ASPECT_LABELS,
  DIFFICULTY_LABELS,
  type SampleProgressStatus,
  getDisplayGradeBadge,
} from '@/features/curriculum/domain/practice-filter';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import { buildProblemShareContent } from '@/shared/share/share-utils';
import { MathInlineText } from '@/shared/ui/MathMarkdown';
import { ArrowRight, Bookmark, CheckCircle2, Loader2, RotateCcw, Share2 } from 'lucide-react';
import Link from 'next/link';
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
  // Math aspect expansion (+66 problems: 33 units × [knowledge basic + thinking applied])
  sample_j1_signed_add_sub_kb: '数直線図解',
  sample_j1_signed_add_sub_ta: '比較表図解',
  sample_j1_signed_mul_div_kb: 'ステップ図解',
  sample_j1_signed_mul_div_ta: '比較表図解',
  sample_j1_algebraic_expr_kb: 'ステップ図解',
  sample_j1_algebraic_expr_ta: '比較表図解',
  sample_j1_linear_eq_kb: '天秤図解',
  sample_j1_linear_eq_ta: 'ステップ図解',
  sample_j1_eq_word_kb: 'ステップ図解',
  sample_j1_eq_word_ta: '比較表図解',
  sample_j1_proportion_kb: 'ステップ図解',
  sample_j1_proportion_ta: 'グラフ図解',
  sample_j1_inverse_prop_kb: 'ステップ図解',
  sample_j1_inverse_prop_ta: '比較表図解',
  sample_j1_plane_geometry_kb: 'ステップ図解',
  sample_j1_plane_geometry_ta: '比較表図解',
  sample_j1_solid_geometry_kb: 'ステップ図解',
  sample_j1_solid_geometry_ta: '比較表図解',
  sample_j1_data_basic_kb: 'ステップ図解',
  sample_j1_data_basic_ta: '比較表図解',
  sample_j1_prime_factors_kb: 'ステップ図解',
  sample_j1_prime_factors_ta: '比較表図解',
  sample_j2_polynomial_ops_kb: 'ステップ図解',
  sample_j2_polynomial_ops_ta: 'ステップ図解',
  sample_j2_literal_eq_kb: '天秤図解',
  sample_j2_literal_eq_ta: '比較表図解',
  sample_j2_simultaneous_eq_kb: 'ステップ図解',
  sample_j2_simultaneous_eq_ta: '比較表図解',
  sample_j2_simultaneous_word_kb: 'ステップ図解',
  sample_j2_simultaneous_word_ta: '比較表図解',
  sample_j2_linear_func_kb: 'グラフ図解',
  sample_j2_linear_func_ta: 'ステップ図解',
  sample_j2_linear_func_eq_kb: 'ステップ図解',
  sample_j2_linear_func_eq_ta: '比較表図解',
  sample_j2_parallel_angles_kb: 'ステップ図解',
  sample_j2_parallel_angles_ta: 'ステップ図解',
  sample_j2_congruence_proof_kb: '比較表図解',
  sample_j2_congruence_proof_ta: 'ステップ図解',
  sample_j2_triangles_quads_kb: 'ステップ図解',
  sample_j2_triangles_quads_ta: '比較表図解',
  sample_j2_probability_kb: 'ステップ図解',
  sample_j2_probability_ta: '比較表図解',
  sample_j2_parallelogram_cond_kb: 'ステップ図解',
  sample_j2_parallelogram_cond_ta: '比較表図解',
  sample_j3_expand_poly_kb: 'ステップ図解',
  sample_j3_expand_poly_ta: '比較表図解',
  sample_j3_factorization_kb: 'ステップ図解',
  sample_j3_factorization_ta: '比較表図解',
  sample_j3_square_roots_kb: 'ステップ図解',
  sample_j3_square_roots_ta: '比較表図解',
  sample_j3_quadratic_eq_kb: 'ステップ図解',
  sample_j3_quadratic_eq_ta: '比較表図解',
  sample_j3_quadratic_formula_kb: 'ステップ図解',
  sample_j3_quadratic_formula_ta: '比較表図解',
  sample_j3_quadratic_func_kb: 'ステップ図解',
  sample_j3_quadratic_func_ta: '比較表図解',
  sample_j3_similarity_kb: 'ステップ図解',
  sample_j3_similarity_ta: '比較表図解',
  sample_j3_circle_angles_kb: 'ステップ図解',
  sample_j3_circle_angles_ta: '比較表図解',
  sample_j3_pythagorean_kb: 'ステップ図解',
  sample_j3_pythagorean_ta: '比較表図解',
  sample_j3_pythagorean_space_kb: 'ステップ図解',
  sample_j3_pythagorean_space_ta: '比較表図解',
  sample_j3_sampling_kb: 'ステップ図解',
  sample_j3_sampling_ta: '比較表図解',
  // Non-math 4 subjects aspect expansion (+136 problems -> 303/303 total)
  sample_eng_j1_be_vs_do_kb: 'ステップ図解',
  sample_eng_j1_be_vs_do_ta: '比較表図解',
  sample_eng_j1_third_singular_kb: 'ステップ図解',
  sample_eng_j1_third_singular_ta: '比較表図解',
  sample_eng_j1_progressive_kb: 'ステップ図解',
  sample_eng_j1_progressive_ta: '比較表図解',
  sample_eng_j1_past_tense_kb: 'ステップ図解',
  sample_eng_j1_past_tense_ta: '比較表図解',
  sample_eng_j2_future_kb: 'ステップ図解',
  sample_eng_j2_future_ta: '比較表図解',
  sample_eng_j2_infinitive_kb: '比較表図解',
  sample_eng_j2_infinitive_ta: 'ステップ図解',
  sample_eng_j2_gerund_kb: 'ステップ図解',
  sample_eng_j2_gerund_ta: '比較表図解',
  sample_eng_j2_comparison_kb: 'ステップ図解',
  sample_eng_j2_comparison_ta: '比較表図解',
  sample_eng_j3_passive_kb: 'ステップ図解',
  sample_eng_j3_passive_ta: '比較表図解',
  sample_eng_j3_present_perfect_kb: '比較表図解',
  sample_eng_j3_present_perfect_ta: '比較表図解',
  sample_eng_j3_participle_kb: '比較表図解',
  sample_eng_j3_participle_ta: 'ステップ図解',
  sample_eng_j3_relative_pronoun_kb: '比較表図解',
  sample_eng_j3_relative_pronoun_ta: 'ステップ図解',
  sample_eng_j1_pronouns_plural_kb: '比較表図解',
  sample_eng_j1_pronouns_plural_ta: '比較表図解',
  sample_eng_j1_wh_questions_kb: '比較表図解',
  sample_eng_j1_wh_questions_ta: 'ステップ図解',
  sample_eng_j2_modals_kb: 'ステップ図解',
  sample_eng_j2_modals_ta: '比較表図解',
  sample_eng_j2_conjunctions_kb: 'ステップ図解',
  sample_eng_j2_conjunctions_ta: '比較表図解',
  sample_eng_j3_indirect_questions_kb: 'ステップ図解',
  sample_eng_j3_indirect_questions_ta: '比較表図解',
  sample_sci_j1_density_kb: 'ステップ図解',
  sample_sci_j1_density_ta: '比較表図解',
  sample_sci_j1_plants_kb: 'ステップ図解',
  sample_sci_j1_plants_ta: '比較表図解',
  sample_sci_j1_light_sound_kb: 'ステップ図解',
  sample_sci_j1_light_sound_ta: '比較表図解',
  sample_sci_j1_pressure_kb: 'ステップ図解',
  sample_sci_j1_pressure_ta: '比較表図解',
  sample_sci_j2_chemical_reaction_kb: 'ステップ図解',
  sample_sci_j2_chemical_reaction_ta: '比較表図解',
  sample_sci_j2_cells_body_kb: '比較表図解',
  sample_sci_j2_cells_body_ta: '比較表図解',
  sample_sci_j2_ohms_law_kb: 'ステップ図解',
  sample_sci_j2_ohms_law_ta: '比較表図解',
  sample_sci_j2_weather_kb: 'ステップ図解',
  sample_sci_j2_weather_ta: '比較表図解',
  sample_sci_j3_ions_acids_kb: 'ステップ図解',
  sample_sci_j3_ions_acids_ta: '比較表図解',
  sample_sci_j3_genetics_kb: '比較表図解',
  sample_sci_j3_genetics_ta: '比較表図解',
  sample_sci_j3_motion_energy_kb: 'ステップ図解',
  sample_sci_j3_motion_energy_ta: '比較表図解',
  sample_sci_j3_astronomy_kb: 'ステップ図解',
  sample_sci_j3_astronomy_ta: '比較表図解',
  sample_sci_j1_gases_changes_kb: '比較表図解',
  sample_sci_j1_gases_changes_ta: '比較表図解',
  sample_sci_j1_earthquakes_strata_kb: '比較表図解',
  sample_sci_j1_earthquakes_strata_ta: 'ステップ図解',
  sample_sci_j2_circuits_power_kb: '比較表図解',
  sample_sci_j2_circuits_power_ta: 'ステップ図解',
  sample_sci_j2_mass_conservation_kb: 'ステップ図解',
  sample_sci_j2_mass_conservation_ta: '比較表図解',
  sample_sci_j3_work_buoyancy_kb: 'ステップ図解',
  sample_sci_j3_work_buoyancy_ta: '比較表図解',
  sample_soc_j1_timezone_kb: 'ステップ図解',
  sample_soc_j1_timezone_ta: '比較表図解',
  sample_soc_j1_climate_kb: '比較表図解',
  sample_soc_j1_climate_ta: '比較表図解',
  sample_soc_j1_ancient_japan_kb: '年表図解',
  sample_soc_j1_ancient_japan_ta: '比較表図解',
  sample_soc_j1_kamakura_muromachi_kb: '比較表図解',
  sample_soc_j1_kamakura_muromachi_ta: 'ステップ図解',
  sample_soc_j2_japan_regions_kb: 'ステップ図解',
  sample_soc_j2_japan_regions_ta: '比較表図解',
  sample_soc_j2_sengoku_edo_kb: '比較表図解',
  sample_soc_j2_sengoku_edo_ta: 'ステップ図解',
  sample_soc_j2_meiji_restoration_kb: '比較表図解',
  sample_soc_j2_meiji_restoration_ta: '年表図解',
  sample_soc_j2_modern_wars_kb: '年表図解',
  sample_soc_j2_modern_wars_ta: '比較表図解',
  sample_soc_j3_showa_postwar_kb: '比較表図解',
  sample_soc_j3_showa_postwar_ta: '年表図解',
  sample_soc_j3_constitution_kb: 'ステップ図解',
  sample_soc_j3_constitution_ta: '比較表図解',
  sample_soc_j3_three_powers_kb: '比較表図解',
  sample_soc_j3_three_powers_ta: '比較表図解',
  sample_soc_j3_market_economy_kb: 'ステップ図解',
  sample_soc_j3_market_economy_ta: '比較表図解',
  sample_soc_j1_world_regions_kb: 'ステップ図解',
  sample_soc_j1_world_regions_ta: '比較表図解',
  sample_soc_j1_jomon_yayoi_kofun_kb: '比較表図解',
  sample_soc_j1_jomon_yayoi_kofun_ta: 'ステップ図解',
  sample_soc_j2_japanese_industry_kb: '比較表図解',
  sample_soc_j2_japanese_industry_ta: '比較表図解',
  sample_soc_j2_popular_rights_kb: 'ステップ図解',
  sample_soc_j2_popular_rights_ta: '比較表図解',
  sample_soc_j3_finance_local_gov_kb: 'ステップ図解',
  sample_soc_j3_finance_local_gov_ta: '比較表図解',
  sample_jpn_j1_sentence_structure_kb: 'ステップ図解',
  sample_jpn_j1_sentence_structure_ta: '比較表図解',
  sample_jpn_j1_parts_of_speech_kb: '比較表図解',
  sample_jpn_j1_parts_of_speech_ta: '比較表図解',
  sample_jpn_j1_fiction_reading_kb: 'ステップ図解',
  sample_jpn_j1_fiction_reading_ta: 'ステップ図解',
  sample_jpn_j1_expository_main_idea_kb: '比較表図解',
  sample_jpn_j1_expository_main_idea_ta: 'ステップ図解',
  sample_jpn_j2_conjugation_kb: '比較表図解',
  sample_jpn_j2_conjugation_ta: '比較表図解',
  sample_jpn_j2_keigo_kb: '比較表図解',
  sample_jpn_j2_keigo_ta: 'ステップ図解',
  sample_jpn_j2_argument_structure_kb: '比較表図解',
  sample_jpn_j2_argument_structure_ta: 'ステップ図解',
  sample_jpn_j2_kobun_basics_kb: 'ステップ図解',
  sample_jpn_j2_kobun_basics_ta: '比較表図解',
  sample_jpn_j3_kanji_idioms_kb: '比較表図解',
  sample_jpn_j3_kanji_idioms_ta: '比較表図解',
  sample_jpn_j3_kanbun_kb: 'ステップ図解',
  sample_jpn_j3_kanbun_ta: 'ステップ図解',
  sample_jpn_j3_essay_writing_kb: 'ステップ図解',
  sample_jpn_j3_essay_writing_ta: 'ステップ図解',
  sample_jpn_j3_poetry_kb: '比較表図解',
  sample_jpn_j3_poetry_ta: '比較表図解',
  sample_jpn_j1_word_origin_kb: '比較表図解',
  sample_jpn_j1_word_origin_ta: '比較表図解',
  sample_jpn_j1_adverb_modifiers_kb: '比較表図解',
  sample_jpn_j1_adverb_modifiers_ta: '比較表図解',
  sample_jpn_j2_particles_aux_kb: '比較表図解',
  sample_jpn_j2_particles_aux_ta: '比較表図解',
  sample_jpn_j2_conjugation_forms_kb: '比較表図解',
  sample_jpn_j2_conjugation_forms_ta: 'ステップ図解',
  sample_jpn_j3_classics_works_kb: '年表図解',
  sample_jpn_j3_classics_works_ta: 'ステップ図解',
  // Batch 3 non-math 4 subjects expansion (+192 problems -> 495/495 total)
  sample_eng_j1_can_kb: 'ステップ図解',
  sample_eng_j1_can_core: '比較表図解',
  sample_eng_j1_can_ta: '比較表図解',
  sample_eng_j1_there_is_kb: '比較表図解',
  sample_eng_j1_there_is_core: 'ステップ図解',
  sample_eng_j1_there_is_ta: '比較表図解',
  sample_eng_j1_imperative_lets_kb: 'ステップ図解',
  sample_eng_j1_imperative_lets_core: '比較表図解',
  sample_eng_j1_imperative_lets_ta: '比較表図解',
  sample_eng_j1_prepositions_time_place_kb: '比較表図解',
  sample_eng_j1_prepositions_time_place_core: '比較表図解',
  sample_eng_j1_prepositions_time_place_ta: 'ステップ図解',
  sample_eng_j1_past_progressive_kb: 'ステップ図解',
  sample_eng_j1_past_progressive_core: '年表図解',
  sample_eng_j1_past_progressive_ta: '比較表図解',
  sample_eng_j2_svoo_give_kb: 'ステップ図解',
  sample_eng_j2_svoo_give_core: '比較表図解',
  sample_eng_j2_svoo_give_ta: 'ステップ図解',
  sample_eng_j2_svoc_call_kb: 'ステップ図解',
  sample_eng_j2_svoc_call_core: '比較表図解',
  sample_eng_j2_svoc_call_ta: '比較表図解',
  sample_eng_j2_look_like_kb: 'ステップ図解',
  sample_eng_j2_look_like_core: '比較表図解',
  sample_eng_j2_look_like_ta: '比較表図解',
  sample_eng_j2_comparative_patterns_kb: 'ステップ図解',
  sample_eng_j2_comparative_patterns_core: 'ステップ図解',
  sample_eng_j2_comparative_patterns_ta: '比較表図解',
  sample_eng_j2_reading_email_notice_kb: '比較表図解',
  sample_eng_j2_reading_email_notice_core: 'ステップ図解',
  sample_eng_j2_reading_email_notice_ta: '年表図解',
  sample_eng_j3_present_perfect_prog_kb: 'ステップ図解',
  sample_eng_j3_present_perfect_prog_core: '比較表図解',
  sample_eng_j3_present_perfect_prog_ta: '年表図解',
  sample_eng_j3_infinitive_svoc_kb: 'ステップ図解',
  sample_eng_j3_infinitive_svoc_core: '比較表図解',
  sample_eng_j3_infinitive_svoc_ta: 'ステップ図解',
  sample_eng_j3_how_to_it_for_kb: 'ステップ図解',
  sample_eng_j3_how_to_it_for_core: '比較表図解',
  sample_eng_j3_how_to_it_for_ta: '比較表図解',
  sample_eng_j3_subjunctive_kb: '年表図解',
  sample_eng_j3_subjunctive_core: '比較表図解',
  sample_eng_j3_subjunctive_ta: '比較表図解',
  sample_eng_j3_make_let_help_kb: 'ステップ図解',
  sample_eng_j3_make_let_help_core: '比較表図解',
  sample_eng_j3_make_let_help_ta: '比較表図解',
  sample_eng_j3_reading_speech_logic_kb: '比較表図解',
  sample_eng_j3_reading_speech_logic_core: 'ステップ図解',
  sample_eng_j3_reading_speech_logic_ta: '年表図解',
  sample_sci_j1_microscope_flowers_kb: 'ステップ図解',
  sample_sci_j1_microscope_flowers_core: '比較表図解',
  sample_sci_j1_microscope_flowers_ta: '比較表図解',
  sample_sci_j1_solutions_crystallization_kb: 'ステップ図解',
  sample_sci_j1_solutions_crystallization_core: '比較表図解',
  sample_sci_j1_solutions_crystallization_ta: 'ステップ図解',
  sample_sci_j1_lenses_images_kb: '数直線図解',
  sample_sci_j1_lenses_images_core: '比較表図解',
  sample_sci_j1_lenses_images_ta: 'ステップ図解',
  sample_sci_j1_volcanoes_rocks_kb: '比較表図解',
  sample_sci_j1_volcanoes_rocks_core: '比較表図解',
  sample_sci_j1_volcanoes_rocks_ta: '比較表図解',
  sample_sci_j1_vertebrates_invertebrates_kb: '比較表図解',
  sample_sci_j1_vertebrates_invertebrates_core: '比較表図解',
  sample_sci_j1_vertebrates_invertebrates_ta: '比較表図解',
  sample_sci_j2_oxidation_reduction_kb: '比較表図解',
  sample_sci_j2_oxidation_reduction_core: 'ステップ図解',
  sample_sci_j2_oxidation_reduction_ta: '比較表図解',
  sample_sci_j2_blood_excretion_kb: '比較表図解',
  sample_sci_j2_blood_excretion_core: 'ステップ図解',
  sample_sci_j2_blood_excretion_ta: '比較表図解',
  sample_sci_j2_nerves_reflex_kb: '比較表図解',
  sample_sci_j2_nerves_reflex_core: '年表図解',
  sample_sci_j2_nerves_reflex_ta: '年表図解',
  sample_sci_j2_magnetism_induction_kb: 'ステップ図解',
  sample_sci_j2_magnetism_induction_core: '比較表図解',
  sample_sci_j2_magnetism_induction_ta: 'ステップ図解',
  sample_sci_j2_air_pressure_fronts_kb: '比較表図解',
  sample_sci_j2_air_pressure_fronts_core: '比較表図解',
  sample_sci_j2_air_pressure_fronts_ta: '比較表図解',
  sample_sci_j3_battery_electrolysis_kb: '比較表図解',
  sample_sci_j3_battery_electrolysis_core: 'ステップ図解',
  sample_sci_j3_battery_electrolysis_ta: 'ステップ図解',
  sample_sci_j3_reproduction_evolution_kb: '比較表図解',
  sample_sci_j3_reproduction_evolution_core: '比較表図解',
  sample_sci_j3_reproduction_evolution_ta: '年表図解',
  sample_sci_j3_ecosystems_carbon_kb: 'ステップ図解',
  sample_sci_j3_ecosystems_carbon_core: 'ステップ図解',
  sample_sci_j3_ecosystems_carbon_ta: '比較表図解',
  sample_sci_j3_force_composition_inertia_kb: '数直線図解',
  sample_sci_j3_force_composition_inertia_core: '比較表図解',
  sample_sci_j3_force_composition_inertia_ta: '天秤図解',
  sample_sci_j3_uniform_accel_speed_kb: 'ステップ図解',
  sample_sci_j3_uniform_accel_speed_core: 'グラフ図解',
  sample_sci_j3_uniform_accel_speed_ta: 'グラフ図解',
  sample_sci_j3_solar_system_eclipses_kb: '比較表図解',
  sample_sci_j3_solar_system_eclipses_core: '比較表図解',
  sample_sci_j3_solar_system_eclipses_ta: '年表図解',
  sample_soc_j1_map_scale_contours_kb: '比較表図解',
  sample_soc_j1_map_scale_contours_core: 'ステップ図解',
  sample_soc_j1_map_scale_contours_ta: '数直線図解',
  sample_soc_j1_world_religions_life_kb: '比較表図解',
  sample_soc_j1_world_religions_life_core: '比較表図解',
  sample_soc_j1_world_religions_life_ta: '比較表図解',
  sample_soc_j1_ancient_civilizations_kb: '年表図解',
  sample_soc_j1_ancient_civilizations_core: 'ステップ図解',
  sample_soc_j1_ancient_civilizations_ta: '比較表図解',
  sample_soc_j1_nara_heian_culture_kb: '年表図解',
  sample_soc_j1_nara_heian_culture_core: '比較表図解',
  sample_soc_j1_nara_heian_culture_ta: '比較表図解',
  sample_soc_j1_muromachi_trade_culture_kb: '年表図解',
  sample_soc_j1_muromachi_trade_culture_core: 'ステップ図解',
  sample_soc_j1_muromachi_trade_culture_ta: '比較表図解',
  sample_soc_j2_kyushu_chugoku_kinki_kb: '比較表図解',
  sample_soc_j2_kyushu_chugoku_kinki_core: '比較表図解',
  sample_soc_j2_kyushu_chugoku_kinki_ta: 'ステップ図解',
  sample_soc_j2_chubu_kanto_tohoku_hokkaido_kb: '比較表図解',
  sample_soc_j2_chubu_kanto_tohoku_hokkaido_core: '比較表図解',
  sample_soc_j2_chubu_kanto_tohoku_hokkaido_ta: '比較表図解',
  sample_soc_j2_edo_reforms_culture_kb: '年表図解',
  sample_soc_j2_edo_reforms_culture_core: 'ステップ図解',
  sample_soc_j2_edo_reforms_culture_ta: '比較表図解',
  sample_soc_j2_industrial_revolutions_kb: '年表図解',
  sample_soc_j2_industrial_revolutions_core: 'ステップ図解',
  sample_soc_j2_industrial_revolutions_ta: '比較表図解',
  sample_soc_j2_treaty_revision_economy_kb: '年表図解',
  sample_soc_j2_treaty_revision_economy_core: 'ステップ図解',
  sample_soc_j2_treaty_revision_economy_ta: '比較表図解',
  sample_soc_j3_ww1_depression_kb: '年表図解',
  sample_soc_j3_ww1_depression_core: '比較表図解',
  sample_soc_j3_ww1_depression_ta: '比較表図解',
  sample_soc_j3_cold_war_modern_japan_kb: '年表図解',
  sample_soc_j3_cold_war_modern_japan_core: 'ステップ図解',
  sample_soc_j3_cold_war_modern_japan_ta: '年表図解',
  sample_soc_j3_elections_parties_kb: '比較表図解',
  sample_soc_j3_elections_parties_core: '比較表図解',
  sample_soc_j3_elections_parties_ta: 'ステップ図解',
  sample_soc_j3_taxes_fiscal_policy_kb: '比較表図解',
  sample_soc_j3_taxes_fiscal_policy_core: '比較表図解',
  sample_soc_j3_taxes_fiscal_policy_ta: '比較表図解',
  sample_soc_j3_labor_consumer_rights_kb: 'ステップ図解',
  sample_soc_j3_labor_consumer_rights_core: 'ステップ図解',
  sample_soc_j3_labor_consumer_rights_ta: '比較表図解',
  sample_soc_j3_international_un_sdgs_kb: '比較表図解',
  sample_soc_j3_international_un_sdgs_core: '比較表図解',
  sample_soc_j3_international_un_sdgs_ta: '年表図解',
  sample_jpn_j1_bunsetsu_relations_kb: '比較表図解',
  sample_jpn_j1_bunsetsu_relations_core: 'ステップ図解',
  sample_jpn_j1_bunsetsu_relations_ta: '比較表図解',
  sample_jpn_j1_nouns_conjunctions_kb: '比較表図解',
  sample_jpn_j1_nouns_conjunctions_core: 'ステップ図解',
  sample_jpn_j1_nouns_conjunctions_ta: '比較表図解',
  sample_jpn_j1_synonyms_antonyms_kb: '比較表図解',
  sample_jpn_j1_synonyms_antonyms_core: 'ステップ図解',
  sample_jpn_j1_synonyms_antonyms_ta: '比較表図解',
  sample_jpn_j1_paragraph_summary_kb: '比較表図解',
  sample_jpn_j1_paragraph_summary_core: 'ステップ図解',
  sample_jpn_j1_paragraph_summary_ta: '比較表図解',
  sample_jpn_j1_speech_memo_kb: 'ステップ図解',
  sample_jpn_j1_speech_memo_core: '比較表図解',
  sample_jpn_j1_speech_memo_ta: 'ステップ図解',
  sample_jpn_j2_adjectives_adjverbs_kb: '比較表図解',
  sample_jpn_j2_adjectives_adjverbs_core: 'ステップ図解',
  sample_jpn_j2_adjectives_adjverbs_ta: '比較表図解',
  sample_jpn_j2_compound_sentence_kb: '比較表図解',
  sample_jpn_j2_compound_sentence_core: 'ステップ図解',
  sample_jpn_j2_compound_sentence_ta: 'ステップ図解',
  sample_jpn_j2_passive_causative_kano_kb: '比較表図解',
  sample_jpn_j2_passive_causative_kano_core: 'ステップ図解',
  sample_jpn_j2_passive_causative_kano_ta: '比較表図解',
  sample_jpn_j2_perspective_expression_kb: '比較表図解',
  sample_jpn_j2_perspective_expression_core: 'ステップ図解',
  sample_jpn_j2_perspective_expression_ta: '比較表図解',
  sample_jpn_j2_kobun_words_kakarimusubi_kb: '比較表図解',
  sample_jpn_j2_kobun_words_kakarimusubi_core: '比較表図解',
  sample_jpn_j2_kobun_words_kakarimusubi_ta: 'ステップ図解',
  sample_jpn_j3_proverbs_yojijukugo_kb: '比較表図解',
  sample_jpn_j3_proverbs_yojijukugo_core: 'ステップ図解',
  sample_jpn_j3_proverbs_yojijukugo_ta: '比較表図解',
  sample_jpn_j3_kanbun_syntax_kb: '比較表図解',
  sample_jpn_j3_kanbun_syntax_core: 'ステップ図解',
  sample_jpn_j3_kanbun_syntax_ta: '比較表図解',
  sample_jpn_j3_kanbun_poetry_kb: '比較表図解',
  sample_jpn_j3_kanbun_poetry_core: '比較表図解',
  sample_jpn_j3_kanbun_poetry_ta: 'ステップ図解',
  sample_jpn_j3_rhetorical_devices_kb: '比較表図解',
  sample_jpn_j3_rhetorical_devices_core: '比較表図解',
  sample_jpn_j3_rhetorical_devices_ta: 'ステップ図解',
  sample_jpn_j3_data_chart_reading_kb: 'ステップ図解',
  sample_jpn_j3_data_chart_reading_core: '比較表図解',
  sample_jpn_j3_data_chart_reading_ta: '比較表図解',
  // 2021 MEXT mandatory gaps (+9 problems -> 504/504 total)
  sample_j1_cumulative_freq_kb: 'ステップ図解',
  sample_j1_cumulative_freq_core: '数直線図解',
  sample_j1_cumulative_freq_ta: '比較表図解',
  sample_j2_box_plot_kb: 'ステップ図解',
  sample_j2_box_plot_core: '比較表図解',
  sample_j2_box_plot_ta: '比較表図解',
  sample_sci_j3_daniell_cell_kb: '比較表図解',
  sample_sci_j3_daniell_cell_core: 'ステップ図解',
  sample_sci_j3_daniell_cell_ta: '比較表図解',
  sample_jpn_j3_letter_report_format_kb: '年表図解',
  sample_jpn_j3_letter_report_format_core: '年表図解',
  sample_jpn_j3_letter_report_format_ta: '比較表図解',
};

export function SampleProblemGrid({
  samples,
  progressBySampleId,
  pinnedUnitIds,
  onTogglePinUnit,
}: {
  samples: readonly SampleProblemRecord[];
  progressBySampleId?: Readonly<Record<string, SampleProgressStatus>>;
  pinnedUnitIds?: ReadonlySet<string>;
  onTogglePinUnit?: (unitId: string) => void;
}) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shareSampleId, setShareSampleId] = useState<string | null>(null);
  const shareSample = samples.find((s) => s.id === shareSampleId) ?? null;
  const shareTarget: ProblemShareTarget | null = shareSample
    ? {
        subLabel: `${getSubjectMeta(shareSample.subjectId).shortName}・${formatGradeLabel(shareSample.gradeLevel)}`,
        heading: shareSample.title,
        content: buildProblemShareContent({
          id: shareSample.id,
          subjectId: getSubjectMeta(shareSample.subjectId).id,
          gradeLevel: shareSample.gradeLevel,
          title: shareSample.title,
          mode: 'challenge',
        }),
        note: 'ログイン不要で、相手もそのまま同じ問題から1分カードを試せます。',
      }
    : null;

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

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {samples.map((sample) => {
          const isLoading = loadingId === sample.id;
          const diagramBadge = DIAGRAM_BADGE_MAP[sample.id] ?? '図解つき';
          const subjectMeta = getSubjectMeta(sample.subjectId);
          const progressStatus = progressBySampleId?.[sample.id];
          const isPinned = pinnedUnitIds?.has(sample.unitId) ?? false;
          return (
            <article
              key={sample.id}
              className="flex h-full flex-col rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong sm:p-[18px]"
            >
              {/* Calm metadata line */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex shrink-0 items-center whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-semibold ${subjectMeta.badgeClassName}`}
                >
                  {subjectMeta.shortName}・{getDisplayGradeBadge(sample)}
                </span>
                {progressStatus === 'needs_review' ? (
                  <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded bg-vermilion-50 px-2 py-0.5 text-[11px] font-semibold text-vermilion-700">
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    要復習
                  </span>
                ) : progressStatus === 'completed' ? (
                  <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded bg-insight-50 px-2 py-0.5 text-[11px] font-semibold text-insight-700">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    クリア済
                  </span>
                ) : progressStatus === 'in_progress' ? (
                  <span className="shrink-0 whitespace-nowrap rounded bg-hint-50 px-2 py-0.5 text-[11px] font-semibold text-hint-700">
                    学習中
                  </span>
                ) : (
                  <span className="shrink-0 whitespace-nowrap text-[11px] text-ink-muted">
                    {diagramBadge}
                  </span>
                )}
              </div>

              {/* Dominant title + quiet unit subtitle */}
              <h3 className="mt-3 text-[15px] font-bold leading-snug tracking-tight text-ink">
                {sample.title}
              </h3>
              <Link
                href={`/u/${sample.unitId}`}
                className="mt-0.5 block w-fit max-w-full truncate text-[11px] text-ink-muted underline-offset-2 hover:text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                {sample.unitTitle}
              </Link>

              {/* Flat ruled-note excerpt */}
              <p className="mt-3 line-clamp-2 flex-1 whitespace-pre-line border-l-2 border-border-strong bg-canvas/75 px-3 py-2 text-xs leading-relaxed text-ink-secondary">
                <MathInlineText text={sample.problemText} />
              </p>

              {/* Clean hairline footer */}
              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border-subtle pt-3">
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-medium text-ink-secondary">
                    {ASPECT_LABELS[sample.mextAspect]}・{DIFFICULTY_LABELS[sample.difficulty]}
                  </span>
                  <span className="block truncate text-[10px] text-ink-muted">
                    {STUCK_TYPE_LABELS[sample.defaultStuckType].label}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {onTogglePinUnit ? (
                    <button
                      type="button"
                      aria-pressed={isPinned}
                      aria-label={
                        isPinned
                          ? `${sample.unitTitle}をテスト範囲から外す`
                          : `${sample.unitTitle}をテスト範囲に追加`
                      }
                      onClick={() => onTogglePinUnit(sample.unitId)}
                      className={`inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1 ${
                        isPinned
                          ? 'border-brand-600 bg-brand-50 text-brand-700'
                          : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={isPinned ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    aria-label={`${sample.title}をシェア`}
                    onClick={() => setShareSampleId(sample.id)}
                    className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1"
                  >
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={loadingId !== null}
                    onClick={() => void handleStartSample(sample)}
                    className={`inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1 ${
                      progressStatus === 'needs_review'
                        ? 'bg-vermilion-600 text-white hover:bg-vermilion-700'
                        : progressStatus === 'completed'
                          ? 'border border-border-strong bg-surface text-ink hover:bg-surface-muted'
                          : 'bg-ink text-white hover:bg-brand-700'
                    }`}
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
              </div>
            </article>
          );
        })}
      </div>

      <ProblemShareModal target={shareTarget} onClose={() => setShareSampleId(null)} />
    </div>
  );
}
