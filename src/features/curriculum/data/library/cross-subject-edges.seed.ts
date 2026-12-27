import type { UnitPrerequisiteSeed } from '@/features/curriculum/data/units.seed';

/**
 * MEXT-aligned cross-subject prerequisite edges linking quantitative, linguistic,
 * and analytical foundations across Math, Science, Social Studies, Japanese, and English.
 * Every edge strictly maintains prereq.gradeLevel <= unit.gradeLevel and DAG acyclicity.
 */
export const CROSS_SUBJECT_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  // 理科 ← 数学（比例・反比例・割合・一次方程式・等式変形・関数・確率）
  {
    unitId: 'sci_j1_density',
    prerequisiteUnitId: 'j1_proportion',
    strength: 3,
    reasonTemplate:
      '同じ物質なら質量と体積は比例し、体積を横軸・質量を縦軸にしたグラフの比例定数（傾き）が密度になるよ',
  },
  {
    unitId: 'sci_j1_solutions_crystallization',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 3,
    reasonTemplate: '質量パーセント濃度は「溶質 ÷ 溶液 × 100」の割合計算そのものだよ',
  },
  {
    unitId: 'sci_j1_pressure',
    prerequisiteUnitId: 'j1_inverse_prop',
    strength: 3,
    reasonTemplate: '同じ力なら面積が2倍で圧力は1/2倍になる反比例の関係だよ',
  },
  {
    unitId: 'sci_j1_pressure',
    prerequisiteUnitId: 'elem_fraction_calc',
    strength: 2,
    reasonTemplate: '圧力＝力 ÷ 面積のわり算や単位換算で分数の感覚を使うよ',
  },
  {
    unitId: 'sci_j1_light_sound',
    prerequisiteUnitId: 'j1_proportion',
    strength: 2,
    reasonTemplate: '音の伝わる距離と時間は比例する（速さが一定）関係だよ',
  },
  {
    unitId: 'sci_j2_ohms_law',
    prerequisiteUnitId: 'j1_linear_equations',
    strength: 3,
    reasonTemplate: 'V = RI に値を代入して未知の電流や抵抗を求める手順は一次方程式と同じだよ',
  },
  {
    unitId: 'sci_j2_ohms_law',
    prerequisiteUnitId: 'j1_proportion',
    strength: 3,
    reasonTemplate: '抵抗が一定なら、電流と電圧は原点を通る比例グラフになるよ',
  },
  {
    unitId: 'sci_j2_circuits_power',
    prerequisiteUnitId: 'j2_literal_eq',
    strength: 3,
    reasonTemplate: '電力 P = VI の公式変形は「特定の文字について解く」等式の変形だよ',
  },
  {
    unitId: 'sci_j2_chemical_reaction',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 2,
    reasonTemplate: '化合の質量比の問題では、一定になる質量比（割合）の考え方が土台だよ',
  },
  {
    unitId: 'sci_j2_mass_conservation',
    prerequisiteUnitId: 'j1_linear_equations',
    strength: 2,
    reasonTemplate: '反応の前後で質量が等しいというつり合いは方程式と同じ発想だよ',
  },
  {
    unitId: 'sci_j3_uniform_accel_speed',
    prerequisiteUnitId: 'j2_linear_function',
    strength: 3,
    reasonTemplate: '等速直線運動では時間と距離のグラフの傾きが速さを表す一次関数の見方だよ',
  },
  {
    unitId: 'sci_j3_motion_energy',
    prerequisiteUnitId: 'j3_quadratic_func',
    strength: 2,
    reasonTemplate:
      '運動エネルギーは「速さ」の2乗、斜面を転がり落ちる距離は「時間」の2乗に比例するよ',
  },
  {
    unitId: 'sci_j3_genetics',
    prerequisiteUnitId: 'j2_probability',
    strength: 3,
    reasonTemplate:
      '孫の代（Aa×Aa）での顕性・潜性の理論比（3：1）は樹形図や確率の組み合わせと同じ考え方だよ',
  },

  // 社会 ← 数学（時差・縮尺・税率とグラフ）
  {
    unitId: 'soc_j1_timezone',
    prerequisiteUnitId: 'j1_signed_add_sub',
    strength: 3,
    reasonTemplate: '東経・西経の差と時差計算は正負の数のひき算そのものだよ',
  },
  {
    unitId: 'soc_j1_map_scale_contours',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 3,
    reasonTemplate: '縮尺 1：25000 から実距離を出す計算は比・割合の基本だよ',
  },
  {
    unitId: 'soc_j3_taxes_fiscal_policy',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 2,
    reasonTemplate: '税率や歳入・歳出の割合グラフを読むには百分率の感覚が土台だよ',
  },

  // 国語・英語 ← 数学・国語（資料読解・文構造の転移）
  {
    unitId: 'jpn_j3_data_chart_reading',
    prerequisiteUnitId: 'j1_data_basic',
    strength: 3,
    reasonTemplate:
      '資料・グラフの読み取りでは平均値と中央値のずれや相対度数（割合）を見抜く視点が効くよ',
  },
  {
    unitId: 'eng_j1_be_vs_do',
    prerequisiteUnitId: 'jpn_j1_sentence_structure',
    strength: 2,
    reasonTemplate:
      '英語でも「主語＋述語」の骨格を見つける感覚が土台だよ（ただし「好き・持っている」のように状態を表す一般動詞もあるので注意）',
  },
];
