import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 24 Batch 2 problems
 * (bringing curated twins to 101/101 = 100%).
 */
export const LIBRARY_BATCH2_TWINS_BY_SAMPLE_ID: Readonly<Record<string, TwinChallengeGenerated>> = {
  // Math (4)
  sample_j1_prime_factors: {
    problemText: '$18$ と $24$ をそれぞれ素因数分解しなさい。',
    hintText: 'いちばん小さい素数 $2$ から順に割って、指数でまとめよう！',
    answerPath: {
      steps: ['$18 = 2 \\times 9 = 2 \\times 3^2$', '$24 = 2 \\times 12 = 2^3 \\times 3$'],
      finalAnswerTex: '18 = 2 \\times 3^2,\\; 24 = 2^3 \\times 3',
    },
  },
  sample_j2_parallelogram_cond: {
    problemText:
      '「2組の向かい合う角がそれぞれ等しい四角形」は平行四辺形になりますか？（なる／ならない と理由を一言で答えよう）',
    hintText:
      '四角形の内角の和 $360^\\circ$ のうち、向かい合う2組が同じなら隣り合う2つの角の和は何度かな？',
    answerPath: {
      steps: [
        '向かい合う角が等しいので隣り合う角の和が $180^\\circ$ になり、同位角/錯角が等しく平行になる',
      ],
      finalAnswerTex: '\\text{なる（5条件の1つ）}',
    },
  },
  sample_j3_quadratic_formula: {
    problemText: '二次方程式 $x^2 + 5x + 3 = 0$ を解きなさい。',
    hintText: 'かけて $3$、たして $5$ の整数ペアがないので、$a=1, b=5, c=3$ を解の公式に入れよう！',
    answerPath: {
      steps: [
        '$x = \\frac{-5 \\pm \\sqrt{5^2 - 4 \\cdot 1 \\cdot 3}}{2} = \\frac{-5 \\pm \\sqrt{13}}{2}$',
      ],
      finalAnswerTex: 'x = \\frac{-5 \\pm \\sqrt{13}}{2}',
    },
  },
  sample_j3_pythagorean_space: {
    problemText: '1辺の長さが $2$ cm の立方体の対角線の長さを求めなさい。',
    hintText: '$d = \\sqrt{a^2 + b^2 + c^2}$ に $a=b=c=2$ を入れてルートを簡単にしよう！',
    answerPath: {
      steps: ['$d = \\sqrt{2^2 + 2^2 + 2^2} = \\sqrt{12} = 2\\sqrt{3}$'],
      finalAnswerTex: '2\\sqrt{3}\\text{ cm}',
    },
  },

  // English (5)
  sample_eng_j1_pronouns_plural: {
    problemText: '次の（　）に合う形を he / his / him から選びなさい。\nI like (   ) very much.',
    hintText: '一般動詞 like のすぐ後ろ（目的語の位置）にはどの形が来るかな？',
    answerPath: {
      steps: ['動詞 like の目的語の位置なので目的格 him'],
      finalAnswerTex: '\\text{him}',
    },
  },
  sample_eng_j1_wh_questions: {
    problemText: '「彼女はいつテニスをしますか？」を英語にしなさい（When, she, play tennis）。',
    hintText: '「彼女はテニスをしますか？（Does she 〜?）」のすぐ前に When を付けよう！',
    answerPath: {
      steps: ['When ＋ does she play tennis?'],
      finalAnswerTex: '\\text{When does she play tennis?}',
    },
  },
  sample_eng_j2_modals: {
    problemText:
      '「あなたは明日早く起きなくてもいいよ（不要）」には must not と don’t have to のどちらを使いますか？',
    hintText: 'ルール禁止ではなく「義務が必要ない」方を選ぼう！',
    answerPath: {
      steps: ['不要を表すのは don’t have to（You don’t have to get up early tomorrow.）'],
      finalAnswerTex: '\\text{don’t have to}',
    },
  },
  sample_eng_j2_conjunctions: {
    problemText:
      '次の（　）から正しい形を選びなさい。\nWhen he ( comes / will come ) back, I will tell him.',
    hintText: 'When のかたまりの中では未来のことでも現在形を使うよ（主語は he）！',
    answerPath: {
      steps: ['時を表す when 節の中は現在形、主語が he なので comes'],
      finalAnswerTex: '\\text{comes}',
    },
  },
  sample_eng_j3_indirect_questions: {
    problemText: '次の2文をつないで間接疑問文にしなさい。\nTell me + What does she like?',
    hintText: 'does を取って「主語＋動詞」の平叙文の語順に戻し、s を like に返そう！',
    answerPath: {
      steps: ['what she likes に直して接続', 'Tell me what she likes.'],
      finalAnswerTex: '\\text{Tell me what she likes.}',
    },
  },

  // Science (5)
  sample_sci_j1_gases_changes: {
    problemText: '酸素を水上置換法で集められる理由を1つ答えなさい。',
    hintText: '水に溶けやすいか・溶けにくいかの性質から考えよう！',
    answerPath: {
      steps: ['酸素は水に溶けにくいため水上置換法で純粋に集められる'],
      finalAnswerTex: '\\text{水に溶けにくいため}',
    },
  },
  sample_sci_j1_earthquakes_strata: {
    problemText:
      'ある地震で、地点Aの初期微動継続時間は 6 秒、地点Bでは 12 秒でした。震源から遠いのはどちらですか？',
    hintText: '到着の時間差が長いほど、2つの波が長い距離を走ったことになるよ！',
    answerPath: {
      steps: ['初期微動継続時間は震源距離に比例するため、12秒の地点Bが遠い（約2倍）'],
      finalAnswerTex: '\\text{地点B（距離は地点Aの約2倍）}',
    },
  },
  sample_sci_j2_circuits_power: {
    problemText: '電力 $600$ W の電気機器を $10$ 秒間使ったときの電力量は何 J ですか？',
    hintText: '電力量（J）＝電力（W）× 時間（秒）だよ！',
    answerPath: {
      steps: ['$600 \\times 10 = 6000$（J）'],
      finalAnswerTex: '6000\\text{ J}',
    },
  },
  sample_sci_j2_mass_conservation: {
    problemText:
      'うすい塩酸に石灰石をオープンなビーカーで加えると、反応後の方が軽く見えます。密閉すると重さはどうなりますか？',
    hintText: '発生した二酸化炭素が外へ逃げなければ、原子の合計はどうなるかな？',
    answerPath: {
      steps: ['密閉すれば気体が逃げないため、反応前後で全体の質量は変わらない'],
      finalAnswerTex: '\\text{変わらない}',
    },
  },
  sample_sci_j3_work_buoyancy: {
    problemText: '$10$ N の力で物体を力の向きに $3$ m 動かしたときの仕事は何 J ですか？',
    hintText: '仕事（J）＝力（N）× 距離（m）でそのまま掛け算しよう！',
    answerPath: {
      steps: ['$10 \\times 3 = 30$（J）'],
      finalAnswerTex: '30\\text{ J}',
    },
  },

  // Social (5)
  sample_soc_j1_world_regions: {
    problemText:
      '季節風（モンスーン）により夏に高温多雨となる東・東南アジアで最も盛んな穀物農業は何ですか？',
    hintText: '水をたっぷり張った田んぼで育てる穀物だよ！',
    answerPath: {
      steps: ['稲作（米づくり）'],
      finalAnswerTex: '\\text{稲作（米づくり）}',
    },
  },
  sample_soc_j1_jomon_yayoi_kofun: {
    problemText: '弥生時代に、収穫したお米を湿気やネズミから守って蓄えた建物を何といいますか？',
    hintText: '床を高く持ち上げた造りの倉庫だよ！',
    answerPath: {
      steps: ['高床倉庫'],
      finalAnswerTex: '\\text{高床倉庫}',
    },
  },
  sample_soc_j2_japanese_industry: {
    problemText:
      '日本の三大工業地帯（京浜・中京・阪神）がすべて太平洋側の海沿いにある最大の利点を1つ答えなさい。',
    hintText: '原料をどこから運んでくるかを思い出そう！',
    answerPath: {
      steps: ['海外からの原料輸入や製品の輸出・消費地への輸送が有利なため'],
      finalAnswerTex: '\\text{原料輸入・出荷・消費地に便利なため}',
    },
  },
  sample_soc_j2_popular_rights: {
    problemText: '大日本帝国憲法が発布された年と、第1回帝国議会が開かれた年をそれぞれ答えなさい。',
    hintText: '発布の翌年に議会がスタートしたよ（1889年と…）！',
    answerPath: {
      steps: ['憲法発布：1889年', '第1回帝国議会：1890年'],
      finalAnswerTex: '\\text{1889年／1890年}',
    },
  },
  sample_soc_j3_finance_local_gov: {
    problemText: '1ドル＝120円から 1ドル＝140円になったとき、円高・円安のどちらですか？',
    hintText: '前より「たくさんの円」を出さないと1ドルを買えなくなっているよ！',
    answerPath: {
      steps: ['円の価値が下がっているので円安'],
      finalAnswerTex: '\\text{円安}',
    },
  },

  // Japanese (5)
  sample_jpn_j1_word_origin: {
    problemText: '「あたたかい」「温暖」「ホット」を、和語・漢語・外来語に分けなさい。',
    hintText: '訓読み・音読み・カタカナの3つにそのまま当てはめよう！',
    answerPath: {
      steps: ['あたたかい＝和語', '温暖＝漢語', 'ホット＝外来語'],
      finalAnswerTex: '\\text{和語／漢語／外来語}',
    },
  },
  sample_jpn_j1_adverb_modifiers: {
    problemText: '「その」と「ゆっくり」は、それぞれ連体詞・副詞のどちらですか？',
    hintText: '名詞「本」に続くのがどっちか、動詞「歩く」に続くのがどっちか試そう！',
    answerPath: {
      steps: ['「その本」→連体詞', '「ゆっくり歩く」→副詞'],
      finalAnswerTex: '\\text{その＝連体詞／ゆっくり＝副詞}',
    },
  },
  sample_jpn_j2_particles_aux: {
    problemText: '次の「ます」は助詞と助動詞のどちらですか？「本を読みます。」',
    hintText: '「読みました」「読みません」のように形が変わるかどうか確かめよう！',
    answerPath: {
      steps: ['「ます→まし→ませ」と活用する付属語なので助動詞'],
      finalAnswerTex: '\\text{助動詞}',
    },
  },
  sample_jpn_j2_conjugation_forms: {
    problemText: '「走れば」の「走れ」は何という活用形ですか？',
    hintText: '直後に付いている助詞「ば」の合言葉を思い出そう！',
    answerPath: {
      steps: ['「ば」に続くので仮定形'],
      finalAnswerTex: '\\text{仮定形}',
    },
  },
  sample_jpn_j3_classics_works: {
    problemText: '「春はあけぼの」で始まる平安時代の随筆と、作者の名前を答えなさい。',
    hintText: '清で始まる名前の女房（作者）と、「枕〜」の随筆だよ！',
    answerPath: {
      steps: ['作品：枕草子', '作者：清少納言'],
      finalAnswerTex: '\\text{枕草子（清少納言）}',
    },
  },
};
