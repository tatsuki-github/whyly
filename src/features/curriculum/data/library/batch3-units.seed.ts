import type { UnitPrerequisiteSeed, UnitSeed } from '@/features/curriculum/data/units.seed';

/**
 * Batch 3 MEXT expansion: +64 junior-high units across English, Science, Social Studies,
 * and Japanese (+16 each -> 33 units per subject, matching Math's 33 junior-high units).
 * Total: 165 junior-high units + 7 elementary Math prerequisites = 172 DB units.
 */
export const BATCH3_UNITS_SEED: readonly UnitSeed[] = [
  // ===== English (+16 -> 33 total: J1=11, J2=11, J3=11) =====
  {
    id: 'eng_j1_can',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '助動詞 can（できる・依頼）',
    summary30s:
      'can は「〜できる／〜してもよい／（疑問文で）〜してくれますか（依頼）」を表す助動詞。後ろは必ず動詞の原形で、三単現の s もつかないよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_there_is',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: 'There is / There are 構文',
    summary30s:
      '「（場所に）〜がある・いる」と新しい存在を紹介する形。is か are かは後ろに来る名詞が単数か複数かで決まるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_imperative_lets',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '命令文・Let’s 〜・感嘆文',
    summary30s:
      '命令文は主語を省いて動詞の原形からスタート。禁止は Don’t、誘いは Let’s ＋ 原形！感情を強調するなら What / How 感嘆文だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_prepositions_time_place',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '前置詞（in / on / at / by / for）',
    summary30s:
      'at は「点（時刻・場所）」、on は「面・曜日・日付」、in は「箱の中（月・年・季節・広い場所）」のイメージで使い分けよう。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j1_past_progressive',
    subjectId: 'english',
    gradeLevel: 7,
    domainCategory: '文法',
    title: '過去進行形（was / were + ing）',
    summary30s:
      '過去のある時点で「まさに〜していた途中」。現在進行形の be動詞を was / were に変えるだけで作れるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_svoo_give',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '第4文型（give / show / tell + 人 + モノ）',
    summary30s:
      '「人にモノを〜する」の順で並べる文。モノを先に言うと to（相手へ届ける）または for（相手のために用意）が必要だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_svoc_call',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: '第5文型（call / make / name + O + C）',
    summary30s:
      '「O を C と呼ぶ／O を C の状態にする」。後ろの O と C の間に「O ＝ C」のイコール関係が成り立つのが目印だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_look_like',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '文法',
    title: 'look / sound / become + 形容詞',
    summary30s:
      '「〜に見える・聞こえる・なる」は be動詞の仲間のような動詞。look の後ろに名詞を置くときは look like 名詞 にするよ（become は like 不要で become + 名詞）。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_comparative_patterns',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '読解・表現',
    title: '比較の応用（which is better / one of the 最上級）',
    summary30s:
      '2つのうちどちらかは Which 〜, A or B?、3つ以上の中でもっとも〜なものの1つは one of the 最上級 + 複数名詞だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j2_reading_email_notice',
    subjectId: 'english',
    gradeLevel: 8,
    domainCategory: '読解・表現',
    title: '案内文・メール読解と5W1H',
    summary30s:
      '日時・場所・料金・条件を「誰が・いつ・どこで・何を」の5W1Hで先に抜き出すと、長いメールや掲示も素早く正確に読めるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_present_perfect_prog',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: '現在完了進行形（have been + ing）',
    summary30s:
      '「過去から今までずっと〜し続けている最中」を強調する形。動作を表す動詞と for / since をセットで使うよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_infinitive_svoc',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: 'want / tell / ask + 人 + to 不定詞',
    summary30s:
      '「人に〜してほしい／するよう頼む・言う」。動詞の後ろに来る「人」（目的語）は必ず me / him / them など目的格を使い、その後に to ＋ 動詞の原形を続けるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_how_to_it_for',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: '疑問詞 + to不定詞 と It is 〜 for 人 to …',
    summary30s:
      'how to 〜 は「〜のしかた」、what to 〜 は「何を〜すべきか」。長い主語は仮の It に預けて後ろの to … に送れるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_subjunctive',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: '仮定法過去（If I were / I wish）',
    summary30s:
      '「今の事実とはちがうもしも」をわざと過去形で表すルール。be動詞は主語に関わらず were を使うのが定番だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_make_let_help',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '文法',
    title: '原形不定詞（make / let / help + 人 + 原形）',
    summary30s:
      'make（強制的にさせる）・let（させてくれる）・help（手伝う）の後ろは to をつけない動詞の原形！使役動詞などの基本形だよ（help は to をつけることもできる）。',
    keyFormulaTex: null,
  },
  {
    id: 'eng_j3_reading_speech_logic',
    subjectId: 'english',
    gradeLevel: 9,
    domainCategory: '読解・表現',
    title: '長文・スピーチ読解（指示語・論理接続）',
    summary30s:
      'it / they / this が指す内容と、however / therefore / for example のつながりを印つけすると段落の主張が一気に見えるよ。',
    keyFormulaTex: null,
  },

  // ===== Science (+16 -> 33 total: J1=11, J2=11, J3=11) =====
  {
    id: 'sci_j1_microscope_flowers',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '生物',
    title: '顕微鏡の使い方と花・種子植物の分類',
    summary30s:
      '顕微鏡は「低倍率→ピントは離しながら」。種子植物は胚珠が子房の中にある被子植物と、むき出しの裸子植物に分かれるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j1_solutions_crystallization',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '化学',
    title: '水溶液の濃度・溶解度と再結晶',
    summary30s:
      '質量パーセント濃度は「溶質÷水溶液（水＋溶質）×100」。温度で溶解度が大きく変わる物質は冷やすと結晶が出てくるよ。',
    keyFormulaTex:
      '\\text{濃度(\\%)} = \\frac{\\text{溶質}}{\\text{溶質} + \\text{溶媒}} \\times 100',
  },
  {
    id: 'sci_j1_lenses_images',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '物理',
    title: '凸レンズの実像・虚像と焦点距離',
    summary30s:
      '焦点距離の2倍の位置で「同じ大きさの実像」。焦点より外なら逆さまの実像、焦点より内なら同じ向きで大きい虚像が見えるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j1_volcanoes_rocks',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '地学',
    title: '火山・マグマの粘り気と火成岩の分類',
    summary30s:
      '地表で急冷した火山岩は斑状組織、地下でゆっくり冷えた深成岩は等粒状組織！粘り気が強いほど白っぽく爆発的な噴火になるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j1_vertebrates_invertebrates',
    subjectId: 'science',
    gradeLevel: 7,
    domainCategory: '生物',
    title: '脊椎動物・無脊椎動物の分類',
    summary30s:
      '背骨がある脊椎動物は「呼吸・子孫の残し方・体温」で5グループに分類。無脊椎動物の節足動物は外骨格とあしのつくりがポイント！',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j2_oxidation_reduction',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '化学',
    title: '酸化・還元と発熱反応・吸熱反応',
    summary30s:
      '酸素と結びつくのが酸化、酸素を奪われるのが還元。酸化と還元は必ず同時に起こり、周囲を温める発熱と冷やす吸熱があるよ。',
    keyFormulaTex: '2\\text{CuO} + \\text{C} \\to 2\\text{Cu} + \\text{CO}_2',
  },
  {
    id: 'sci_j2_blood_excretion',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '生物',
    title: '血液の成分・循環と排出のしくみ',
    summary30s:
      '赤血球は酸素運び、白血球は菌退治、血小板はかさぶた、血しょうは養分と不要物。アンモニアは肝臓で尿素に変えて腎臓でこし取るよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j2_nerves_reflex',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '生物',
    title: '感覚器官・神経系と反射の経路',
    summary30s:
      '意識した反応は「感覚→脳→運動」、反射は脳を通らず脊髄で即Uターン！危険から身を守る超高速ルートだよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j2_magnetism_induction',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '物理',
    title: '電流と磁界（右ねじ・電磁誘導）',
    summary30s:
      '電流が流れるとまわりに磁界ができる（右ねじの法則）。逆にコイル内の磁界を変化させると誘導電流が流れるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j2_air_pressure_fronts',
    subjectId: 'science',
    gradeLevel: 8,
    domainCategory: '地学',
    title: '大気圧・風向と温帯低気圧・四季の天気',
    summary30s:
      '風は気圧の高いほうから低いほうへ吹き、低気圧は北半球で反時計回りに吹き込んで上昇気流・雲をつくるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_battery_electrolysis',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '化学',
    title: '電気分解・化学電池とイオン化傾向',
    summary30s:
      '電気分解は電気エネルギーで化学変化、化学電池は化学変化で電気を取り出す逆の仕組み！溶けやすい金属がマイナス極になるよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_reproduction_evolution',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '生物',
    title: '有性・無性生殖と生物の進化・相同器官',
    summary30s:
      '無性生殖は親と同じコピー、有性生殖は両親の形質を受け継いで多様性が生まれる。相同器官は進化の強力な証拠だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_ecosystems_carbon',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '生物',
    title: '食物連鎖・分解者と炭素の循環',
    summary30s:
      '生産者（植物）→消費者（動物）→分解者（菌類・細菌）のつながりで、有機物は再びCO₂や水などの無機物へ還るよ。',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_force_composition_inertia',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '物理',
    title: '力の合成・分解と慣性の法則・作用反作用',
    summary30s:
      '2つの力の合力は平行四辺形の対角線。つり合う2力は「同じ物体に働く」、作用・反作用は「別の2物体に働き合う」点が決定的！',
    keyFormulaTex: null,
  },
  {
    id: 'sci_j3_uniform_accel_speed',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '物理',
    title: '記録タイマー・平均の速さと等速直線運動',
    summary30s:
      '50Hzなら5打点（0.1秒）ごとのテープ長さがそのまま速さに比例！テープが同じ長さなら等速直線運動、伸びていれば加速だよ。',
    keyFormulaTex: 'v = \\frac{s}{t}',
  },
  {
    id: 'sci_j3_solar_system_eclipses',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '地学',
    title: '金星の見え方・太陽系と日食・月食',
    summary30s:
      '金星は地球より内側を回る内惑星だから真夜中には見えない。日食は「太陽・月・地球」、月食は「太陽・地球・月」の直線配列だよ。',
    keyFormulaTex: null,
  },

  // ===== Social Studies (+16 -> 33 total: J1=11, J2=11, J3=11) =====
  {
    id: 'soc_j1_map_scale_contours',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '地理',
    title: '地形図の読み方（縮尺・等高線・地図記号）',
    summary30s:
      '1/25000図なら地図上の1cmは実際250m、1/50000図なら500m。等高線の間隔がせまいほど急な坂だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_world_religions_life',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '地理',
    title: '世界の三大宗教・生活文化と人々の暮らし',
    summary30s:
      'キリスト教・イスラム教・仏教の広がりと、乾燥・寒冷・高地の気候に合わせた衣食住の知恵を結びつけて理解しよう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_ancient_civilizations',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '歴史',
    title: '四大文明と古代ギリシャ・ローマ',
    summary30s:
      'エジプト・メソポタミア・インダス・中国の大河流域に文字・青銅器・農耕が誕生し、地中海の民主政や法へ発展したよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_nara_heian_culture',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '歴史',
    title: '奈良・平安時代の文化（天平・国風文化）',
    summary30s:
      '国際色豊かな仏教中心の天平文化（奈良）と、かな文字が広まり日本の風土に根づいた国風文化（平安）の対比がポイント！',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j1_muromachi_trade_culture',
    subjectId: 'social',
    gradeLevel: 7,
    domainCategory: '歴史',
    title: '日明貿易・惣村・一揆と室町文化',
    summary30s:
      '足利義満の勘合貿易から、農民の自治（惣村）や下克上へ。金閣の華やかな北山文化と銀閣のわび・さび東山文化もセットで！',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_kyushu_chugoku_kinki',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '地理',
    title: '九州・中国四国・近畿地方の特色',
    summary30s:
      '火山とシラス台地・シリコンアイランドの九州、気候が3つに分かれる中国四国、歴史都市と阪神工業地帯の近畿を比べて押さえよう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_chubu_kanto_tohoku_hokkaido',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '地理',
    title: '中部・関東・東北・北海道地方の特色',
    summary30s:
      '中京工業地帯と高冷地農業の中部、人口・機能が集中する関東、稲作と伝統工業の東北、大規模畑作・酪農の北海道を整理しよう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_edo_reforms_culture',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '江戸の三大改革と元禄・化政文化',
    summary30s:
      '享保（吉宗）・寛政（定信）・天保（忠邦）の改革はいずれも財政立て直しが目的。上方中心の元禄文化と江戸庶民の化政文化を区別しよう。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_industrial_revolutions',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '市民革命・産業革命と欧米の進出',
    summary30s:
      '市民革命で議会と人権が広がり、蒸気機関の産業革命で大量生産が可能に！原料と市場を求めて欧米がアジアへ進出したよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j2_treaty_revision_economy',
    subjectId: 'social',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '条約改正（陸奥・小村）と財閥・産業革命',
    summary30s:
      '陸奥宗光が領事裁判権を撤廃（1894）、小村寿太郎が関税自主権を回復（1911）！繊維→重工業へと日本の産業も伸びたよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_ww1_depression',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '歴史',
    title: '第一次世界大戦・世界恐慌とファシズム',
    summary30s:
      '総力戦と国際連盟の誕生のあと、1929年世界恐慌への対応でニューディール政策（米）・ブロック経済（英仏）とファシズム（独伊）に分かれたよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_cold_war_modern_japan',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '歴史',
    title: '冷戦・高度経済成長とバブル後の現代',
    summary30s:
      '米ソの冷戦下で日本はサンフランシスコ平和条約と日米安保を結び、1955〜73年の高度経済成長・オイルショックを経て現代へ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_elections_parties',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '選挙制度（小選挙区・比例代表）と政党政治',
    summary30s:
      '小選挙区制は政権が安定しやすい一方「死票」が多い。比例代表制は少数意見を反映しやすいのでドント式で議席を配るよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_taxes_fiscal_policy',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '税金（直接税・間接税）と財政・社会保障',
    summary30s:
      '所得税などの直接税は累進課税で格差を縮め、消費税などの間接税は景気に左右されにくい。社会保障は4つの柱で支え合うよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_labor_consumer_rights',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '労働三権・株式会社と消費者保護',
    summary30s:
      '立場の弱い働き手を守る労働三権と労働基準法。株式会社は株式で資金を集め、消費者契約法やクーリング・オフが買い手を守るよ。',
    keyFormulaTex: null,
  },
  {
    id: 'soc_j3_international_un_sdgs',
    subjectId: 'social',
    gradeLevel: 9,
    domainCategory: '公民',
    title: '国際連合・PKO・地球環境とSDGs',
    summary30s:
      '総会は全加盟国1票、安全保障理事会は5常任理事国に拒否権。地球温暖化や貧困など国境を越える課題をSDGsで解決しようとしているよ。',
    keyFormulaTex: null,
  },

  // ===== Japanese (+16 -> 33 total: J1=11, J2=11, J3=11) =====
  {
    id: 'jpn_j1_bunsetsu_relations',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '文節の関係（修飾・並列・補助・独立）',
    summary30s:
      '主語・述語以外にも「詳しくする修飾」「対等に並ぶ並列」「意味をそえる補助」「単独で立つ独立」の5関係で文が組み立っているよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_nouns_conjunctions',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '名詞・接続詞・感動詞の役割と識別',
    summary30s:
      'すべて活用がない自立語！主語になれるのが名詞、前後をつなぐのが接続詞、感情や返事を表すのが感動詞だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_synonyms_antonyms',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '文法・語句',
    title: '類義語・対義語・多義語と文脈判断',
    summary30s:
      '似た意味の類義語はニュアンスのちがいに注目！1語で複数の意味をもつ多義語は、前後の文に別の語を入れて確かめよう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_paragraph_summary',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '読解',
    title: '段落構成（頭括・尾括・双括）と要約',
    summary30s:
      '要点（まとめ）が冒頭なら頭括型、最後なら尾括型、両方なら双括型！具体例や重複を削って「結論1文」に縮めよう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j1_speech_memo',
    subjectId: 'japanese',
    gradeLevel: 7,
    domainCategory: '読解',
    title: '話し合いの要点整理と聞き取りメモ',
    summary30s:
      '話のすべてを写さず「話題・意見・理由・決まったこと」の4枠に分けてキーワードで残すと、発表も質問もスムーズだよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_adjectives_adjverbs',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '形容詞・形容動詞の活用と識別',
    summary30s:
      '言い切りが「い」なら形容詞、「だ」なら形容動詞！名詞を修飾するとき「い＋名詞」か「な＋名詞」かを見れば一発だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_compound_sentence',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '単文・重文・複文とねじれ文の修正',
    summary30s:
      '主語と述語のセットが1組なら単文、対等に並べば重文、文の中に部品として埋め込まれれば複文。主述の対応ずれがねじれ文だよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_passive_causative_kano',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '文法・語句',
    title: '受け身・使役・可能の表現と紛らわしい語',
    summary30s:
      '「れる・られる」は受け身・可能・自発・尊敬の4役！主語と動作主がだれか確かめて、ら抜き言葉にも気をつけよう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_perspective_expression',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '読解',
    title: '小説の視点（一人称・三人称）と描写効果',
    summary30s:
      '「僕・私」が語る一人称は主人公の内面が近く、外から描く三人称は複数の人物の動きが見える。視点の変化も重要なサインだよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j2_kobun_words_kakarimusubi',
    subjectId: 'japanese',
    gradeLevel: 8,
    domainCategory: '古典',
    title: '古語の意味変化と係り結びの法則',
    summary30s:
      '「うつくし（かわいい）」「あはれ（しみじみ）」「をかし（趣がある）」など現代と違う古語と、ぞ・なむ・や・か・こそ→結びの変化がカギ！',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_proverbs_yojijukugo',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '文法・語句',
    title: '四字熟語・故事成語・慣用句の由来',
    summary30s:
      '故事成語は背景のエピソードとセットにすると意味が忘れにくい。誤用されやすい慣用句（役不足・情けは人のためならず等）も要チェック！',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_kanbun_syntax',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '古典',
    title: '漢文の基本句形（否定・疑問・反語・再読文字）',
    summary30s:
      '否定の「不・無」、2回読む再読文字（未・将・当・宜）、そして強い主張になる反語（どうして〜か、いや〜ない）を見抜こう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_kanbun_poetry',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '古典',
    title: '漢詩（五言・七言・絶句・律詩・押韻・対句）',
    summary30s:
      '1句の字数（五言/七言）×句数（絶句4句/律詩8句）で形式が決定！偶数句末で韻をふむ「押韻」と、起・承・転・結の展開を読もう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_rhetorical_devices',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '読解',
    title: '修辞法（直喩・隠喩・倒置・反復・対句）',
    summary30s:
      '表現技法の名前を当てるだけでなく、「どんなリズム・強調・イメージを生み出すか」という効果まで説明できると記述問題で強いよ。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_data_chart_reading',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '読解',
    title: '資料・グラフ付き説明文の根拠読み取り',
    summary30s:
      '本文の主張とグラフの「縦軸・横軸・単位・変化の傾向」を必ず照らし合わせ、事実と筆者の解釈を切り分けて読もう。',
    keyFormulaTex: null,
  },
  {
    id: 'jpn_j3_letter_report_format',
    subjectId: 'japanese',
    gradeLevel: 9,
    domainCategory: '読解',
    title: '意見文・レポート・手紙の構成と敬語表現',
    summary30s:
      'レポートは「目的→方法→結果→考察」、手紙は「頭語・時候のあいさつ・主文・結び・結語」の型で、相手に合った敬語を選ぼう。',
    keyFormulaTex: null,
  },
];

export const BATCH3_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  // English (+16)
  {
    unitId: 'eng_j1_can',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 3,
    reasonTemplate: 'be動詞・一般動詞のどちらとも異なる助動詞の位置を押さえよう',
  },
  {
    unitId: 'eng_j1_there_is',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 3,
    reasonTemplate: '後ろの名詞に合わせて is / are を選ぶのが土台だよ',
  },
  {
    unitId: 'eng_j1_imperative_lets',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 2,
    reasonTemplate: '一般動詞と be動詞（Be quiet!）の違いが命令文につながるよ',
  },
  {
    unitId: 'eng_j1_prepositions_time_place',
    prerequisiteUnitId: 'eng_j1_there_is',
    strength: 2,
    reasonTemplate: '「どこに・いつ」の句を文末に添える語順が共通だよ',
  },
  {
    unitId: 'eng_j1_past_progressive',
    prerequisiteUnitId: 'eng_j1_progressive',
    strength: 3,
    reasonTemplate: '現在進行形の be動詞を過去形（was/were）に変えるだけだよ',
  },
  {
    unitId: 'eng_j2_svoo_give',
    prerequisiteUnitId: 'eng_j1_pronouns_plural',
    strength: 3,
    reasonTemplate: '「人に」の位置に目的格（me / him / them）を正しく入れるのがカギだよ',
  },
  {
    unitId: 'eng_j2_svoc_call',
    prerequisiteUnitId: 'eng_j2_svoo_give',
    strength: 3,
    reasonTemplate: 'O＋O（あげる関係）と O＋C（イコール関係）の違いを比べるとスッキリ！',
  },
  {
    unitId: 'eng_j2_look_like',
    prerequisiteUnitId: 'eng_j1_be_vs_do',
    strength: 2,
    reasonTemplate: '「主語＝状態」を表す be動詞の拡張として読むとわかりやすいよ',
  },
  {
    unitId: 'eng_j2_comparative_patterns',
    prerequisiteUnitId: 'eng_j2_comparison',
    strength: 3,
    reasonTemplate: '比較級・最上級の基本ルールを応用した定番パターンだよ',
  },
  {
    unitId: 'eng_j2_reading_email_notice',
    prerequisiteUnitId: 'eng_j1_wh_questions',
    strength: 3,
    reasonTemplate: '5W1H の疑問詞で案内文から必要な事実を正確に抜き出せるよ',
  },
  {
    unitId: 'eng_j3_present_perfect_prog',
    prerequisiteUnitId: 'eng_j3_present_perfect',
    strength: 3,
    reasonTemplate: '現在完了の継続に進行形（今やっている最中）を足した形だよ',
  },
  {
    unitId: 'eng_j3_infinitive_svoc',
    prerequisiteUnitId: 'eng_j2_infinitive',
    strength: 3,
    reasonTemplate: 'to ＋ 原形の意味と目的格の組み合わせが土台だよ',
  },
  {
    unitId: 'eng_j3_how_to_it_for',
    prerequisiteUnitId: 'eng_j2_infinitive',
    strength: 3,
    reasonTemplate: '不定詞の名詞的用法を応用した語順の工夫だよ',
  },
  {
    unitId: 'eng_j3_subjunctive',
    prerequisiteUnitId: 'eng_j2_conjunctions',
    strength: 3,
    reasonTemplate: '普通の条件の if（現在形）と「もしも」の if（過去形）の対比が核心だよ',
  },
  {
    unitId: 'eng_j3_make_let_help',
    prerequisiteUnitId: 'eng_j3_infinitive_svoc',
    strength: 3,
    reasonTemplate: 'ask 人 to 原形との違い（to が抜ける）で整理しよう',
  },
  {
    unitId: 'eng_j3_reading_speech_logic',
    prerequisiteUnitId: 'eng_j2_reading_email_notice',
    strength: 3,
    reasonTemplate: '情報整理から論理のつながり読解へとステップアップするよ',
  },

  // Science (+16)
  {
    unitId: 'sci_j1_microscope_flowers',
    prerequisiteUnitId: 'sci_j1_plants',
    strength: 3,
    reasonTemplate: '植物のつくりと花の役割・観察器具が土台になるよ',
  },
  {
    unitId: 'sci_j1_solutions_crystallization',
    prerequisiteUnitId: 'sci_j1_density',
    strength: 2,
    reasonTemplate: '「全体に対する割合」の割り算感覚が濃度計算にそのまま活きるよ',
  },
  {
    unitId: 'sci_j1_lenses_images',
    prerequisiteUnitId: 'sci_j1_light_sound',
    strength: 3,
    reasonTemplate: '光の屈折と直進の作図がレンズの像の位置を決めるよ',
  },
  {
    unitId: 'sci_j1_volcanoes_rocks',
    prerequisiteUnitId: 'sci_j1_earthquakes_strata',
    strength: 2,
    reasonTemplate: 'プレートや地球内部の活動が火山・地震・地層の共通背景だよ',
  },
  {
    unitId: 'sci_j1_vertebrates_invertebrates',
    prerequisiteUnitId: 'sci_j1_microscope_flowers',
    strength: 2,
    reasonTemplate: '特徴を軸にグループ分けする「分類思考」が共通だよ',
  },
  {
    unitId: 'sci_j2_oxidation_reduction',
    prerequisiteUnitId: 'sci_j2_chemical_reaction',
    strength: 3,
    reasonTemplate: '化学反応式で酸素原子の移動を追う力が土台だよ',
  },
  {
    unitId: 'sci_j2_blood_excretion',
    prerequisiteUnitId: 'sci_j2_cells_body',
    strength: 3,
    reasonTemplate: '消化・吸収した養分を全身に運び不要物を出す連携が核心だよ',
  },
  {
    unitId: 'sci_j2_nerves_reflex',
    prerequisiteUnitId: 'sci_j2_cells_body',
    strength: 2,
    reasonTemplate: '動物の体のつくりの一部として信号のルートを追おう',
  },
  {
    unitId: 'sci_j2_magnetism_induction',
    prerequisiteUnitId: 'sci_j2_circuits_power',
    strength: 3,
    reasonTemplate: '電流の向きや回路の読み方がそのまま磁界の向き決定に活きるよ',
  },
  {
    unitId: 'sci_j2_air_pressure_fronts',
    prerequisiteUnitId: 'sci_j2_weather',
    strength: 3,
    reasonTemplate: '露点・雲の発生メカニズムに低気圧と前線が重なるよ',
  },
  {
    unitId: 'sci_j3_battery_electrolysis',
    prerequisiteUnitId: 'sci_j3_ions_acids',
    strength: 3,
    reasonTemplate: '電子の受け渡しと陽イオン・陰イオンの移動が仕組みの正体だよ',
  },
  {
    unitId: 'sci_j3_reproduction_evolution',
    prerequisiteUnitId: 'sci_j3_genetics',
    strength: 3,
    reasonTemplate: '細胞分裂と遺伝の規則性が進化・多様性へつながるよ',
  },
  {
    unitId: 'sci_j3_ecosystems_carbon',
    prerequisiteUnitId: 'sci_j1_plants',
    strength: 3,
    reasonTemplate: '光合成と呼吸のCO₂・O₂のやりとりが炭素循環の土台だよ',
  },
  {
    unitId: 'sci_j3_force_composition_inertia',
    prerequisiteUnitId: 'sci_j1_pressure',
    strength: 3,
    reasonTemplate: '力の矢印（大きさ・向き・作用点）の基本が合成・分解の出発点だよ',
  },
  {
    unitId: 'sci_j3_uniform_accel_speed',
    prerequisiteUnitId: 'sci_j3_force_composition_inertia',
    strength: 3,
    reasonTemplate: '「力が働くか・つり合うか」と速さの変化が1対1で結びつくよ',
  },
  {
    unitId: 'sci_j3_solar_system_eclipses',
    prerequisiteUnitId: 'sci_j3_astronomy',
    strength: 3,
    reasonTemplate: '地球の自転・公転と月の満ち欠けの位置関係がそのまま応用されるよ',
  },

  // Social (+16)
  {
    unitId: 'soc_j1_map_scale_contours',
    prerequisiteUnitId: 'soc_j1_timezone',
    strength: 2,
    reasonTemplate: '地図上の距離・方角・座標の読み方が基礎になるよ',
  },
  {
    unitId: 'soc_j1_world_religions_life',
    prerequisiteUnitId: 'soc_j1_world_regions',
    strength: 2,
    reasonTemplate: '地域の地理と歴史を押さえると宗教・文化の分布がわかるよ',
  },
  {
    unitId: 'soc_j1_ancient_civilizations',
    prerequisiteUnitId: 'soc_j1_jomon_yayoi_kofun',
    strength: 2,
    reasonTemplate: '稲作・青銅器など「農耕から国家へ」の共通構造で見比べよう',
  },
  {
    unitId: 'soc_j1_nara_heian_culture',
    prerequisiteUnitId: 'soc_j1_ancient_japan',
    strength: 3,
    reasonTemplate: '律令国家や摂関政治の特徴と文化の担い手がセットだよ',
  },
  {
    unitId: 'soc_j1_muromachi_trade_culture',
    prerequisiteUnitId: 'soc_j1_kamakura_muromachi',
    strength: 3,
    reasonTemplate: '幕府の力関係や戦国への変化を文化・経済から深掘りするよ',
  },
  {
    unitId: 'soc_j2_kyushu_chugoku_kinki',
    prerequisiteUnitId: 'soc_j2_japan_regions',
    strength: 3,
    reasonTemplate: '季節風や地形の特徴が西日本各地の産業を決めるよ',
  },
  {
    unitId: 'soc_j2_chubu_kanto_tohoku_hokkaido',
    prerequisiteUnitId: 'soc_j2_japanese_industry',
    strength: 3,
    reasonTemplate: '太平洋ベルト・農業分布の視点で東日本を比較するとスッキリ！',
  },
  {
    unitId: 'soc_j2_edo_reforms_culture',
    prerequisiteUnitId: 'soc_j2_sengoku_edo',
    strength: 3,
    reasonTemplate: '幕藩体制のゆらぎと町人経済の成長が改革と文化の背景だよ',
  },
  {
    unitId: 'soc_j2_industrial_revolutions',
    prerequisiteUnitId: 'soc_j2_sengoku_edo',
    strength: 2,
    reasonTemplate: '鎖国末期に欧米がアジアへ進出してきた世界側の理由だよ',
  },
  {
    unitId: 'soc_j2_treaty_revision_economy',
    prerequisiteUnitId: 'soc_j2_meiji_restoration',
    strength: 3,
    reasonTemplate: '開国時に結んだ不平等条約を直すまでの近代化の道のりだよ',
  },
  {
    unitId: 'soc_j3_ww1_depression',
    prerequisiteUnitId: 'soc_j2_modern_wars',
    strength: 3,
    reasonTemplate: '日露戦争後の国際関係と経済成長の先に第一次大戦と恐慌があるよ',
  },
  {
    unitId: 'soc_j3_cold_war_modern_japan',
    prerequisiteUnitId: 'soc_j3_showa_postwar',
    strength: 3,
    reasonTemplate: '戦後改革と冷戦構造が高度経済成長と現代の土台だよ',
  },
  {
    unitId: 'soc_j3_elections_parties',
    prerequisiteUnitId: 'soc_j3_three_powers',
    strength: 3,
    reasonTemplate: '国民主権を選挙で国会・内閣につなぐ実際のルールだよ',
  },
  {
    unitId: 'soc_j3_taxes_fiscal_policy',
    prerequisiteUnitId: 'soc_j3_market_economy',
    strength: 3,
    reasonTemplate: '市場だけでは守れない福祉・景気を財政と税金で調整するよ',
  },
  {
    unitId: 'soc_j3_labor_consumer_rights',
    prerequisiteUnitId: 'soc_j3_constitution',
    strength: 2,
    reasonTemplate: '社会権（生存権・労働基本権）を現実の契約で守る法律群だよ',
  },
  {
    unitId: 'soc_j3_international_un_sdgs',
    prerequisiteUnitId: 'soc_j3_cold_war_modern_japan',
    strength: 2,
    reasonTemplate: '戦後の国際秩序から現代の地球規模課題へとつながるよ',
  },

  // Japanese (+16)
  {
    unitId: 'jpn_j1_bunsetsu_relations',
    prerequisiteUnitId: 'jpn_j1_sentence_structure',
    strength: 3,
    reasonTemplate: '主語・述語に加えて残りの文節の関係まで網羅するよ',
  },
  {
    unitId: 'jpn_j1_nouns_conjunctions',
    prerequisiteUnitId: 'jpn_j1_parts_of_speech',
    strength: 3,
    reasonTemplate: '活用がない自立語の残りグループを役割で見分けよう',
  },
  {
    unitId: 'jpn_j1_synonyms_antonyms',
    prerequisiteUnitId: 'jpn_j1_word_origin',
    strength: 2,
    reasonTemplate: '語源や意味の対比を意識すると語彙が一気に広がるよ',
  },
  {
    unitId: 'jpn_j1_paragraph_summary',
    prerequisiteUnitId: 'jpn_j1_expository_main_idea',
    strength: 3,
    reasonTemplate: '接続語を手がかりに要点の段落位置を特定できるよ',
  },
  {
    unitId: 'jpn_j1_speech_memo',
    prerequisiteUnitId: 'jpn_j1_paragraph_summary',
    strength: 2,
    reasonTemplate: '要旨を短くまとめるコツが聞き取りメモにもそのまま効くよ',
  },
  {
    unitId: 'jpn_j2_adjectives_adjverbs',
    prerequisiteUnitId: 'jpn_j2_conjugation',
    strength: 3,
    reasonTemplate: '動詞に続き、活用する自立語（用言）の残り2つを整理するよ',
  },
  {
    unitId: 'jpn_j2_compound_sentence',
    prerequisiteUnitId: 'jpn_j1_bunsetsu_relations',
    strength: 3,
    reasonTemplate: '主語・述語の対応を数えて複文・ねじれ文を見抜こう',
  },
  {
    unitId: 'jpn_j2_passive_causative_kano',
    prerequisiteUnitId: 'jpn_j2_particles_aux',
    strength: 3,
    reasonTemplate: '助動詞「れる・られる・せる・させる」の文脈識別が核心だよ',
  },
  {
    unitId: 'jpn_j2_perspective_expression',
    prerequisiteUnitId: 'jpn_j1_fiction_reading',
    strength: 3,
    reasonTemplate: '行動・心情の根拠を「誰の目線か」と合わせて読もう',
  },
  {
    unitId: 'jpn_j2_kobun_words_kakarimusubi',
    prerequisiteUnitId: 'jpn_j2_kobun_basics',
    strength: 3,
    reasonTemplate: '歴史的仮名遣いに慣れたら古語と係り結びで読解精度が上がるよ',
  },
  {
    unitId: 'jpn_j3_proverbs_yojijukugo',
    prerequisiteUnitId: 'jpn_j3_kanji_idioms',
    strength: 3,
    reasonTemplate: '熟語の構成パターンが四字熟語や故事成語の読解にも効くよ',
  },
  {
    unitId: 'jpn_j3_kanbun_syntax',
    prerequisiteUnitId: 'jpn_j3_kanbun',
    strength: 3,
    reasonTemplate: '返り点のルールを押さえたら頻出句形の語順を身につけよう',
  },
  {
    unitId: 'jpn_j3_kanbun_poetry',
    prerequisiteUnitId: 'jpn_j3_poetry',
    strength: 2,
    reasonTemplate: 'リズム・形式・情景描写を味わう力は短歌・俳句と共通だよ',
  },
  {
    unitId: 'jpn_j3_rhetorical_devices',
    prerequisiteUnitId: 'jpn_j2_perspective_expression',
    strength: 2,
    reasonTemplate: '描写が読者に与える印象を修辞技法で言語化しよう',
  },
  {
    unitId: 'jpn_j3_data_chart_reading',
    prerequisiteUnitId: 'jpn_j2_argument_structure',
    strength: 3,
    reasonTemplate: '具体（データ）と抽象（主張）を切り分ける力が土台だよ',
  },
  {
    unitId: 'jpn_j3_letter_report_format',
    prerequisiteUnitId: 'jpn_j3_essay_writing',
    strength: 3,
    reasonTemplate: '論理的構成と敬語の使い分けを実用文書に活かそう',
  },
];
