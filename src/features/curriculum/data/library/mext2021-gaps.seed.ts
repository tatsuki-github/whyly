import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';
import type { UnitPrerequisiteSeed, UnitSeed } from '@/features/curriculum/data/units.seed';

/**
 * 2021 MEXT mandatory curriculum additions:
 * - Math Grade 7: j1_cumulative_freq (累積度数と累積相対度数)
 * - Math Grade 8: j2_box_plot (四分位範囲と箱ひげ図)
 * - Science Grade 9: sci_j3_daniell_cell (ダニエル電池とイオンの移動)
 */
export const MEXT2021_GAP_UNITS_SEED: readonly UnitSeed[] = [
  {
    id: 'j1_cumulative_freq',
    subjectId: 'math',
    gradeLevel: 7,
    domainCategory: 'データの活用',
    title: '累積度数と累積相対度数',
    summary30s:
      '累積度数は「いちばん小さい階級からその階級までの度数を足し上げた合計」。累積相対度数はそれを度数の合計で割った割合で、人数の違う集団も比べられるよ。',
    keyFormulaTex: '\\text{累積相対度数} = \\frac{\\text{累積度数}}{\\text{度数の合計}}',
  },
  {
    id: 'j2_box_plot',
    subjectId: 'math',
    gradeLevel: 8,
    domainCategory: 'データの活用',
    title: '四分位範囲と箱ひげ図',
    summary30s:
      'データを小さい順に4等分する境目が四分位数（Q1・Q2＝中央値・Q3）。箱の長さ Q3 − Q1 が四分位範囲で、データの真ん中50%の散らばりを表すよ。',
    keyFormulaTex: '\\text{四分位範囲} = Q_3 - Q_1',
  },
  {
    id: 'sci_j3_daniell_cell',
    subjectId: 'science',
    gradeLevel: 9,
    domainCategory: '化学',
    title: 'ダニエル電池とイオンの移動',
    summary30s:
      '亜鉛板（硫酸亜鉛水溶液）と銅板（硫酸銅水溶液）を素焼き板やセロハンで仕切った電池。溶けやすい亜鉛が電子を出して −極、銅イオンが電子を受け取って +極になり、長く安定して電流が流れるよ。',
    keyFormulaTex: '\\text{Zn} \\to \\text{Zn}^{2+} + 2\\text{e}^-',
  },
];

export const MEXT2021_GAP_PREREQUISITES_SEED: readonly UnitPrerequisiteSeed[] = [
  {
    unitId: 'j1_cumulative_freq',
    prerequisiteUnitId: 'j1_data_basic',
    strength: 3,
    reasonTemplate: '度数分布表と相対度数（割合）の読み方がそのまま土台だよ',
  },
  {
    unitId: 'j2_box_plot',
    prerequisiteUnitId: 'j1_data_basic',
    strength: 3,
    reasonTemplate: '中央値（真ん中の値）や最大・最小・範囲の見方がそのまま使えるよ',
  },
  {
    unitId: 'j2_box_plot',
    prerequisiteUnitId: 'j1_cumulative_freq',
    strength: 2,
    reasonTemplate: '「下から何%の位置か」という累積相対度数の見方が25%・50%・75%につながるよ',
  },
  {
    unitId: 'sci_j3_daniell_cell',
    prerequisiteUnitId: 'sci_j3_battery_electrolysis',
    strength: 3,
    reasonTemplate: '金属のイオンへのなりやすさと電池の＋極・−極の基本がそのまま土台だよ',
  },
  {
    unitId: 'sci_j3_daniell_cell',
    prerequisiteUnitId: 'sci_j3_ions_acids',
    strength: 2,
    reasonTemplate: '陽イオン・陰イオンの記号と電気的つり合いの考え方が活きるよ',
  },
];

export const MEXT2021_GAP_PROBLEMS_SEED: readonly SampleProblemSeed[] = [
  // ===== j1_cumulative_freq (Math Grade 7: 3 problems) =====
  {
    id: 'sample_j1_cumulative_freq_kb',
    subjectId: 'math',
    unitId: 'j1_cumulative_freq',
    title: '「累積度数」は上から順に足し上げる合計',
    badge: '中1・ステップ図解',
    mextAspect: 'knowledge',
    difficulty: 1,
    problemText:
      'あるクラスの通学時間の度数分布表で、度数が小さい階級から順に $3, 7, 6, 4$（合計 $20$ 人）でした。3番目の階級までの累積度数と累積相対度数を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「累積」って言葉が難しくて、3番目の度数だけをそのまま書きそうになる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_cumulative_freq',
      misconceptionDiagnosis: {
        empathyMessage: '「累積」という漢字が聞きなれないと、その階級だけの人数と迷うよね！',
        gapSummary:
          '累積度数は「その階級だけ」ではなく、**いちばん小さい階級からそこまでの人数を全部足し上げた合計**だよ。',
      },
      keyFocusPoints: [
        {
          title: '「累積＝たまっていく合計」',
          explanation: '上から1段目、1〜2段目、1〜3段目と、階段をのぼるように足し合わせていくよ。',
        },
        {
          title: '相対度数に変えるときは「全体の合計」で割る',
          explanation: 'たどり着いた合計を全体の人数（度数の合計）で割ると小数・割合になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'たとえば「2, 5, 3」のスタンプカード',
          body: '1日目 $2$ 個、2日目 $5$ 個、3日目 $3$ 個もらったら、3日目までの「累計」は $2 + 5 + 3 = 10$ 個だよね。累積度数も、まさに「そこまでにたまった合計」だよ。',
        },
        visual: {
          title: '累積度数と累積相対度数の2ステップ',
          body: 'まず足し算で累計を出し、最後に全体で割り算しよう。',
          diagram: {
            kind: 'step_flow',
            caption: '累積度数→累積相対度数の求め方',
            steps: [
              { title: '1. 先頭から順に足す', detail: 'いちばん小さい階級から該当階級まで合計' },
              { title: '2. 合計の度数で割る', detail: '累積度数 ÷ 度数の合計 で割合（小数）へ' },
            ],
          },
        },
        textbook: {
          title: '累積度数と累積相対度数',
          body: '度数分布表で、最初の階級からある階級までの度数の合計を累積度数といい、累積度数を度数の合計で割った値を累積相対度数という。',
          formulaTex: '\\text{累積相対度数} = \\frac{\\text{累積度数}}{\\text{度数の合計}}',
        },
      },
      nextStepHint: {
        firstAction: '最初の3つの度数（1番目・2番目・3番目）を足してみよう。',
        checkQuestion: '求めた合計を全体の人数 $20$ 人で割ると、小数いくつになりそうかな？',
      },
      miniTeacherPromptHint: '例：「累積度数は最初からそこまでの合計で…」で書いてみよう',
      answerPath: {
        steps: [
          '1〜3番目の階級までの累積度数：$3 + 7 + 6 = 16$（人）',
          '累積相対度数：$16 \\div 20 = 0.8$',
        ],
        finalAnswerTex: '\\text{累積度数 } 16,\\; \\text{累積相対度数 } 0.8',
      },
    },
  },
  {
    id: 'sample_j1_cumulative_freq_core',
    subjectId: 'math',
    unitId: 'j1_cumulative_freq',
    title: '累積相対度数から「中央値のある階級」を見つける',
    badge: '中1・数直線図解',
    mextAspect: 'thinking',
    difficulty: 2,
    problemText:
      'あるクラスの読書冊数で、$2$ 冊未満の累積相対度数が $0.35$、$4$ 冊未満の累積相対度数が $0.75$ でした。中央値（メジアン）はどの階級に入りますか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '0.5 ぴったりが見当たらなくて、どこを見ればいいのか止まってしまった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_cumulative_freq',
      misconceptionDiagnosis: {
        empathyMessage: '表に 0.5 ぴったりが書いてないから迷うのはすごく自然だよ！',
        gapSummary:
          '中央値は「小さい順でど真ん中（**$0.5$＝$50\\%$**）」。だから累積相対度数が **はじめて $0.5$ を超える（または $0.5$ になる）階級** を探すんだ。',
      },
      keyFocusPoints: [
        {
          title: '中央値の位置を割合で見ると $0.5$',
          explanation: '人数が何人でも、ど真ん中は全体の下から $50\\%$（$0.5$）のラインにあるよ。',
        },
        {
          title: '境界をまたいだ瞬間の階級を選ぶ',
          explanation:
            '前の階級までで $0.5$ に届いておらず、次の階級の終わりで $0.5$ 以上になった区間が答えの候補だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'マラソンの折り返し地点（$50\\%$）を通過した区間',
          body: 'ある給水所ではまだ $30\\%$ しか走っていないのに、次の給水所で $70\\%$ まで進んでいたら、真ん中の $50\\%$ 地点は**その2つの給水所のあいだ**にあるに決まっているよね。',
        },
        visual: {
          title: '割合の数直線で $0.5$ の位置を見る',
          body: 'どの区間で $0.5$ をまたいでいるか指でたどってみよう。',
          diagram: {
            kind: 'number_line',
            caption: '例：累積相対度数が 0.5 をまたぐ階級を探す',
            min: 0,
            max: 1,
            points: [
              { value: 0.3, label: '0.3' },
              { value: 0.5, label: '中央(0.5)' },
              { value: 0.7, label: '0.7' },
            ],
            arrows: [{ from: 0.3, to: 0.7, label: '0.5 をまたぐ区間' }],
          },
        },
        textbook: {
          title: '累積相対度数と中央値',
          body: 'データを小さい順に並べたとき、中央値は全体の $50\\%$（相対度数 $0.5$）の位置にある。累積相対度数がはじめて $0.5$ 以上になる階級に中央値が含まれる。',
          formulaTex: '\\text{中央値の位置} = 0.5 \\; (50\\%)',
        },
      },
      nextStepHint: {
        firstAction: '問題文の2つの累積相対度数（$0.35$ と $0.75$）と $0.5$ を大小比較してみよう。',
        checkQuestion: '$0.5$ が $0.35$ と $0.75$ のあいだにあるとき、どの階級を通過しているかな？',
      },
      miniTeacherPromptHint: '例：「中央値は全体の0.5の位置だから…」で書いてみよう',
      answerPath: {
        steps: [
          '中央値は小さいほうから $0.5$（$50\\%$）の位置にある',
          '$2$ 冊未満では $0.35$ で未到達、$4$ 冊未満で $0.75$ となり $0.5$ を超える',
          'よって中央値は「$2$ 冊以上 $4$ 冊未満」の階級に入る',
        ],
        finalAnswerTex: '\\text{2冊以上4冊未満の階級}',
      },
    },
  },
  {
    id: 'sample_j1_cumulative_freq_ta',
    subjectId: 'math',
    unitId: 'j1_cumulative_freq',
    title: '人数の違う2クラスを「累積度数」で比べてはいけない理由',
    badge: '中1・比較表図解',
    mextAspect: 'thinking',
    difficulty: 3,
    problemText:
      'A組（$40$ 人）と B組（$25$ 人）で「通学時間 $20$ 分未満」の累積度数が A組 $20$ 人、B組 $15$ 人でした。どちらの組の方が $20$ 分未満の割合が高いか、理由とともに答えなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '20人の方が15人より多いから、A組の方が高いと思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_cumulative_freq',
      misconceptionDiagnosis: {
        empathyMessage: '人数の「大きさ」につい引っ張られちゃうよね！そこが定番の落とし穴だよ。',
        gapSummary:
          '全体の人数が違うときは、**人数そのもの（累積度数）ではなく割合（累積相対度数）**でそろえないとフェアに比べられないんだ。',
      },
      keyFocusPoints: [
        {
          title: '分母（クラスの人数）が違うと比較がゆがむ',
          explanation: '大勢いる組ほど、同じ割合でも人数だけ多く見えやすいよ。',
        },
        {
          title: 'どちらも「全体を $1$ とした割合」に直す',
          explanation: 'それぞれの累積度数を、それぞれのクラス全体の人数で割り算しよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'テストの「10問正解」と「8問正解」の落とし穴',
          body: '20問中10問正解（$50\\%$）と10問中8問正解（$80\\%$）では、正解数は少なくても $10$ 問中 $8$ 問の方がずっと優秀だよね。分母をそろえるのが大事なんだ。',
        },
        visual: {
          title: '累積度数と累積相対度数の使い分け',
          body: '比べたい相手によってどちらを使うべきか表で確かめよう。',
          diagram: {
            kind: 'compare_table',
            caption: '人数が違う集団の比較ルール',
            columns: ['表すもの', '人数の違う2集団の比較'],
            rows: [
              { label: '累積度数', values: ['そこまでの人数合計', '全体の差が影響し不向き'] },
              {
                label: '累積相対度数',
                values: ['全体に対する割合', '全体を1にそろえて比較できる'],
              },
            ],
          },
        },
        textbook: {
          title: '総数の異なるデータの比較',
          body: '度数の合計が異なる2つの集団を比べると、累積度数だけでは公平に判断できない。全体を $1$ とした累積相対度数を用いて割合で比較する。',
          formulaTex: '\\text{累積相対度数} = \\frac{\\text{累積度数}}{\\text{全体の度数}}',
        },
      },
      nextStepHint: {
        firstAction: 'A組は $20 \\div 40$、B組は $15 \\div 25$ をそれぞれ計算してみよう。',
        checkQuestion: '出た2つの小数を比べると、どちらの割合が高くなるかな？',
      },
      miniTeacherPromptHint: '例：「クラス全体の人数が違うから、割合に直して…」で書いてみよう',
      answerPath: {
        steps: [
          'A組の累積相対度数：$20 \\div 40 = 0.5$',
          'B組の累積相対度数：$15 \\div 25 = 0.6$',
          '全体の人数が異なるため累積相対度数で比べると、$0.6 > 0.5$ より B組の方が高い',
        ],
        finalAnswerTex: '\\text{B組（0.6 ＞ 0.5）}',
      },
    },
  },

  // ===== j2_box_plot (Math Grade 8: 3 problems) =====
  {
    id: 'sample_j2_box_plot_kb',
    subjectId: 'math',
    unitId: 'j2_box_plot',
    title: '四分位数（Q1・Q2・Q3）と四分位範囲の求め方',
    badge: '中2・ステップ図解',
    mextAspect: 'knowledge',
    difficulty: 1,
    problemText:
      '次の8個のデータについて、第1四分位数・中央値（第2四分位数）・第3四分位数・四分位範囲を求めなさい。\n$10, 14, 16, 18, 22, 26, 30, 34$',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '半分に割ったあと、どこからどこまでをもう一度半分にするのか迷う。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_box_plot',
      misconceptionDiagnosis: {
        empathyMessage: 'データの個数が偶数か奇数かで境目がズレやすく、最初は誰でも迷う単元だよ！',
        gapSummary:
          'まず小さい順に並べて **①全体の中央値（Q2）で左右に真っ二つ** にし、そのあと **②左の組の中央値（Q1）と右の組の中央値（Q3）** を順に出すだけだよ。',
      },
      keyFocusPoints: [
        {
          title: '必ず「小さい順」に並んでいるか最初に確認',
          explanation: '並び替えを忘れると四分位数が全部ズレてしまうので最初にチェックしよう。',
        },
        {
          title: '真ん中の2つに挟まれた値は「平均」をとる',
          explanation:
            '組の個数が偶数のときは、真ん中2つの数を足して $2$ で割った値がその組の中央値になるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '1本のロールケーキを4等分する切り方',
          body: 'いきなり3か所同時に切ろうとすると難しいけど、①まずど真ん中を切る（Q2）→ ②左半分を半分に切る（Q1）、右半分を半分に切る（Q3）と切ればぴったり4等分できるよね。',
        },
        visual: {
          title: '四分位数と四分位範囲の3ステップ',
          body: '例として 8 個のデータを真っ二つに割り、また半分にする手順を確認しよう。',
          diagram: {
            kind: 'step_flow',
            caption: '8個のデータを4等分する手順',
            steps: [
              { title: '1. 中央値 Q2 を出す', detail: '左4個・右4個に分け、4番目と5番目の平均' },
              { title: '2. Q1 と Q3 を出す', detail: '左4個の中央値が Q1、右4個の中央値が Q3' },
              { title: '3. 引き算で範囲', detail: 'Q3 − Q1 が箱の長さ（四分位範囲）' },
            ],
          },
        },
        textbook: {
          title: '四分位数と四分位範囲',
          body: 'データを値の大きさ順に並べたとき、中央値（第2四分位数）で前半と後半に分け、前半の中央値を第1四分位数（$Q_1$）、後半の中央値を第3四分位数（$Q_3$）という。$Q_3 - Q_1$ を四分位範囲という。',
          formulaTex: '\\text{四分位範囲} = Q_3 - Q_1',
        },
      },
      nextStepHint: {
        firstAction:
          '左右4個ずつ `[10, 14, 16, 18]` と `[22, 26, 30, 34]` に分けて、境目の平均を出してみよう。',
        checkQuestion: '出た $Q_3$ から $Q_1$ を引くと、箱の幅（四分位範囲）はいくつになるかな？',
      },
      miniTeacherPromptHint: '例：「まず真ん中で2つに分けてから、それぞれの…」で書いてみよう',
      answerPath: {
        steps: [
          '中央値（Q2）：4番目 $18$ と5番目 $22$ の平均 → $(18 + 22) \\div 2 = 20$',
          '第1四分位数（Q1）：下位 `[10, 14, 16, 18]` の中央値 → $(14 + 16) \\div 2 = 15$',
          '第3四分位数（Q3）：上位 `[22, 26, 30, 34]` の中央値 → $(26 + 30) \\div 2 = 28$',
          '四分位範囲：$28 - 15 = 13$',
        ],
        finalAnswerTex: 'Q_1=15,\\; Q_2=20,\\; Q_3=28,\\; \\text{四分位範囲}=13',
      },
    },
  },
  {
    id: 'sample_j2_box_plot_core',
    subjectId: 'math',
    unitId: 'j2_box_plot',
    title: 'ひげの長さが同じでも「箱の幅」が狭いほど安定する理由',
    badge: '中2・比較表図解',
    mextAspect: 'thinking',
    difficulty: 2,
    problemText:
      'A班とB班のテスト点数は、どちらも最小値 $40$ 点・最大値 $90$ 点（範囲 $50$ 点）ですが、箱ひげ図の「箱の長さ（四分位範囲）」は A班が $10$ 点、B班が $28$ 点でした。2つの班の散らばりの違いを説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '最小と最大が同じなら、どちらも同じくらい散らばっている気がした。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_box_plot',
      misconceptionDiagnosis: {
        empathyMessage:
          '最小〜最大だけ見るとそっくりだから、そこを見抜くのがまさに箱ひげ図の醍醐味だよ！',
        gapSummary:
          '全体の範囲（ひげの端から端）は**たった1人の極端な点数**でも広がるけど、箱の幅（四分位範囲）は **真ん中の $50\\%$ の人がどれくらい集まっているか** を映すんだ。',
      },
      keyFocusPoints: [
        {
          title: '箱の中にはデータの約 $50\\%$（半分）が詰まっている',
          explanation: '第1四分位数（$25\\%$）から第3四分位数（$75\\%$）までの区間が箱だよ。',
        },
        {
          title: '範囲と四分位範囲は「見ている相手」が違う',
          explanation: 'ひげ全体は端っこまで含めた散らばり、箱は中心部分の散らばりを表すよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'クラス全員の幅 vs 中央グループのかたまり具合',
          body: '身長の一番低い人と一番高い人が同じでも、半分の人がぎゅっと同じ身長帯に並んでいるクラスの方が「まとまりがある」よね。箱が狭い＝中央のグループがぎゅっとしている印だよ。',
        },
        visual: {
          title: '範囲と四分位範囲の比較表',
          body: '箱の幅が何を表しているか表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '範囲と四分位範囲が示す散らばり',
            columns: ['計算', '極端な1人の値の影響'],
            rows: [
              { label: '範囲（ひげの端〜端）', values: ['最大値 − 最小値', '大きく影響を受ける'] },
              {
                label: '四分位範囲（箱の長さ）',
                values: ['Q3 − Q1（中央50%）', '影響を受けにくい'],
              },
            ],
          },
        },
        textbook: {
          title: '箱ひげ図による散らばりの比較',
          body: '箱ひげ図の箱の部分には全データの真ん中の約 $50\\%$ が含まれる。四分位範囲が小さいほど中央付近にデータが集中しており、散らばりが小さいと判断できる。',
          formulaTex: '\\text{箱の長さ} = Q_3 - Q_1',
        },
      },
      nextStepHint: {
        firstAction: 'A班とB班のうち、箱の中に真ん中 $50\\%$ が狭い幅に集まっている方を探そう。',
        checkQuestion: '箱の幅が狭い班は、データ全体として散らばりが大きいかな、小さいかな？',
      },
      miniTeacherPromptHint: '例：「箱には真ん中の約50%が入っていて、幅が狭いほど…」で書いてみよう',
      answerPath: {
        steps: [
          '範囲は同じだが、四分位範囲は A班（$10$ 点）の方が B班（$28$ 点）より小さい',
          'よって A班の方が中央の約 $50\\%$ のデータが狭い範囲に集まっており、散らばりが小さい',
        ],
        finalAnswerTex: '\\text{A班の方が中央50\\%の散らばりが小さい}',
      },
    },
  },
  {
    id: 'sample_j2_box_plot_ta',
    subjectId: 'math',
    unitId: 'j2_box_plot',
    title: '箱ひげ図から「読み取れないもの」を見抜くコツ',
    badge: '中2・比較表図解',
    mextAspect: 'thinking',
    difficulty: 3,
    problemText:
      '「箱ひげ図を見ると、そのデータの平均値や、一番人数が多い階級（最頻値）が必ずわかる」という主張が正しくない理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '箱の中の線が平均値だと思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_box_plot',
      misconceptionDiagnosis: {
        empathyMessage:
          '箱の中の縦線を「平均値」と見間違えるのは、テストで本当によく出るひっかけだよ！',
        gapSummary:
          '箱ひげ図が描いているのは **5つの境目の値（最小・Q1・中央値・Q3・最大）だけ** だから、中身の詳しい並び方や足し算が必要な値（平均値）までは分からないんだ。',
      },
      keyFocusPoints: [
        {
          title: '箱の中の線は「平均値」ではなく「中央値（Q2）」',
          explanation: '平均値は問題文に別の印や数値がない限り、箱ひげ図の線だけでは確定しないよ。',
        },
        {
          title: '同じ箱ひげ図でも、ヒストグラムの形は色々あり得る',
          explanation: '山が2つに分かれていても、4等分の境目さえ同じなら同じ箱ひげ図になるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '身長順に並んで4つのグループに印をつけた写真',
          body: '4等分の印（境界線）の5か所だけをメモして残すと、全体の広がりはすぐ分かるけど、各グループの中でみんながどこにかたまっているかや全員の合計点（平均）は再現できないよね。',
        },
        visual: {
          title: '箱ひげ図で分かること／分からないこと',
          body: 'ヒストグラムとの得意・不得意を比較してみよう。',
          diagram: {
            kind: 'compare_table',
            caption: '箱ひげ図とヒストグラムの違い',
            columns: ['分かる情報', '分からない情報'],
            rows: [
              {
                label: '箱ひげ図',
                values: ['最小・Q1・中央値・Q3・最大', '平均値・正確な山の数/位置'],
              },
              {
                label: 'ヒストグラム',
                values: ['度数の山（ピーク）や分布の形', '個々の正確な四分位数の値'],
              },
            ],
          },
        },
        textbook: {
          title: '箱ひげ図の読み取りの注意点',
          body: '箱ひげ図は最小値・第1四分位数・中央値・第3四分位数・最大値の5つの値で分布を要約した図である。平均値や具体的なデータの山（最頻値）、総個数そのものは読み取れない。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '箱ひげ図を描くのに使われる「5つの値」を書き出して、そこに平均値があるか確認しよう。',
        checkQuestion:
          '同じ5つの境目を持つデータでも、中の人の集まり方が偏っていたら平均値はどうなるかな？',
      },
      miniTeacherPromptHint:
        '例：「箱の中の線は平均ではなく中央値で、5つの境目しか…」で書いてみよう',
      answerPath: {
        steps: [
          '箱ひげ図の線は平均値ではなく中央値（第2四分位数）を表している',
          '最小・Q1・中央値・Q3・最大の5値しか情報がないため、合計が必要な平均値や度数の偏り（最頻値・山の数）は特定できない',
        ],
        finalAnswerTex: '\\text{5つの境目の値しかなく平均・分布の山は不明なため}',
      },
    },
  },

  // ===== sci_j3_daniell_cell (Science Grade 9: 3 problems) =====
  {
    id: 'sample_sci_j3_daniell_cell_kb',
    subjectId: 'science',
    unitId: 'sci_j3_daniell_cell',
    title: 'ダニエル電池の「−極・＋極」と電極の重さの変化',
    badge: '中3・比較表図解',
    mextAspect: 'knowledge',
    difficulty: 1,
    problemText:
      '亜鉛板（うすい硫酸亜鉛水溶液）と銅板（硫酸銅水溶液）を素焼き板で仕切ったダニエル電池で、−極になる金属板と、しばらく電流を流したあとの亜鉛板・銅板それぞれの質量変化を答えなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'どっちが溶けて、どっちに銅が付くのかいつも逆にしてしまう。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_daniell_cell',
      misconceptionDiagnosis: {
        empathyMessage: '−極と＋極の役割が混ざって、質量が増える方と減る方が逆になりやすいよね！',
        gapSummary:
          '化学電池のカギは **「どちらの金属がよりイオンになって溶けやすいか」**。先に溶けて電子を手放す側が **−極**、届いた電子を水溶液の金属イオンが受け取る側が **＋極** だよ。',
      },
      keyFocusPoints: [
        {
          title: '溶けやすい方（亜鉛）と溶けにくい方（銅）',
          explanation:
            'イオンへのなりやすさは **亜鉛（Zn）＞ 銅（Cu）**。亜鉛が先に電子を置いて溶け出すよ。',
        },
        {
          title: 'イオンが溶ける＝減る／金属が付く＝増える',
          explanation:
            '固体がイオンになって水へ散ると軽く、水の中のイオンが固体になると重くなるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '荷物（電子）を手放して海に溶ける旅人と、受け取って着地する旅人',
          body: '亜鉛の町では板の粒が荷物を置いて海へ泳ぎ出すから、町の地面（板）は少しずつ削れて減るよ。逆に銅の町では海のイオンが荷物を受け取って板に降り立つから、銅が付着して増えるんだ。',
        },
        visual: {
          title: '両極で起きる反応の比較',
          body: '電子が「出る側」か「入る側」かで整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: 'ダニエル電池の2つの極で起こること',
            columns: ['金属板・水溶液', '電子とイオンの動き'],
            rows: [
              {
                label: 'イオンになりやすい側',
                values: ['亜鉛板（硫酸亜鉛）', '金属が電子を出して溶け出す'],
              },
              {
                label: 'イオンになりにくい側',
                values: ['銅板（硫酸銅）', '銅イオンが電子を受け取り銅になる'],
              },
            ],
          },
        },
        textbook: {
          title: 'ダニエル電池の電極反応',
          body: 'ダニエル電池では、銅よりイオンになりやすい亜鉛板が−極となり電子を放出する。電子は導線を通って＋極の銅板へ流れ、硫酸銅水溶液中の銅イオンが電子を受け取って銅が析出する。',
          formulaTex: '\\text{Zn} \\to \\text{Zn}^{2+} + 2\\text{e}^-',
        },
      },
      nextStepHint: {
        firstAction: '亜鉛と銅のうち「イオンになって溶けやすい方」を確認して −極を決めよう。',
        checkQuestion:
          '板から溶け出してイオンになる側と、水溶液のイオンが金属としてくっつく側、それぞれ重さはどうなるかな？',
      },
      miniTeacherPromptHint: '例：「溶けやすい亜鉛が電子を出して−極になり…」で書いてみよう',
      answerPath: {
        steps: [
          '亜鉛は銅よりイオンになりやすいため、亜鉛板が −極（電子が出る側）になる',
          '亜鉛板は亜鉛イオンとして溶け出すため質量が減少する',
          '銅板（＋極）では水溶液の銅イオンが電子を受け取って銅が付着するため質量が増加する',
        ],
        finalAnswerTex: '\\text{−極＝亜鉛板／亜鉛板は減少し銅板は増加}',
      },
    },
  },
  {
    id: 'sample_sci_j3_daniell_cell_core',
    subjectId: 'science',
    unitId: 'sci_j3_daniell_cell',
    title: 'ダニエル電池に「セロハン・素焼き板」を入れる本当の理由',
    badge: '中3・ステップ図解',
    mextAspect: 'thinking',
    difficulty: 2,
    problemText:
      'ダニエル電池で、硫酸亜鉛水溶液と硫酸銅水溶液のあいだをセロハンや素焼き板で仕切る理由を説明しなさい（ガラス板ではダメな理由も含めること）。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'ただ混ざらないようにするだけなら、ガラス板でもよさそうに思えた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_daniell_cell',
      misconceptionDiagnosis: {
        empathyMessage: '「混ざらないためならガラス板でもいいのでは？」は本当に鋭い疑問だよ！',
        gapSummary:
          '仕切りには **①2つの水溶液がすぐ混ざるのを防ぐ** ことと、**②小さな穴でイオンだけを行き来させ、電気のかたよりを消す** ことの2つの役目があるんだ。',
      },
      keyFocusPoints: [
        {
          title: '混ざりすぎると導線に電子が流れず反応が終わる',
          explanation:
            'もし銅イオンが亜鉛板に直接触れると、そこで直接電子を受け取ってしまい電池として働きにくくなるよ。',
        },
        {
          title: 'イオンが通れないガラス板では回路がつながらない',
          explanation:
            '−極側は陽イオンが増え、＋極側は陽イオンが減るため、イオンの移動でバランスを保つ必要があるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '混ざるのは防ぎつつ、お金だけ通す「小さな窓口」',
          body: '2つの部屋を壁（ガラス板）で完全にとじると人が動けず電気の流れが止まるよ。逆に仕切りを全部外すとみんなが一気に混ざってしまう。小さな穴の網（セロハン・素焼き板）があるから、必要な粒だけを通しつつ秩序を保てるんだ。',
        },
        visual: {
          title: '仕切りが果たす2つの仕事',
          body: 'セロハン・素焼き板の「通さないもの」と「通すもの」を確認しよう。',
          diagram: {
            kind: 'step_flow',
            caption: 'ダニエル電池の仕切りの役割',
            steps: [
              { title: '1. 急な混合を防ぐ', detail: '銅イオンが直接亜鉛板に触れるのを防ぐ' },
              { title: '2. イオンだけ通す', detail: '小さな穴から硫酸イオンや亜鉛イオンが移動' },
              { title: '3. 電流が続く', detail: '電気の偏りが解消され、導線に電子が流れ続ける' },
            ],
          },
        },
        textbook: {
          title: '素焼き板・セロハンの役割',
          body: 'ダニエル電池の仕切りは、硫酸銅水溶液と硫酸亜鉛水溶液が急に混ざるのを防ぐと同時に、硫酸イオン（$\\text{SO}_4^{2-}$）や亜鉛イオン（$\\text{Zn}^{2+}$）などのイオンを通過させて回路を成立させる役割を持つ。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          'もし完全な壁（ガラス板）で仕切ったら、両側の水溶液のイオンの偏りがどうなるか考えよう。',
        checkQuestion:
          '「混ざるのを防ぐ」と「イオンを通す」の2つを同時にこなせるのはどの性質のおかげかな？',
      },
      miniTeacherPromptHint: '例：「水溶液がすぐ混ざるのを防ぎつつ、イオンだけは…」で書いてみよう',
      answerPath: {
        steps: [
          '2つの水溶液が急に混ざると、銅イオンが直接亜鉛板と反応してしまい電池の効率が下がる',
          'ガラス板のように完全にせき止めるとイオンが移動できず、電気的偏りが起きて電流が止まる',
          '小さな穴がある素焼き板・セロハンなら、急な混合を防ぎつつイオンを通して電流を流し続けられる',
        ],
        finalAnswerTex: '\\text{混合を防ぎつつイオンを通し電気の偏りを解消するため}',
      },
    },
  },
  {
    id: 'sample_sci_j3_daniell_cell_ta',
    subjectId: 'science',
    unitId: 'sci_j3_daniell_cell',
    title: 'ダニエル電池がボルタ型電池より長く安定して流れる理由',
    badge: '中3・比較表図解',
    mextAspect: 'thinking',
    difficulty: 3,
    problemText:
      'ボルタ型電池（亜鉛板・銅板・うすい塩酸）ではすぐに電流が弱くなりますが、ダニエル電池では比較的長く安定した電流を取り出せます。＋極で発生する物質の違いに注目して説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '同じ亜鉛板と銅板を使っているのに、電流のもち方が違う理由がピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_daniell_cell',
      misconceptionDiagnosis: {
        empathyMessage: '使っている金属板が同じなのに性能がこんなに違うのは不思議だよね！',
        gapSummary:
          '秘密は **「＋極（銅板）で電子を受け取る相手」**。ボルタ型電池では気体が発生して板をおおってしまうのに対し、ダニエル電池では **金属そのもの** が板に析出するから邪魔されにくいんだ。',
      },
      keyFocusPoints: [
        {
          title: 'ボルタ型電池の＋極：気体（泡）が邪魔をする',
          explanation:
            'うすい塩酸の水素イオンが電子を受け取ると、銅板の表面が泡（水素）でおおわれ反応が妨げられるよ。',
        },
        {
          title: 'ダニエル電池の＋極：気体は出ず、銅が付着する',
          explanation:
            '銅イオンが電子を受け取って同じ銅になるから、泡のバリケードができず安定しやすいんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '駅の改札に「透明な壁（泡）」ができるか、「床がちょっと厚くなる（銅）」だけか',
          body: '改札（銅板）の前にどんどん風船（水素の泡）が詰まったら人は通れなくなるよね。でも床に薄いタイル（銅）が1枚増えるだけなら、変わらずスムーズに通り続けられるイメージだよ。',
        },
        visual: {
          title: 'ボルタ型電池とダニエル電池の比較',
          body: '＋極の表面で何が起きるかを並べて確かめよう。',
          diagram: {
            kind: 'compare_table',
            caption: '＋極の反応と電流の安定性',
            columns: ['＋極で電子を受け取るイオン', '＋極に生じる物質'],
            rows: [
              {
                label: 'ボルタ型電池',
                values: ['水素イオン（H⁺）', '水素の気体（泡が表面を覆う）'],
              },
              {
                label: 'ダニエル電池',
                values: ['銅イオン（Cu²⁺）', '銅の固体（泡が出ず邪魔されない）'],
              },
            ],
          },
        },
        textbook: {
          title: 'ダニエル電池の利点',
          body: 'ボルタ型電池は＋極（銅板）に水素の気体が発生して表面をおおうため電流が弱くなりやすい。ダニエル電池は＋極で銅イオンが銅として析出し気体が発生しないため、長時間安定した電流が得られる。',
          formulaTex: '\\text{Cu}^{2+} + 2\\text{e}^- \\to \\text{Cu}',
        },
      },
      nextStepHint: {
        firstAction:
          '表の2行目を見て、ダニエル電池の＋極に気体（泡）が出るかどうかチェックしよう。',
        checkQuestion:
          '気体の泡で銅板が覆われる場合と、銅が析出する場合とで、どちらが反応を続けやすいかな？',
      },
      miniTeacherPromptHint:
        '例：「ボルタ型は水素の泡で邪魔されるけど、ダニエルは…」で書いてみよう',
      answerPath: {
        steps: [
          'ボルタ型電池では＋極の銅板で水素が発生し、泡が表面をおおって反応を妨げるためすぐ弱くなる',
          'ダニエル電池では＋極で銅イオンが電子を受け取り銅が析出するだけで水素が発生しないため、安定した電流が長く続く',
        ],
        finalAnswerTex: '\\text{＋極で水素が発生せず銅が析出するため}',
      },
    },
  },
];
