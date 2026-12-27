import {
  BATCH2_PREREQUISITES_SEED,
  BATCH2_UNITS_SEED,
} from '@/features/curriculum/data/library/batch2-units.seed';
import {
  BATCH3_PREREQUISITES_SEED,
  BATCH3_UNITS_SEED,
} from '@/features/curriculum/data/library/batch3-units.seed';
import { CROSS_SUBJECT_PREREQUISITES_SEED } from '@/features/curriculum/data/library/cross-subject-edges.seed';
import {
  MEXT2021_GAP_PREREQUISITES_SEED,
  MEXT2021_GAP_UNITS_SEED,
} from '@/features/curriculum/data/library/mext2021-gaps.seed';
import {
  OTHER_SUBJECTS_PREREQUISITES_SEED,
  OTHER_SUBJECTS_UNITS_SEED,
} from '@/features/curriculum/data/other-subjects-units.seed';
import type { SubjectId } from '@/features/curriculum/domain/subjects';

export interface UnitSeed {
  readonly id: string;
  readonly subjectId: SubjectId;
  readonly gradeLevel: 4 | 5 | 6 | 7 | 8 | 9;
  readonly domainCategory: string;
  readonly title: string;
  readonly summary30s: string;
  readonly keyFormulaTex: string | null;
}

export interface UnitPrerequisiteSeed {
  readonly unitId: string;
  readonly prerequisiteUnitId: string;
  readonly strength: 1 | 2 | 3;
  readonly reasonTemplate: string;
}

export const SUBJECTS_SEED = [
  { id: 'math', name: '中学数学', displayOrder: 1 },
  { id: 'english', name: '中学英語', displayOrder: 2 },
  { id: 'science', name: '中学理科', displayOrder: 3 },
  { id: 'social', name: '中学社会', displayOrder: 4 },
  { id: 'japanese', name: '中学国語', displayOrder: 5 },
] as const;

const MATH_UNITS_SEED: readonly UnitSeed[] = [
  // 小学算数前提（4〜6年）
  {
    id: 'elem_order_of_ops',
    subjectId: 'math',
    gradeLevel: 4,
    domainCategory: '数と式',
    title: '計算の順序ときまり',
    summary30s:
      '「かっこ → かけ算・わり算 → たし算・ひき算」の順で計算するよ。分配法則を使うと式をスッキリ分けられる。',
    keyFormulaTex: 'a(b + c) = ab + ac',
  },
  {
    id: 'elem_fraction_calc',
    subjectId: 'math',
    gradeLevel: 6,
    domainCategory: '数と式',
    title: '分数の通分・約分・四則',
    summary30s:
      'たし算・ひき算は分母をそろえる（通分）！わり算は「わる数の分母と分子をひっくり返してかける」だけ。',
    keyFormulaTex:
      '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} \\quad (b, c, d \\neq 0)',
  },
  {
    id: 'elem_decimal_calc',
    subjectId: 'math',
    gradeLevel: 5,
    domainCategory: '数と式',
    title: '小数の計算と位取り',
    summary30s:
      'たし算・ひき算は小数点をそろえ、かけ算・わり算は整数にしてから小数点の位置を戻そう。',
    keyFormulaTex: '0.3 = \\frac{3}{10}',
  },
  {
    id: 'elem_ratio_percent',
    subjectId: 'math',
    gradeLevel: 5,
    domainCategory: '数と式',
    title: '割合・百分率',
    summary30s:
      '「もとにする量」を1と見たときに「くらべる量」がいくつ分かを表す数。x%は 0.01x 倍と同じ！',
    keyFormulaTex: '\\text{くらべる量} = \\text{もとにする量} \\times \\text{割合}',
  },
  {
    id: 'elem_prop_basic',
    subjectId: 'math',
    gradeLevel: 6,
    domainCategory: '関数',
    title: '比例・反比例（算数）',
    summary30s:
      '片方が2倍、3倍になると、もう片方も2倍、3倍になるのが比例。もう片方が2分の1、3分の1になるのが反比例だよ。',
    keyFormulaTex: 'y = ax',
  },
  {
    id: 'elem_area_basic',
    subjectId: 'math',
    gradeLevel: 6,
    domainCategory: '図形',
    title: '三角形・四角形・円の面積',
    summary30s:
      '三角形は「底辺×高さ÷2」。円周は「直径×円周率」、円の面積は「半径×半径×円周率」だよ。',
    keyFormulaTex: 'S = \\frac{1}{2}ah',
  },
  {
    id: 'elem_angles_basic',
    subjectId: 'math',
    gradeLevel: 5,
    domainCategory: '図形',
    title: '三角形・多角形の角の和',
    summary30s:
      '一直線は180°、三角形の内角の和はいつでも180°。四角形は三角形2つ分なので360°になるよ。',
    keyFormulaTex: '\\angle A + \\angle B + \\angle C = 180^{\\circ}',
  },

  // 中学1年（grade 7）
  {
    id: 'j1_signed_add_sub',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '正負の数のたし算・ひき算',
    summary30s:
      '数直線で「+は右へ、−は左へ」進むイメージ。負の数をひくのは「反対の反対＝右へ進む（正の数をたす）」と同じ！',
    keyFormulaTex: 'a - (-b) = a + b',
  },
  {
    id: 'j1_signed_mul_div',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '正負の数のかけ算・わり算・累乗',
    summary30s:
      'マイナスが偶数個なら＋、奇数個なら−！(-3)² と -3² は「かっこまで2乗するか」で符号が変わるよ。',
    keyFormulaTex: '(-a) \\times (-b) = ab',
  },
  {
    id: 'j1_algebraic_expr',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '文字式の表し方・計算',
    summary30s:
      '文字は「中身がまだわからない箱」。文字の部分がまったく同じ項どうしだけ係数（前の数）をたし算・ひき算できるよ。',
    keyFormulaTex: '3x + 2x = 5x',
  },
  {
    id: 'j1_linear_equations',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '一次方程式と移項',
    summary30s:
      '方程式は左右がつり合う天秤。両辺に同じ操作をすればつり合ったまま！それが「移項すると符号が逆になる」正体だよ。',
    keyFormulaTex: 'x + b = c \\iff x = c - b',
  },
  {
    id: 'j1_eq_word_problems',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '一次方程式の文章題',
    summary30s:
      'まず「何を x と置くか」を決め、問題文の中の「同じ量になる関係（＝）」を1つ探して式に翻訳しよう。',
    keyFormulaTex: '\\text{速さ} \\times \\text{時間} = \\text{道のり}',
  },
  {
    id: 'j1_proportion',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '関数',
    title: '比例と座標・グラフ',
    summary30s:
      'y = ax は原点 (0, 0) を通るまっすぐな線。a は「xが1増えたときにyがどれだけ増えるか」の比例定数を表すよ。',
    keyFormulaTex: 'y = ax',
  },
  {
    id: 'j1_inverse_prop',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '関数',
    title: '反比例と双曲線',
    summary30s:
      'x と y をかけるといつでも同じ数 a（xy = a）になる関係。グラフは原点を通らないなめらかな2本の曲線だよ。',
    keyFormulaTex: 'y = \\frac{a}{x}',
  },
  {
    id: 'j1_plane_geometry',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '図形',
    title: '平面図形とおうぎ形',
    summary30s:
      'おうぎ形は「円をケーキみたいに切った一部」。弧の長さも面積も、円周の長さ・円の面積に「中心角÷360°」をかけるだけ！',
    keyFormulaTex: 'l = 2\\pi r \\times \\frac{a}{360}',
  },
  {
    id: 'j1_solid_geometry',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '図形',
    title: '空間図形・体積と表面積',
    summary30s:
      '柱は「底面積×高さ」。すい（とがった形）はそのぴったり3分の1！表面積は展開図で全部の面をたそう。',
    keyFormulaTex: 'V = \\frac{1}{3}Sh',
  },
  {
    id: 'j1_data_basic',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: 'データの活用',
    title: '度数分布・代表値（平均/中央/最頻値）',
    summary30s:
      '平均値は全員の合計を人数で割る。中央値は小さい順に並べたど真ん中（偶数個なら中央2つの平均）。最頻値は一番よく出る値（度数分布表では最も度数の多い階級の階級値）だよ。',
    keyFormulaTex: '\\text{相対度数} = \\frac{\\text{階級の度数}}{\\text{度数の合計}}',
  },

  // 中学2年（grade 8）
  {
    id: 'j2_polynomial_ops',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '数と式',
    title: '式の計算・単項式/多項式',
    summary30s:
      'かっこの前にマイナスがあったら、中の「全部の項」の符号をひっくり返すのが超重要ポイントだよ。',
    keyFormulaTex: '-(a - b) = -a + b',
  },
  {
    id: 'j2_literal_eq',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '数と式',
    title: '等式の変形',
    summary30s:
      '「y = 〜」のように指定された文字だけを左辺に1人で残す操作。一次方程式とまったく同じ手順で動かせるよ。',
    keyFormulaTex: 'S = \\frac{1}{2}ah \\implies h = \\frac{2S}{a}',
  },
  {
    id: 'j2_simultaneous_eq',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '数と式',
    title: '連立方程式（加減法・代入法）',
    summary30s:
      '文字が2つ（x, y）のときは式が2本あれば解ける！「どちらか1つの文字を消す」のがゴールだよ。',
    keyFormulaTex: '\\begin{cases} ax + by = c \\\\ dx + ey = f \\end{cases}',
  },
  {
    id: 'j2_simultaneous_word',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '数と式',
    title: '連立方程式の文章題',
    summary30s:
      '求めたい2つを x, y にして、「個数の関係」と「合計金額や距離の関係」など2つの等式を作ろう。',
    keyFormulaTex: 'x + y = N',
  },
  {
    id: 'j2_linear_function',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '関数',
    title: '一次関数とグラフ（傾き・切片）',
    summary30s:
      '比例のグラフを y軸の方向に b だけスライドしたもの！切片 b は「x=0 のスタート地点」、傾き a は「右に1進むと上にどれだけ進むか」。',
    keyFormulaTex: 'y = ax + b',
  },
  {
    id: 'j2_linear_func_eq',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '関数',
    title: '一次関数の式の求め方・交点',
    summary30s:
      '平行でない2直線の交点の座標は「両方の式を同時に満たす点」なので、2つの式を連立方程式で解くと一発で出るよ！',
    keyFormulaTex: 'a = \\frac{y_2 - y_1}{x_2 - x_1}',
  },
  {
    id: 'j2_parallel_angles',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '図形',
    title: '平行線と角（同位角・錯角）',
    summary30s:
      '2直線が平行なら、Zの形の「錯角」と同じ位置の「同位角」が等しくなる。外角＝となり合わない2内角の和も便利！',
    keyFormulaTex: '\\text{外角} = \\angle A + \\angle B',
  },
  {
    id: 'j2_congruence_proof',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '図形',
    title: '三角形の合同と証明',
    summary30s:
      '「ぴったり重なる」ことを3条件（3組の辺がそれぞれ等しい / 2組の辺とその間の角がそれぞれ等しい / 1組の辺とその両端の角がそれぞれ等しい）のどれかを使って論理的に示そう。',
    keyFormulaTex: '\\triangle ABC \\equiv \\triangle DEF',
  },
  {
    id: 'j2_triangles_quads',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '図形',
    title: '二等辺三角形・平行四辺形の性質',
    summary30s:
      '定義（もともとの約束）と性質（そこから分かること）を区別すると、証明で何を使えばいいか迷わないよ。',
    keyFormulaTex: 'AB = AC \\implies \\angle B = \\angle C',
  },
  {
    id: 'j2_probability',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: 'データの活用',
    title: '確率と樹形図',
    summary30s:
      '「全部で何通り？」と「あてはまるのは何通り？」を樹形図や表でもれなく数えて割り算するだけ！',
    keyFormulaTex: 'P = \\frac{a}{n}',
  },

  // 中学3年（grade 9）
  {
    id: 'j3_expand_poly',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '数と式',
    title: '多項式の展開・乗法公式',
    summary30s:
      '分配法則を4回やるショートカットが乗法公式！特に「たして真ん中・かけて後ろ」をリズムで覚えよう。',
    keyFormulaTex: '(x + a)(x + b) = x^2 + (a + b)x + ab',
  },
  {
    id: 'j3_factorization',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '数と式',
    title: '因数分解',
    summary30s:
      '展開のちょうど逆再生！まず「共通因数でくくれないか？」を見てから乗法公式の逆をあてはめるよ。',
    keyFormulaTex: 'x^2 - a^2 = (x + a)(x - a)',
  },
  {
    id: 'j3_square_roots',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '数と式',
    title: '平方根（√の計算・有理化）',
    summary30s:
      '√a は「2乗すると a になる0以上の数（a = 0 のときは 0）」。足し引きは同じ√どうしだけ！分母の√は上下に同じ√をかけて消そう。',
    keyFormulaTex: '(\\sqrt{a})^2 = a \\quad (a \\ge 0)',
  },
  {
    id: 'j3_quadratic_eq',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '数と式',
    title: '二次方程式（因数分解・解の公式）',
    summary30s:
      '「AB = 0 なら A=0 または B=0」が最強の武器！まず右辺を0にして因数分解、できなければ解の公式だよ。',
    keyFormulaTex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
  },
  {
    id: 'j3_quadratic_func',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '関数',
    title: '関数 y = ax² と変化の割合',
    summary30s:
      'xが2倍になるとyは4倍（2²倍）になる放物線！変化の割合は「yの増加量÷xの増加量」、直線の傾きと違って場所で変わるよ。',
    keyFormulaTex: 'y = ax^2',
  },
  {
    id: 'j3_similarity',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '図形',
    title: '図形の相似と平行線・比',
    summary30s:
      '形は同じで大きさだけ拡大・縮小した関係。相似比が m:n なら、平面図形の面積比（立体では表面積比）は m²:n²、立体の体積比は m³:n³ になるよ！',
    keyFormulaTex: '\\triangle ABC \\sim \\triangle DEF',
  },
  {
    id: 'j3_circle_angles',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '図形',
    title: '円周角の定理',
    summary30s:
      '同じ弧に対する円周角はその弧を除いた円周上のどの点にとっても同じで、中心角のちょうど半分！直径に対する円周角はいつでも90°だよ。',
    keyFormulaTex: '\\text{円周角} = \\frac{1}{2} \\times \\text{中心角}',
  },
  {
    id: 'j3_pythagorean',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '図形',
    title: '三平方の定理',
    summary30s:
      '直角三角形のいちばん長い辺（斜辺）をcとすると a² + b² = c² が成り立つ！距離や高さを出す万能ルールだよ。',
    keyFormulaTex: 'a^2 + b^2 = c^2',
  },
  {
    id: 'j3_sampling',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: 'データの活用',
    title: '標本調査',
    summary30s:
      '全部を調べられないとき、かたよりなく選んだ一部（標本）の割合を使って全体の数を比で予測するよ（全体N : 印M = 標本n : 標本の印m）。',
    keyFormulaTex: 'N : M = n : m',
  },
];

const MATH_UNIT_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  // 中1前提
  {
    unitId: 'j1_signed_add_sub',
    prerequisiteUnitId: 'elem_order_of_ops',
    strength: 2,
    reasonTemplate: '計算の順序や式の区切り方が土台になるよ',
  },
  {
    unitId: 'j1_signed_mul_div',
    prerequisiteUnitId: 'j1_signed_add_sub',
    strength: 3,
    reasonTemplate: '負の数の意味（反対向き）が符号ルールの根拠になるよ',
  },
  {
    unitId: 'j1_algebraic_expr',
    prerequisiteUnitId: 'j1_signed_add_sub',
    strength: 3,
    reasonTemplate: '係数どうしをまとめる計算で正負の計算を使うよ',
  },
  {
    unitId: 'j1_algebraic_expr',
    prerequisiteUnitId: 'elem_order_of_ops',
    strength: 3,
    reasonTemplate: 'かっこを外す分配法則の土台がここにあるよ',
  },
  {
    unitId: 'j1_linear_equations',
    prerequisiteUnitId: 'j1_algebraic_expr',
    strength: 3,
    reasonTemplate: '移項したあとに文字の部分が同じ項をまとめる力が必要だよ',
  },
  {
    unitId: 'j1_linear_equations',
    prerequisiteUnitId: 'elem_fraction_calc',
    strength: 2,
    reasonTemplate: '分数を含む方程式の分母をはらうときに使うよ',
  },
  {
    unitId: 'j1_eq_word_problems',
    prerequisiteUnitId: 'j1_linear_equations',
    strength: 3,
    reasonTemplate: '作った式を正確に解く手順がそのまま必要だよ',
  },
  {
    unitId: 'j1_eq_word_problems',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 2,
    reasonTemplate: '「〇%引き」などの割合を式に直すときにつまずきやすいよ',
  },
  {
    unitId: 'j1_proportion',
    prerequisiteUnitId: 'elem_prop_basic',
    strength: 3,
    reasonTemplate: '算数の比例にマイナスの範囲を広げたのが中1の比例だよ',
  },
  {
    unitId: 'j1_proportion',
    prerequisiteUnitId: 'j1_signed_mul_div',
    strength: 2,
    reasonTemplate: 'aが負の数のときの座標や値を求めるときに使うよ',
  },
  {
    unitId: 'j1_inverse_prop',
    prerequisiteUnitId: 'j1_proportion',
    strength: 2,
    reasonTemplate: '座標平面の読み方・点の打ち方をそのまま使うよ',
  },
  {
    unitId: 'j1_inverse_prop',
    prerequisiteUnitId: 'elem_fraction_calc',
    strength: 2,
    reasonTemplate: 'a/x の計算や代入で分数の扱いがカギになるよ',
  },
  {
    unitId: 'j1_plane_geometry',
    prerequisiteUnitId: 'elem_area_basic',
    strength: 3,
    reasonTemplate: '円の面積・円周の公式に割合（中心角/360）をかけるよ',
  },
  {
    unitId: 'j1_plane_geometry',
    prerequisiteUnitId: 'elem_fraction_calc',
    strength: 2,
    reasonTemplate: '中心角÷360°の約分でミスが起きやすいよ',
  },
  {
    unitId: 'j1_solid_geometry',
    prerequisiteUnitId: 'j1_plane_geometry',
    strength: 3,
    reasonTemplate: '円柱や円すいの底面・側面を計算する基礎になるよ',
  },
  {
    unitId: 'j1_data_basic',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 2,
    reasonTemplate: '相対度数は「全体に対する割合」の考え方だよ',
  },

  // 中2前提
  {
    unitId: 'j2_polynomial_ops',
    prerequisiteUnitId: 'j1_algebraic_expr',
    strength: 3,
    reasonTemplate: '同類項の整理とかっこの処理がレベルアップした形だよ',
  },
  {
    unitId: 'j2_polynomial_ops',
    prerequisiteUnitId: 'j1_signed_mul_div',
    strength: 2,
    reasonTemplate: '−(−b)=+b のような符号の分配でミスしやすいよ',
  },
  {
    unitId: 'j2_literal_eq',
    prerequisiteUnitId: 'j1_linear_equations',
    strength: 3,
    reasonTemplate: '移項・両辺を割る手順が文字になっても同じだよ',
  },
  {
    unitId: 'j2_simultaneous_eq',
    prerequisiteUnitId: 'j2_polynomial_ops',
    strength: 3,
    reasonTemplate: '式どうしをたし引きして1文字消すときに使うよ',
  },
  {
    unitId: 'j2_simultaneous_eq',
    prerequisiteUnitId: 'j1_linear_equations',
    strength: 3,
    reasonTemplate: '1文字消えたあとは一次方程式を解く流れになるよ',
  },
  {
    unitId: 'j2_simultaneous_word',
    prerequisiteUnitId: 'j2_simultaneous_eq',
    strength: 3,
    reasonTemplate: '連立方程式の計算が土台になるよ',
  },
  {
    unitId: 'j2_simultaneous_word',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 2,
    reasonTemplate: '食塩水や割引の問題では割合の式変換がカギだよ',
  },
  {
    unitId: 'j2_linear_function',
    prerequisiteUnitId: 'j1_proportion',
    strength: 3,
    reasonTemplate: '一次関数 y=ax+b は比例 y=ax を上下にずらしたものだよ',
  },
  {
    unitId: 'j2_linear_func_eq',
    prerequisiteUnitId: 'j2_linear_function',
    strength: 3,
    reasonTemplate: '傾きと切片の意味が式づくりの土台になるよ',
  },
  {
    unitId: 'j2_linear_func_eq',
    prerequisiteUnitId: 'j2_simultaneous_eq',
    strength: 3,
    reasonTemplate: '2直線の交点や2点から式を出すのに連立方程式を使うよ',
  },
  {
    unitId: 'j2_parallel_angles',
    prerequisiteUnitId: 'elem_angles_basic',
    strength: 3,
    reasonTemplate: '直線180°・三角形180°の感覚を土台に角度をたどるよ',
  },
  {
    unitId: 'j2_congruence_proof',
    prerequisiteUnitId: 'j2_parallel_angles',
    strength: 3,
    reasonTemplate: '証明で「等しい角」を見つける武器になるよ',
  },
  {
    unitId: 'j2_triangles_quads',
    prerequisiteUnitId: 'j2_congruence_proof',
    strength: 3,
    reasonTemplate: '図形の性質は三角形の合同証明から導かれるよ',
  },
  {
    unitId: 'j2_probability',
    prerequisiteUnitId: 'elem_fraction_calc',
    strength: 2,
    reasonTemplate: '確率の答えを約分する仕上げで使うよ',
  },

  // 中3前提
  {
    unitId: 'j3_expand_poly',
    prerequisiteUnitId: 'j2_polynomial_ops',
    strength: 3,
    reasonTemplate: '分配法則をくり返す計算の延長に展開公式があるよ',
  },
  {
    unitId: 'j3_factorization',
    prerequisiteUnitId: 'j3_expand_poly',
    strength: 3,
    reasonTemplate: '因数分解は展開を逆向きに見抜くパズルだよ',
  },
  {
    unitId: 'j3_square_roots',
    prerequisiteUnitId: 'j1_signed_mul_div',
    strength: 3,
    reasonTemplate: '2乗と符号の感覚が平方根の正負ルールにつながるよ',
  },
  {
    unitId: 'j3_square_roots',
    prerequisiteUnitId: 'j2_polynomial_ops',
    strength: 2,
    reasonTemplate: '同じ√を文字のようにまとめる考え方が似ているよ',
  },
  {
    unitId: 'j3_quadratic_eq',
    prerequisiteUnitId: 'j3_factorization',
    strength: 3,
    reasonTemplate: 'AB=0 の形にするため因数分解を最初に試すよ',
  },
  {
    unitId: 'j3_quadratic_eq',
    prerequisiteUnitId: 'j3_square_roots',
    strength: 3,
    reasonTemplate: '解の公式や2乗の形を作る変形で√の計算・整理を使うよ',
  },
  {
    unitId: 'j3_quadratic_func',
    prerequisiteUnitId: 'j2_linear_function',
    strength: 3,
    reasonTemplate: '変化の割合や変域の考え方は一次関数と共通だよ',
  },
  {
    unitId: 'j3_quadratic_func',
    prerequisiteUnitId: 'j1_signed_mul_div',
    strength: 2,
    reasonTemplate: '負のxを2乗したときの符号ミスに注意が必要だよ',
  },
  {
    unitId: 'j3_similarity',
    prerequisiteUnitId: 'j2_congruence_proof',
    strength: 3,
    reasonTemplate: '証明の書き方・対応順のそろえ方は合同とまったく同じだよ',
  },
  {
    unitId: 'j3_similarity',
    prerequisiteUnitId: 'j2_parallel_angles',
    strength: 2,
    reasonTemplate: '「2組の角が等しい」を見つけるのに錯角・同位角を使うよ',
  },
  {
    unitId: 'j3_circle_angles',
    prerequisiteUnitId: 'elem_angles_basic',
    strength: 2,
    reasonTemplate: '二等辺三角形の角や外角の定理と組み合わせて解くよ',
  },
  {
    unitId: 'j3_circle_angles',
    prerequisiteUnitId: 'j2_triangles_quads',
    strength: 2,
    reasonTemplate: '半径が等しいので二等辺三角形が隠れていることが多いよ',
  },
  {
    unitId: 'j3_pythagorean',
    prerequisiteUnitId: 'j3_square_roots',
    strength: 3,
    reasonTemplate: 'a²+b²=c² から辺の長さを戻すのに平方根を使うよ',
  },
  {
    unitId: 'j3_pythagorean',
    prerequisiteUnitId: 'j3_quadratic_eq',
    strength: 2,
    reasonTemplate: '辺に文字が入る応用問題では方程式を解く流れになるよ',
  },
  {
    unitId: 'j3_sampling',
    prerequisiteUnitId: 'elem_ratio_percent',
    strength: 3,
    reasonTemplate: '部分の割合から全体を推定する比率の計算だよ',
  },
];

export const UNITS_SEED: readonly UnitSeed[] = [
  ...MATH_UNITS_SEED,
  ...OTHER_SUBJECTS_UNITS_SEED,
  ...BATCH2_UNITS_SEED,
  ...BATCH3_UNITS_SEED,
  ...MEXT2021_GAP_UNITS_SEED,
];

export const UNIT_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  ...MATH_UNIT_PREREQUISITES_SEED,
  ...OTHER_SUBJECTS_PREREQUISITES_SEED,
  ...BATCH2_PREREQUISITES_SEED,
  ...BATCH3_PREREQUISITES_SEED,
  ...CROSS_SUBJECT_PREREQUISITES_SEED,
  ...MEXT2021_GAP_PREREQUISITES_SEED,
];
