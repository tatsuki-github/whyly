import type { UnitPrerequisiteSeed, UnitSeed } from '@/features/curriculum/data/units.seed';

/**
 * Batch 2 MEXT expansion: 24 additional junior-high units across all 5 subjects
 * (Math +4, English +5, Science +5, Social +5, Japanese +5) -> 101 junior-high units total.
 */
export const BATCH2_UNITS_SEED: readonly UnitSeed[] = [
  // ===== Math (+4 -> 33 J1-J3 / 40 total) =====
  {
    id: 'j1_prime_factors',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '素因数分解と約数・倍数',
    summary30s:
      '素数は「1より大きい自然数のうち、1とその数でしか割れない数」（1は素数じゃないよ！）。2以上の自然数はすべて素数だけのかけ算に分解できるよ。',
    keyFormulaTex: '12 = 2^2 \\times 3',
  },
  {
    id: 'j2_parallelogram_cond',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: '図形',
    title: '平行四辺形になるための5条件',
    summary30s:
      '「2組の向かい合う辺が平行」以外にも、長さや角、対角線の交わり方、さらに「1組が平行かつ等しい」の計5つで証明できるよ！',
    keyFormulaTex: 'AB \\parallel DC,\\; AB = DC',
  },
  {
    id: 'j3_quadratic_formula',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '数と式',
    title: '二次方程式の解の公式と使い分け',
    summary30s:
      '因数分解で手早く解けないときの万能公式！まず係数を簡単にして、a・b・cの符号を間違えずに当てはめよう。',
    keyFormulaTex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
  },
  {
    id: 'j3_pythagorean_space',
    subjectId: 'math',
    gradeLevel: 9,
    domainCategory: '図形',
    title: '空間図形と三平方の定理',
    summary30s:
      '直方体の対角線は、まず底面の対角線を三平方で出してから高さと組んでもう1回三平方を使う2ステップだよ。',
    keyFormulaTex: 'd = \\sqrt{a^2 + b^2 + c^2}',
  },

  // ===== English (+5 -> 17 total) =====
  {
    id: 'eng_j1_pronouns_plural',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '名詞の複数形と人称代名詞（格変化）',
    summary30s:
      '「私は(I)・私の(my)・私を／私に(me)・私のもの(mine)」のように文中の役割で形が変わるよ。名詞の複数形（多くは -s / -es）とあわせて押さえよう。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_wh_questions',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '疑問詞（who / what / where / when / how）',
    summary30s:
      'いちばん知りたい情報を文の先頭に置き、その直後は普通の疑問文（be動詞 or do/does/did/can）の語順を続けるよ（主語をたずねる疑問文はそのまま動詞へ）。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_modals',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '助動詞（must / have to / should / may）',
    summary30s:
      '助動詞の後ろは必ず動詞の原形！否定文の must not（禁止）と don’t have to（不要）の逆転ポイントに注意しよう。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_conjunctions',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '接続詞（when / if / because / that）',
    summary30s:
      '2つの文を論理的につなぐ接着剤。時や条件を表す副詞節の when / if の中では、未来のことでも現在形を使うルールがよくテストに出るよ！',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_indirect_questions',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '読解・表現',
    title: '間接疑問文（疑問詞＋主語＋動詞の語順）',
    summary30s:
      '疑問文が文の中に埋め込まれたときは、もう疑問の語順ではなく「ふつうの文（主語→動詞）」に戻すのがルールだよ。',
    keyFormulaTex: null,
  },

  // ===== Science (+5 -> 17 total) =====
  {
    id: 'sci_j1_gases_changes',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '化学',
    title: '気体の性質と集め方・状態変化',
    summary30s:
      '水に溶けにくい気体は水上置換法！よく溶けるなら空気より軽いか重いかで上方・下方置換法を選び分けるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j1_earthquakes_strata',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '地学',
    title: '地震（P波・S波）と地層・化石',
    summary30s:
      '速いP波が小さな揺れ（初期微動）、遅いS波が大きな揺れ（主要動）。この時間差は震源距離に比例して伸びるよ！',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j2_circuits_power',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '物理',
    title: '直列・並列回路と電力・磁界',
    summary30s:
      '電力（W）は「電圧（V）×電流（A）」。電力量（J）はさらに秒数をかけるだけ。直列は電流共通、並列は電圧共通！',
    keyFormulaTex: 'P = V \\times I',
  },
  {
    id: 'sci_j2_mass_conservation',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '化学',
    title: '質量保存の法則と化学変化',
    summary30s:
      '反応の前後で原子の数と種類が変わらないから全体の質量は一定！気体が逃げると軽く見え、酸素と結びつくと重く見えるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_work_buoyancy',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '物理',
    title: '仕事・仕事率と水圧・浮力',
    summary30s:
      '仕事（J）＝力（N）×動かした距離（m）。動滑車や斜面を使っても「仕事の大きさ」は変わらないのが大原則だよ！',
    keyFormulaTex: 'W = F \\times s',
  },

  // ===== Social (+5 -> 17 total) =====
  {
    id: 'soc_j1_world_regions',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '地理',
    title: '世界の諸地域（アジア・欧米・アフリカ）',
    summary30s:
      '地形・気候・歴史的背景をセットにすると、各州の農業（適地適作）や工業の特徴が理由ごとつながるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_jomon_yayoi_kofun',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '歴史',
    title: '縄文・弥生・古墳時代の暮らしと変化',
    summary30s:
      '狩猟採集と定住が始まった縄文から、水田稲作の広がりで貧富・身分の差が生まれた弥生、そして巨大な古墳とヤマト政権へ発展したよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_japanese_industry',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '地理',
    title: '日本の産業（農業・工業）と過疎・過密',
    summary30s:
      '太平洋ベルトに工業が集中した理由（原料輸入・消費地に便利）と、都市への人口集中・地方の過疎化をセットで見よう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_popular_rights',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '自由民権運動と大日本帝国憲法',
    summary30s:
      '国会開設を求める自由民権運動を背景に、1889年に大日本帝国憲法が発布され翌年に第1回帝国議会が開かれたよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_finance_local_gov',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '金融（円高・円安）と地方自治',
    summary30s:
      '円高は「同じ円でたくさん外貨を買える」状態。輸入品は安くなる一方、日本の輸出品は海外で高く見えやすいよ。',
    keyFormulaTex: null,
  },

  // ===== Japanese (+5 -> 17 total) =====
  {
    id: 'jpn_j1_word_origin',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '和語・漢語・外来語の特徴と使い分け',
    summary30s:
      '日本古来の和語（やわらかい）、中国由来の漢語（かたい・簡潔）、欧米などからの外来語（新しい概念）を使い分けるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_adverb_modifiers',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '連体詞と副詞の見分け方',
    summary30s:
      '活用がない自立語のうち、名詞（体言）を修飾するなら連体詞、動詞や形容詞（用言）を修飾するなら副詞だよ！',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_particles_aux',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '助詞と助動詞の違い・識別',
    summary30s:
      'どちらも付属語！形が変わる（活用する）なら助動詞、形が変わらないなら助詞。さらに文脈で役割を見分けよう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_conjugation_forms',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '活用形（未然〜命令）の見抜き方',
    summary30s:
      '動詞では「直後に続く語」で見抜けるよ！ない＝未然、ます＝連用、。＝終止、とき＝連体、ば＝仮定、！＝命令（形容詞・形容動詞には命令形がなく、「ない」は連用形に続く）。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_classics_works',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '古典',
    title: '代表古典作品（枕草子・徒然草・平家物語）',
    summary30s:
      '成立時代とジャンル（随筆・軍記物語など）と冒頭フレーズをセットで押さえると、鑑賞や知識問題で迷わないよ。',
    keyFormulaTex: null,
  },
];

export const BATCH2_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  // Math
  {
    unitId: 'j1_prime_factors',
    prerequisiteUnitId: 'elem_order_of_ops',
    strength: 2,
    reasonTemplate: 'かけ算・わり算と約分の感覚が素因数分解の土台だよ',
  },
  {
    unitId: 'j2_parallelogram_cond',
    prerequisiteUnitId: 'j2_triangles_quads',
    strength: 3,
    reasonTemplate: '定義と性質の区別ができると5条件を使いこなせるよ',
  },
  {
    unitId: 'j3_quadratic_formula',
    prerequisiteUnitId: 'j3_square_roots',
    strength: 3,
    reasonTemplate: 'ルートの中を簡単にする計算と有理化がそのまま必要だよ',
  },
  {
    unitId: 'j3_quadratic_formula',
    prerequisiteUnitId: 'j3_quadratic_eq',
    strength: 3,
    reasonTemplate: '右辺を0にそろえる形づくりが共通の出発点だよ',
  },
  {
    unitId: 'j3_pythagorean_space',
    prerequisiteUnitId: 'j3_pythagorean',
    strength: 3,
    reasonTemplate: '平面の直角三角形で2回三平方を使うだけだよ',
  },
  {
    unitId: 'j3_pythagorean_space',
    prerequisiteUnitId: 'j1_solid_geometry',
    strength: 2,
    reasonTemplate: '立体を平面に切り開いて断面を見る力が活きるよ',
  },

  // English
  {
    unitId: 'eng_j1_pronouns_plural',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 2,
    reasonTemplate: '主語の位置（I/he/she）と be動詞の対応が土台だよ',
  },
  {
    unitId: 'eng_j1_wh_questions',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 3,
    reasonTemplate: '疑問詞の後ろに普通の疑問文を続ける語順がカギだよ',
  },
  {
    unitId: 'eng_j2_modals',
    prerequisiteUnitId: 'eng_j1_third_singular',
    strength: 2,
    reasonTemplate: '助動詞の後ろは常に原形になるルールが共通だよ',
  },
  {
    unitId: 'eng_j2_conjunctions',
    prerequisiteUnitId: 'eng_j1_past_tense',
    strength: 2,
    reasonTemplate: 'つなぐ前後の文の時制をそろえて読む力が必要だよ',
  },
  {
    unitId: 'eng_j3_indirect_questions',
    prerequisiteUnitId: 'eng_j1_wh_questions',
    strength: 3,
    reasonTemplate: '普通の疑問詞の語順との違いを比べると一発でわかるよ',
  },

  // Science
  {
    unitId: 'sci_j1_gases_changes',
    prerequisiteUnitId: 'sci_j1_density',
    strength: 2,
    reasonTemplate: '空気より重いか軽いか（密度）が集め方の理由だよ',
  },
  {
    unitId: 'sci_j1_earthquakes_strata',
    prerequisiteUnitId: 'sci_j1_light_sound',
    strength: 2,
    reasonTemplate: '「速さのちがう2つの波の到達時間差」の考え方が共通だよ',
  },
  {
    unitId: 'sci_j2_circuits_power',
    prerequisiteUnitId: 'sci_j2_ohms_law',
    strength: 3,
    reasonTemplate: '直列・並列の電流と電圧の関係（V=RI）が土台だよ',
  },
  {
    unitId: 'sci_j2_mass_conservation',
    prerequisiteUnitId: 'sci_j2_chemical_reaction',
    strength: 3,
    reasonTemplate: '化学反応式で原子の数が保存されることが根拠そのものだよ',
  },
  {
    unitId: 'sci_j3_work_buoyancy',
    prerequisiteUnitId: 'sci_j1_pressure',
    strength: 3,
    reasonTemplate: '力（N）や水圧・面積の関係がそのまま浮力と仕事につながるよ',
  },

  // Social
  {
    unitId: 'soc_j1_world_regions',
    prerequisiteUnitId: 'soc_j1_climate',
    strength: 3,
    reasonTemplate: '気候帯の分布がそのまま各地域の農業・暮らしに直結するよ',
  },
  {
    unitId: 'soc_j1_ancient_japan',
    prerequisiteUnitId: 'soc_j1_jomon_yayoi_kofun',
    strength: 2,
    reasonTemplate: '古墳とヤマト政権の広がりが飛鳥・律令国家へつながるよ',
  },
  {
    unitId: 'soc_j2_japanese_industry',
    prerequisiteUnitId: 'soc_j2_japan_regions',
    strength: 3,
    reasonTemplate: '地形や交通・気候の特色が産業の立地理由になるよ',
  },
  {
    unitId: 'soc_j2_popular_rights',
    prerequisiteUnitId: 'soc_j2_meiji_restoration',
    strength: 3,
    reasonTemplate: '明治新政府の政策への不満から国会開設運動が広がったよ',
  },
  {
    unitId: 'soc_j3_finance_local_gov',
    prerequisiteUnitId: 'soc_j3_market_economy',
    strength: 3,
    reasonTemplate: '需要と供給で為替レート（円の値段）も動く仕組みは同じだよ',
  },

  // Japanese
  {
    unitId: 'jpn_j1_word_origin',
    prerequisiteUnitId: 'jpn_j1_sentence_structure',
    strength: 2,
    reasonTemplate: '語句のまとまりと文脈の働きを合わせて見抜くよ',
  },
  {
    unitId: 'jpn_j1_adverb_modifiers',
    prerequisiteUnitId: 'jpn_j1_parts_of_speech',
    strength: 3,
    reasonTemplate: '「活用がない自立語」のグループ分けが土台になるよ',
  },
  {
    unitId: 'jpn_j2_particles_aux',
    prerequisiteUnitId: 'jpn_j1_parts_of_speech',
    strength: 3,
    reasonTemplate: '付属語の中で「活用あり／なし」を見分けるのが出発点だよ',
  },
  {
    unitId: 'jpn_j2_conjugation_forms',
    prerequisiteUnitId: 'jpn_j2_conjugation',
    strength: 3,
    reasonTemplate: '活用の種類を押さえてから6つの活用形を見ると整理しやすいよ',
  },
  {
    unitId: 'jpn_j3_classics_works',
    prerequisiteUnitId: 'jpn_j2_kobun_basics',
    strength: 3,
    reasonTemplate: '歴史的仮名遣いや主語補完のコツが作品読解にそのまま効くよ',
  },
];
