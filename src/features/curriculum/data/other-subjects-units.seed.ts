import type { UnitPrerequisiteSeed, UnitSeed } from '@/features/curriculum/data/units.seed';

/**
 * MEXT-aligned unit DAG seeds for English, Science, Social Studies, and Japanese
 * (Grades 7–9 / 中1〜中3). 12 units + 12 edges per subject = 48 units + 48 edges.
 */
export const OTHER_SUBJECTS_UNITS_SEED: readonly UnitSeed[] = [
  // ===== 中学英語 (english: 12 units) =====
  {
    id: 'eng_j1_be_vs_do',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: 'be動詞と一般動詞の使い分け',
    summary30s:
      '「＝（状態・イコール）」なら be動詞、「動作・気持ち・所有（する・好き・持つ）」なら一般動詞！1文に2つは並べないのが基本ルールだよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_third_singular',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '三単現の s と疑問・否定文',
    summary30s:
      '主語が「私でもあなたでもない単数（he/she等）」で現在の事実・習慣なら動詞に s / es！疑問・否定は does に s を預けるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_progressive',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '現在進行形（be + ing）',
    summary30s:
      '「まさに今やっている途中」を切り取る表現。be動詞が助けてくれるので、疑問文は be動詞を前に出すだけだよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_past_tense',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '過去形（規則・不規則動詞）',
    summary30s:
      '「きのう〜した」など過去の事実。一般動詞の疑問・否定は did を使うので、後ろの動詞は原形に戻るよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_future',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '未来表現（will / be going to）',
    summary30s:
      'その場の決意や予測は will、前から予定していた計画は be going to。どちらも後ろは動詞の原形だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_infinitive',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '不定詞（to + 動詞の原形）',
    summary30s:
      '「〜すること（名詞）」「〜するための（形容詞）」「〜するために（副詞）」の3役に変身できる便利な部品だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_gerund',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '動名詞（〜ing）と不定詞の使い分け',
    summary30s:
      '動詞に ing をつけて「〜すること」の名詞化！enjoy / finish の後ろは動名詞だけと覚えよう。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_comparison',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '比較（比較級・最上級・as〜as）',
    summary30s:
      '2つなら比較級（-er / more 〜 than）、3つ以上なら最上級（the -est / the most 〜）、同じなら as 原級 as で表すよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_passive',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: '受動態（be + 過去分詞）',
    summary30s:
      '「〜される」と受け身の側を主役にしたいときに使うよ。時制（現在・過去）は be動詞の形で決まるんだ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_present_perfect',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: '現在完了形（have + 過去分詞）',
    summary30s:
      '「過去から今へのつながり」をまとめて伝える形！継続・経験・完了の3パターンを時間マーカーで見分けよう。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_participle',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '読解・表現',
    title: '分詞による後置修飾（〜ing / 過去分詞）',
    summary30s:
      '名詞を後ろから詳しく説明！「している側」なら -ing、「されている・された側」なら過去分詞を選ぶよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_relative_pronoun',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '読解・表現',
    title: '関係代名詞（who / which / that）',
    summary30s:
      '2つの文を接着剤のようにくっつけて、前の名詞を詳しく説明する文。人なら who、モノ・動物なら which（制限用法なら that も可）！',
    keyFormulaTex: null,
  },

  // ===== 中学理科 (science: 12 units) =====
  {
    id: 'sci_j1_density',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '化学',
    title: '物質の性質と密度',
    summary30s:
      '密度は「1cm³あたりの重さ」。質量 ÷ 体積 で求まり、同じ物質ならサイズが変わっても値は一定だよ。',
    keyFormulaTex: '\\text{密度} = \\frac{\\text{質量}}{\\text{体積}}',
  },
  {
    id: 'sci_j1_plants',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '生物',
    title: '植物のつくり・光合成と呼吸（※光合成・呼吸は中2範囲）',
    summary30s:
      '光合成は「光があるときだけCO₂を吸ってO₂と養分をつくる」、呼吸は「昼も夜もずっとO₂を吸ってCO₂を出す」よ（※2021年全面実施の指導要領では光合成・呼吸・維管束は中2範囲）。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j1_light_sound',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '物理',
    title: '光（反射・屈折）と音の性質',
    summary30s:
      '光の反射は「入射角＝反射角」。音は振動で伝わり、振幅が大きいほど大きく、振動数が大きいほど高い音になるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j1_pressure',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '物理',
    title: '力のはたらきと圧力（※圧力・大気圧は中2範囲）',
    summary30s:
      '圧力は「1m²あたりを押す力」。同じ重さでも接する面積が小さいほど圧力は大きくなって食い込みやすいよ（※2021年全面実施の指導要領では圧力は中2・水圧は中3範囲）。',
    keyFormulaTex: '\\text{圧力} = \\frac{\\text{力}}{\\text{面積}}',
  },
  {
    id: 'sci_j2_chemical_reaction',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '化学',
    title: '原子・分子と化学反応式',
    summary30s:
      '化学変化の前後で原子の種類と数は絶対に変わらない！左右の粒の数がぴったりそろうように係数を調整しよう。',
    keyFormulaTex: '2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}',
  },
  {
    id: 'sci_j2_cells_body',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '生物',
    title: '細胞と動物の消化・循環',
    summary30s:
      '植物細胞だけ「細胞壁・葉緑体・大きな液胞」があるよ。消化で小さくなった養分は小腸の柔毛から吸収されるんだ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j2_ohms_law',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '物理',
    title: '電流・電圧・抵抗（オームの法則）',
    summary30s:
      '電圧は「電気を押し流す勢い」、抵抗は「流れにくさ」。直列は電流が同じ、並列は電圧がどこも同じだよ。',
    keyFormulaTex: 'V = R \\times I',
  },
  {
    id: 'sci_j2_weather',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '地学',
    title: '飽和水蒸気量と天気・前線',
    summary30s:
      '空気は冷えるほど持てる水蒸気が減るため、露点以下になると水滴（雲・霧）ができるよ。寒冷前線は短時間で強い雨！',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_ions_acids',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '化学',
    title: '水溶液とイオン・中和',
    summary30s:
      '酸性は H⁺、アルカリ性は OH⁻ のはたらき！混ぜると H⁺ と OH⁻ が合体して水になり中和するよ。',
    keyFormulaTex: '\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}',
  },
  {
    id: 'sci_j3_genetics',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '生物',
    title: '細胞分裂と遺伝の規則性',
    summary30s:
      '減数分裂で対になった遺伝子が1つずつ生殖細胞に入り、受精で再びペアになる。顕性形質が表に出やすいよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_motion_energy',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '物理',
    title: '物体の運動と力学的エネルギー',
    summary30s:
      '摩擦がない世界なら「位置エネルギー＋運動エネルギー」の合計はいつでも一定に保たれるよ（保存の法則）。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_astronomy',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '地学',
    title: '地球の自転・公転と月の満ち欠け',
    summary30s:
      '1日の星の動き（日周運動）は地球の自転、季節の変化や星座の移り変わり（年周運動）は地軸の傾き＋公転だよ。',
    keyFormulaTex: null,
  },

  // ===== 中学社会 (social: 12 units) =====
  {
    id: 'soc_j1_timezone',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '地理',
    title: '緯度・経度と時差の計算',
    summary30s:
      '地球は24時間で360°回るので、経度15°ごとに1時間の時差！東へ進むほど時刻が早い（進んでいる）よ。',
    keyFormulaTex: '360^\\circ \\div 24 = 15^\\circ',
  },
  {
    id: 'soc_j1_climate',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '地理',
    title: '世界の気候帯と雨温図',
    summary30s:
      '赤道付近の熱帯・雨が極端に少ない乾燥帯・四季がある温帯など、緯度と雨量の組み合わせでグラフを見分けるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_ancient_japan',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '歴史',
    title: '飛鳥・奈良・平安時代',
    summary30s:
      '聖徳太子（厩戸王）・大化の改新から律令国家、そして藤原氏の摂関政治と国風文化へ。政治の中心と文化をセットで覚えよう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_kamakura_muromachi',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '歴史',
    title: '鎌倉・室町時代と武家政権',
    summary30s:
      '源頼朝が御恩と奉公で武士の政権を開き、元寇のあと御家人との関係が揺らいで室町幕府へとつながるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_japan_regions',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '地理',
    title: '日本の気候・地形と諸地域',
    summary30s:
      '冬の北西の季節風が日本海側に雪を降らせ、山を越えた乾いた風が太平洋側に晴天をもたらすよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_sengoku_edo',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '安土桃山〜江戸時代のしくみ',
    summary30s:
      '幕藩体制・参勤交代・鎖国（貿易窓口を限定）で大きな戦乱のない約250年の平和を維持し、元禄・化政文化が花開いたよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_meiji_restoration',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '開国・明治維新と近代化',
    summary30s:
      '黒船来航を機に不平等条約を結んだ日本が、中央集権・学制・富国強兵で近代国家づくりを急いだ時代だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_modern_wars',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '日清・日露戦争と大正デモクラシー',
    summary30s:
      '産業革命で力をつけた日本が国際社会で地位を高める一方、普通選挙運動など民主主義の動きも広がったよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_showa_postwar',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '歴史',
    title: '第二次世界大戦と戦後改革',
    summary30s:
      '世界恐慌後の国際対立から戦争へ至り、戦後は日本国憲法の制定・農地改革・高度経済成長へと歩んだよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_constitution',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '日本国憲法の三大原則と人権',
    summary30s:
      '「国民主権・基本的人権の尊重・平和主義」が3本柱！自由権・社会権・新しい人権の違いを整理しよう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_three_powers',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '三権分立（国会・内閣・裁判所）',
    summary30s:
      '権力が1か所に集中して暴走するのを防ぐため、「つくる（立法）・行う（行政）・裁く（司法）」が互いに抑制し合うよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_market_economy',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '需要・供給と価格の決まり方',
    summary30s:
      '「買いたい量（需要）」と「売りたい量（供給）」がぴったり一致する点で価格（均衡価格）が決まるよ。',
    keyFormulaTex: null,
  },

  // ===== 中学国語 (japanese: 12 units) =====
  {
    id: 'jpn_j1_sentence_structure',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '主語・述語と文節のつながり',
    summary30s:
      '「ネ・サ・ヨ」で文節に区切ったら、まず文末の述語（どうする・どんなだ・なんだ）を見つけて「何が？」と問おう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_parts_of_speech',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '品詞の分類（自立語・付属語・活用）',
    summary30s:
      '「①単独で文節を作れるか（自立語/付属語） ②形が変わるか ③言い切りの音」の3ステップ判定で10品詞を迷わず見分けられるよ！',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_fiction_reading',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '読解',
    title: '小説の心情変化と根拠',
    summary30s:
      '気持ちは「行動・セリフ・情景描写」ににじみ出るよ。出来事の前後で心情がどう動いたかをセットで追おう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_expository_main_idea',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '読解',
    title: '説明文の要旨と接続語',
    summary30s:
      '筆者が一番言いたいこと（主張）は、「しかし」「つまり」「したがって」の直後にまとまりやすいよ！',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_conjugation',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '動詞の活用（五段・上一段・下一段）',
    summary30s:
      '「来る（カ変）・する（サ変）」を除き、直後に「ない」をつけて直前の音を聞こう！ア段なら五段、イ段なら上一段、エ段なら下一段だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_keigo',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '敬語（尊敬語・謙譲語・丁寧語）',
    summary30s:
      '動作をする相手を高めるのが尊敬語、自分がへりくだって相手を高めるのが謙譲語、聞き手への気遣いが丁寧語だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_argument_structure',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '読解',
    title: '論説文の論理構造（具体と抽象）',
    summary30s:
      '「たとえば」の具体例は、筆者の主張（抽象）をわかりやすく支える土台。対比構造とセットで読もう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_kobun_basics',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '古典',
    title: '古文の基礎（歴史的仮名遣いと主語）',
    summary30s:
      '「は・ひ・ふ・へ・ほ」が語中・語尾で「わ・い・う・え・お」になるよ。古文は主語が省略されやすいので動きを追おう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_kanji_idioms',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '文法・語句',
    title: '熟語の構成と語彙力',
    summary30s:
      '漢字2字の熟語は「似た意味・反対の意味・上から修飾・動詞＋目的語（〜を）・主語＋述語」など5パターンを中心に分類できるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_kanbun',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '古典',
    title: '漢文（レ点・一二点の返り点）',
    summary30s:
      'レ点はすぐ下の1字だけ戻って読み、一二点は「一」を読んでから「二」へ大きく戻るよ。レ点優先がコツ！',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_essay_writing',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '読解',
    title: '条件記述と論理的意見文',
    summary30s:
      '「結論 → 理由・根拠 → 具体例 → まとめ」の順に組み立て、設問の字数や文末指定を必ず最初に確認しよう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_poetry',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '古典',
    title: '短歌・俳句と表現技法',
    summary30s:
      '短歌は5-7-5-7-7、俳句は5-7-5＋季語（切れ字がよく使われる）。擬人法・比喩・体言止めがどんな余韻を生むか味わおう。',
    keyFormulaTex: null,
  },
];

export const OTHER_SUBJECTS_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  // English
  {
    unitId: 'eng_j1_third_singular',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 3,
    reasonTemplate: '一般動詞かどうか見分けることが出発点だよ',
  },
  {
    unitId: 'eng_j1_progressive',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 3,
    reasonTemplate: 'be動詞の使い分け（am/is/are）がそのまま土台だよ',
  },
  {
    unitId: 'eng_j1_past_tense',
    prerequisiteUnitId: 'eng_j1_third_singular',
    strength: 2,
    reasonTemplate: '「助動詞が引き受けたら動詞は原形」の仕組みが共通だよ',
  },
  {
    unitId: 'eng_j2_future',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 2,
    reasonTemplate: 'be going to の語順・疑問文で be動詞を使うよ',
  },
  {
    unitId: 'eng_j2_infinitive',
    prerequisiteUnitId: 'eng_j1_past_tense',
    strength: 2,
    reasonTemplate: '「動詞の原形」を正しく見抜く力が土台だよ',
  },
  {
    unitId: 'eng_j2_gerund',
    prerequisiteUnitId: 'eng_j2_infinitive',
    strength: 3,
    reasonTemplate: '不定詞の名詞的用法と役割を比較して覚えるとスッキリするよ',
  },
  {
    unitId: 'eng_j2_comparison',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 2,
    reasonTemplate: '形容詞の文での be動詞の位置が土台になるよ',
  },
  {
    unitId: 'eng_j3_passive',
    prerequisiteUnitId: 'eng_j1_past_tense',
    strength: 3,
    reasonTemplate: '過去形と過去分詞を区別して使い分ける必要があるよ',
  },
  {
    unitId: 'eng_j3_present_perfect',
    prerequisiteUnitId: 'eng_j1_past_tense',
    strength: 3,
    reasonTemplate: '過去の一点（過去形）と今へのつながり（完了形）の対比がカギだよ',
  },
  {
    unitId: 'eng_j3_participle',
    prerequisiteUnitId: 'eng_j3_passive',
    strength: 3,
    reasonTemplate: '「〜する（ing）」と「〜される（過去分詞）」の対比が土台だよ',
  },
  {
    unitId: 'eng_j3_participle',
    prerequisiteUnitId: 'eng_j1_progressive',
    strength: 2,
    reasonTemplate: '現在分詞 -ing の「している」イメージが活きるよ',
  },
  {
    unitId: 'eng_j3_relative_pronoun',
    prerequisiteUnitId: 'eng_j3_participle',
    strength: 2,
    reasonTemplate: '名詞を後ろから説明する「後置修飾」の感覚が共通だよ',
  },

  // Science
  {
    unitId: 'sci_j1_pressure',
    prerequisiteUnitId: 'sci_j1_density',
    strength: 2,
    reasonTemplate: '「1単位あたりで割り算する」量の考え方が同じだよ',
  },
  {
    unitId: 'sci_j2_chemical_reaction',
    prerequisiteUnitId: 'sci_j1_density',
    strength: 2,
    reasonTemplate: '物質の種類と性質の違いが化学変化の土台だよ',
  },
  {
    unitId: 'sci_j2_cells_body',
    prerequisiteUnitId: 'sci_j1_plants',
    strength: 3,
    reasonTemplate: '植物のつくりの知識に動物の細胞を比較して重ねるよ',
  },
  {
    unitId: 'sci_j2_ohms_law',
    prerequisiteUnitId: 'sci_j1_pressure',
    strength: 2,
    reasonTemplate: '比例・反比例や公式の式の見方がそのまま活きるよ',
  },
  {
    unitId: 'sci_j2_weather',
    prerequisiteUnitId: 'sci_j1_density',
    strength: 2,
    reasonTemplate: '温度と体積・状態変化のイメージが雲の発生につながるよ',
  },
  {
    unitId: 'sci_j3_ions_acids',
    prerequisiteUnitId: 'sci_j2_chemical_reaction',
    strength: 3,
    reasonTemplate: '原子や化学式の基礎がないとイオン式で迷いやすいよ',
  },
  {
    unitId: 'sci_j3_genetics',
    prerequisiteUnitId: 'sci_j2_cells_body',
    strength: 3,
    reasonTemplate: '細胞の中の核・染色体の位置関係が前提になるよ',
  },
  {
    unitId: 'sci_j3_motion_energy',
    prerequisiteUnitId: 'sci_j1_pressure',
    strength: 3,
    reasonTemplate: '力の向きや大きさ・単位（N）の感覚が土台だよ',
  },
  {
    unitId: 'sci_j3_motion_energy',
    prerequisiteUnitId: 'sci_j2_ohms_law',
    strength: 2,
    reasonTemplate: '仕事やエネルギーをグラフ・関係式で追う力が共通だよ',
  },
  {
    unitId: 'sci_j3_astronomy',
    prerequisiteUnitId: 'sci_j1_light_sound',
    strength: 2,
    reasonTemplate: '光の直進や影のでき方が月の満ち欠け・日食の理由だよ',
  },
  {
    unitId: 'sci_j3_astronomy',
    prerequisiteUnitId: 'sci_j2_weather',
    strength: 2,
    reasonTemplate: '地球全体の大気や太陽高度の季節変化がつながっているよ',
  },
  {
    unitId: 'sci_j3_ions_acids',
    prerequisiteUnitId: 'sci_j2_ohms_law',
    strength: 2,
    reasonTemplate: '電流を通す物質（電解質）を調べる実験とつながるよ',
  },

  // Social
  {
    unitId: 'soc_j1_climate',
    prerequisiteUnitId: 'soc_j1_timezone',
    strength: 3,
    reasonTemplate: '赤道や緯度の読み方が気候帯の決定理由そのものだよ',
  },
  {
    unitId: 'soc_j1_kamakura_muromachi',
    prerequisiteUnitId: 'soc_j1_ancient_japan',
    strength: 3,
    reasonTemplate: '貴族の政治がなぜ武士に代わったかの流れがつながるよ',
  },
  {
    unitId: 'soc_j2_japan_regions',
    prerequisiteUnitId: 'soc_j1_climate',
    strength: 3,
    reasonTemplate: '雨温図や季節風の読み方が日本の地域比較の武器になるよ',
  },
  {
    unitId: 'soc_j2_sengoku_edo',
    prerequisiteUnitId: 'soc_j1_kamakura_muromachi',
    strength: 3,
    reasonTemplate: '守護大名・下克上から天下統一・幕藩体制へと続くよ',
  },
  {
    unitId: 'soc_j2_meiji_restoration',
    prerequisiteUnitId: 'soc_j2_sengoku_edo',
    strength: 3,
    reasonTemplate: '鎖国や幕府のしくみが開国・倒幕の背景になっているよ',
  },
  {
    unitId: 'soc_j2_modern_wars',
    prerequisiteUnitId: 'soc_j2_meiji_restoration',
    strength: 3,
    reasonTemplate: '富国強兵と条約改正の流れから近代の戦争がわかるよ',
  },
  {
    unitId: 'soc_j3_showa_postwar',
    prerequisiteUnitId: 'soc_j2_modern_wars',
    strength: 3,
    reasonTemplate: '第一次大戦後の国際協調と対立の延長に第二次大戦があるよ',
  },
  {
    unitId: 'soc_j3_constitution',
    prerequisiteUnitId: 'soc_j3_showa_postwar',
    strength: 3,
    reasonTemplate: '戦前の大日本帝国憲法への反省が三大原則の背景だよ',
  },
  {
    unitId: 'soc_j3_three_powers',
    prerequisiteUnitId: 'soc_j3_constitution',
    strength: 3,
    reasonTemplate: '国民主権を実現するための統治システムが三権分立だよ',
  },
  {
    unitId: 'soc_j3_market_economy',
    prerequisiteUnitId: 'soc_j3_constitution',
    strength: 2,
    reasonTemplate: '財産権や契約の自由など公民の基本が土台だよ',
  },
  {
    unitId: 'soc_j3_market_economy',
    prerequisiteUnitId: 'soc_j2_japan_regions',
    strength: 2,
    reasonTemplate: '地域ごとの産業や貿易の結びつきが経済理解につながるよ',
  },
  {
    unitId: 'soc_j2_sengoku_edo',
    prerequisiteUnitId: 'soc_j1_timezone',
    strength: 1,
    reasonTemplate: '大航海時代のヨーロッパの進出と世界地図がつながるよ',
  },

  // Japanese
  {
    unitId: 'jpn_j1_parts_of_speech',
    prerequisiteUnitId: 'jpn_j1_sentence_structure',
    strength: 3,
    reasonTemplate: '文節に区切る力が自立語・付属語の見分け方の土台だよ',
  },
  {
    unitId: 'jpn_j1_expository_main_idea',
    prerequisiteUnitId: 'jpn_j1_sentence_structure',
    strength: 2,
    reasonTemplate: '一文の主語と述語を正確に取るのが読解の基本だよ',
  },
  {
    unitId: 'jpn_j2_conjugation',
    prerequisiteUnitId: 'jpn_j1_parts_of_speech',
    strength: 3,
    reasonTemplate: '品詞の中で「活用する自立語（用言）」を見抜くのが先決だよ',
  },
  {
    unitId: 'jpn_j2_keigo',
    prerequisiteUnitId: 'jpn_j1_parts_of_speech',
    strength: 2,
    reasonTemplate: '動作主（主語）と動詞の組み合わせを正しく読む力が必要だよ',
  },
  {
    unitId: 'jpn_j2_argument_structure',
    prerequisiteUnitId: 'jpn_j1_expository_main_idea',
    strength: 3,
    reasonTemplate: '接続語で段落のつながりを見る力が土台だよ',
  },
  {
    unitId: 'jpn_j2_kobun_basics',
    prerequisiteUnitId: 'jpn_j1_fiction_reading',
    strength: 2,
    reasonTemplate: '行動や会話から登場人物をたどる読み方が古文でも効くよ',
  },
  {
    unitId: 'jpn_j3_kanji_idioms',
    prerequisiteUnitId: 'jpn_j1_parts_of_speech',
    strength: 2,
    reasonTemplate: '主語・述語や修飾関係が熟語の構成パターンと同じだよ',
  },
  {
    unitId: 'jpn_j3_kanbun',
    prerequisiteUnitId: 'jpn_j2_kobun_basics',
    strength: 3,
    reasonTemplate: '古文の語順や歴史的仮名遣いに慣れていると読みやすいよ',
  },
  {
    unitId: 'jpn_j3_essay_writing',
    prerequisiteUnitId: 'jpn_j2_argument_structure',
    strength: 3,
    reasonTemplate: '具体例と主張を分ける論説文の型がそのまま使えるよ',
  },
  {
    unitId: 'jpn_j3_essay_writing',
    prerequisiteUnitId: 'jpn_j2_keigo',
    strength: 1,
    reasonTemplate: '目的に合わせた文末・言葉づかいの選択が活きるよ',
  },
  {
    unitId: 'jpn_j3_poetry',
    prerequisiteUnitId: 'jpn_j1_fiction_reading',
    strength: 3,
    reasonTemplate: '情景から心情を読み取る感覚が短歌・俳句でもカギになるよ',
  },
  {
    unitId: 'jpn_j3_kanbun',
    prerequisiteUnitId: 'jpn_j1_sentence_structure',
    strength: 2,
    reasonTemplate: '「主語→述語→目的語」の語順を意識すると返り点がスッキリするよ',
  },
];
