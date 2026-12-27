import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin problems matched 1:1 to all 12 non-math problems
 * (English / Science / Social Studies / Japanese × Grades 7–9).
 */
export const OTHER_SUBJECTS_TWINS_BY_SAMPLE_ID: Readonly<Record<string, TwinChallengeGenerated>> = {
  // English
  sample_eng_j1_third_singular: {
    problemText: '次の文の（　）に入る正しい形を選びなさい。\nHe doesn’t ( like / likes ) math.',
    hintText: 'doesn’t の中の「es」がすでに三単現のたすきを持っているよ！',
    answerPath: {
      steps: [
        '否定文の doesn’t が三単現の印（s/es）を引き受けている',
        'そのため後ろの動詞は原形を選ぶ',
      ],
      finalAnswerTex: '\\text{like}',
    },
  },
  sample_eng_j2_infinitive_gerund: {
    problemText:
      '次の文の（　）に入る正しい形を選びなさい。\nI finished ( to clean / cleaning ) my room.',
    hintText: 'finish（終える）は「これからの予定」か「続けてきた体験」かイメージしてみよう。',
    answerPath: {
      steps: ['finish は動名詞（-ing）のみを目的語にとる動詞', 'clean に -ing をつけた形を選ぶ'],
      finalAnswerTex: '\\text{cleaning}',
    },
  },
  sample_eng_j3_present_perfect: {
    problemText:
      '「私は2時間ずっと勉強しています」で、2時間を表すのに for と since のどちらを使うか選びなさい。',
    hintText: '「2時間」は「過去の1点」かな？それとも「長さ（期間）」かな？',
    answerPath: {
      steps: ['two hours は「時間のかたまり（期間）」', '期間を表すには for を使う'],
      finalAnswerTex: '\\text{for (for two hours)}',
    },
  },

  // Science
  sample_sci_j1_density: {
    problemText:
      '質量 $27$ g、体積 $10\\text{ cm}^3$ のアルミニウムの密度を求めなさい。さらに3倍の大きさにしても密度はどうなるか答えなさい。',
    hintText: '質量を体積で割って 1cm³ あたりの重さを出してみよう（物質は同じだよ）。',
    answerPath: {
      steps: [
        '$27 \\div 10 = 2.7\\text{ g/cm}^3$',
        '同じ物質なら質量と体積が両方3倍になるため密度は変わらない',
      ],
      finalAnswerTex: '2.7\\text{ g/cm}^3\\text{（変わらない）}',
    },
  },
  sample_sci_j2_ohms_law: {
    problemText:
      '同じ抵抗を「直列」に2つつなぐと、1個のときと比べて回路全体の抵抗と電流はどうなるか答えなさい。',
    hintText: '1本道に関所が2つ並ぶイメージで、流れやすさを考えてみよう！',
    answerPath: {
      steps: [
        '直列回路では全体の抵抗は各抵抗の和（同じ抵抗2個なら2倍）',
        '同じ電圧なら電流は流れにくくなり半分になる',
      ],
      finalAnswerTex: '\\text{抵抗は2倍、電流は半分}',
    },
  },
  sample_sci_j3_ions_acids: {
    problemText:
      'うすい塩酸と水酸化ナトリウム水溶液を混ぜて中性にしたあと、水を蒸発させると残る白い物質（塩）は何ですか？',
    hintText:
      '水になった $\\text{H}^+$ と $\\text{OH}^-$ 以外の「脇役イオン」2つを組み合わせよう！',
    answerPath: {
      steps: [
        '残るイオンは $\\text{Na}^+$ と $\\text{Cl}^-$',
        '結びつくと塩化ナトリウム（食塩）になる',
      ],
      finalAnswerTex: '\\text{塩化ナトリウム (NaCl)}',
    },
  },

  // Social
  sample_soc_j1_timezone: {
    problemText:
      '東経 $135^\\circ$ の日本が正午（12時）のとき、東経 $120^\\circ$ の北京は何時ですか？',
    hintText:
      '日本と北京の経度差を $15^\\circ$ で割り、西にある北京の方が時刻が遅いことに気をつけよう。',
    answerPath: {
      steps: [
        '経度差：$135^\\circ - 120^\\circ = 15^\\circ$ より時差は $1$ 時間',
        '北京は日本の西側にあるため 1 時間遅れ（午前 11 時）',
      ],
      finalAnswerTex: '\\text{午前11時}',
    },
  },
  sample_soc_j2_meiji_restoration: {
    problemText: '明治政府が1873年に「地租改正」を行った最大のねらいを1つ答えなさい。',
    hintText: 'お米で納めていた税金を「お金」に変えると、国の予算はどうなるかな？',
    answerPath: {
      steps: [
        '豊作・不作や米価変動に左右されないように土地の価格（地価）をもとに現金納付とした',
        '政府の税収を安定させて近代化政策を支えるため',
      ],
      finalAnswerTex: '\\text{安定した税収の確保}',
    },
  },
  sample_soc_j3_three_powers: {
    problemText:
      '日本の三権のうち、「法律や命令・処分などが憲法に違反していないか審査する（違憲審査権）」役割を持つ機関はどれですか？',
    hintText: '法律を「つくる」「行う」「裁く」の3つのうち、ルールに照らして判定する審判役だよ。',
    answerPath: {
      steps: ['司法権を持ち、憲法の番人と呼ばれる機関を選ぶ', '裁判所'],
      finalAnswerTex: '\\text{裁判所}',
    },
  },

  // Japanese
  sample_jpn_j1_parts_of_speech: {
    problemText:
      '「静かだ」と「明るい」は、それぞれどの品詞ですか？言い切りの末尾に注目して答えなさい。',
    hintText: '「だ」で終わるグループと「い」で終わるグループを思い出そう！',
    answerPath: {
      steps: ['「静かだ」は終止形が「だ」なので形容動詞', '「明るい」は終止形が「い」なので形容詞'],
      finalAnswerTex: '\\text{静かだ＝形容動詞／明るい＝形容詞}',
    },
  },
  sample_jpn_j2_keigo: {
    problemText: '「私が先生の家へ（いらっしゃる / うかがう）」で、正しい敬語を選びなさい。',
    hintText: '動作をしている主語は「私（自分側）」だよ。自分を下げる敬語はどっちかな？',
    answerPath: {
      steps: ['主語が自分（私）なので、自分側の動作を低める謙譲語を使う', '「うかがう」が正しい'],
      finalAnswerTex: '\\text{うかがう（謙譲語）}',
    },
  },
  sample_jpn_j3_kanbun: {
    problemText: '漢文で「一」「二」「三」の返り点がある場合、戻る順番を答えなさい。',
    hintText: '番号の小さいほうから順番にたどっていけばOKだよ！',
    answerPath: {
      steps: ['まず「一」のついた字を読み、直後に「二」、さらに「三」へ戻る'],
      finalAnswerTex: '\\text{一} \\to \\text{二} \\to \\text{三}',
    },
  },
};
