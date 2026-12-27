import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';
import type { StuckType, WhylyExplanation } from '@/features/explanation/domain/schema';

interface CompactMathSeed {
  readonly id: string;
  readonly unitId: string;
  readonly mextAspect: 'knowledge' | 'thinking';
  readonly difficulty: 1 | 3;
  readonly title: string;
  readonly badge: string;
  readonly problemText: string;
  readonly defaultStuckType: StuckType;
  readonly sampleAttemptText: string | null;
  readonly empathy: string;
  readonly gap: string;
  readonly focus: readonly [readonly [string, string], readonly [string, string]];
  readonly analogy: readonly [string, string];
  readonly visual: WhylyExplanation['whyExplanations']['visual'];
  readonly textbook: readonly [string, string, string | null];
  readonly hint: readonly [string, string];
  readonly miniHint: string;
  readonly steps: readonly string[];
  readonly finalAnswerTex: string;
}

function build(item: CompactMathSeed): SampleProblemSeed {
  return {
    id: item.id,
    subjectId: 'math',
    unitId: item.unitId,
    title: item.title,
    badge: item.badge,
    problemText: item.problemText,
    defaultStuckType: item.defaultStuckType,
    sampleAttemptText: item.sampleAttemptText,
    mextAspect: item.mextAspect,
    difficulty: item.difficulty,
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: item.unitId,
      misconceptionDiagnosis: { empathyMessage: item.empathy, gapSummary: item.gap },
      keyFocusPoints: [
        { title: item.focus[0][0], explanation: item.focus[0][1] },
        { title: item.focus[1][0], explanation: item.focus[1][1] },
      ],
      whyExplanations: {
        analogy: { title: item.analogy[0], body: item.analogy[1] },
        visual: item.visual,
        textbook: {
          title: item.textbook[0],
          body: item.textbook[1],
          formulaTex: item.textbook[2],
        },
      },
      nextStepHint: { firstAction: item.hint[0], checkQuestion: item.hint[1] },
      miniTeacherPromptHint: item.miniHint,
      answerPath: { steps: [...item.steps], finalAnswerTex: item.finalAnswerTex },
    },
  };
}

/**
 * Math Grade 9 (J3) expansion: 11 units × 2 aspects (knowledge basic + thinking applied) = 22 problems.
 */
export const MATH_ASPECTS_J3_SEED: readonly SampleProblemSeed[] = [
  // 1. j3_expand_poly
  build({
    id: 'sample_j3_expand_poly_kb',
    unitId: 'j3_expand_poly',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '和と差の公式は真ん中が消えてスッキリ',
    badge: '中3・ステップ図解',
    problemText: '次の式を展開しなさい。\n$(x + 5)(x - 5)$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '真ん中に +10x や −10x を残してしまった。',
    empathy: 'プラスとマイナスの同じ数が並んだら、真ん中が打ち消し合う合図だよ！',
    gap: '$+5x$ と $-5x$ が **足すとちょうど 0 になって消える** から、残るのは **「前² − 後²」** だけなんだ。',
    focus: [
      ['同じ数字の＋と−のペア', '真ん中の項は必ず $0$ になって消滅するよ。'],
      ['後ろは必ずマイナス', 'プラス×マイナスだから後ろの符号は常に「−」になるよ。'],
    ],
    analogy: [
      '右に5歩＋左に5歩で差し引きゼロ',
      '行きと帰りがぴったり同じ歩数だから、真ん中の移動だけ完全にキャンセルされて最初と最後だけ残るイメージだよ。',
    ],
    visual: {
      title: '和と差の積を展開する2ステップ',
      body: '「真ん中が消える！」を確かめてみよう。',
      diagram: {
        kind: 'step_flow',
        caption: '和と差の積の公式',
        steps: [
          { title: '1. 前どうしを掛ける', detail: 'x × x で前の2乗を作る' },
          { title: '2. 後どうしを引く', detail: '真ん中が消えるので −(後の2乗) だけ残す' },
        ],
      },
    },
    textbook: [
      '和と差の積の公式',
      '同じ項の和と差の積は、それぞれの2乗の差になる。',
      '(a + b)(a - b) = a^2 - b^2',
    ],
    hint: [
      '公式 $(a + b)(a - b) = a^2 - b^2$ に $a = x, b = 5$ を当てはめてみよう。',
      '後ろの $5$ を $2$ 乗した数を引き算するとどんな式になるかな？',
    ],
    miniHint: '例：「真ん中の + と − が打ち消し合うから…」で書いてみよう',
    steps: ['$x^2 - 5^2$', '$x^2 - 25$'],
    finalAnswerTex: 'x^2 - 25',
  }),
  build({
    id: 'sample_j3_expand_poly_ta',
    unitId: 'j3_expand_poly',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '(x − 3)² で「真ん中の 2ab」と「末尾の符号」を守る',
    badge: '中3・比較表図解',
    problemText: '次の計算が間違いやすい理由を説明しつつ展開しなさい。\n$(x - 3)^2$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'x² − 9 と書いてしまい、真ん中の項が丸ごと消えた。',
    empathy: '「2乗を中に配る」ってやりたくなるの、中3の全員が一度は通る道だよ！',
    gap: '$(x - 3)^2$ は **$(x - 3)(x - 3)$ の4回かけ算** だから、真ん中に **「2倍の項」** が必ず出て、末尾は **負×負でプラス** になるんだ。',
    focus: [
      ['2乗は「かっこ2つ並べる」意味', '展開すると $-3x$ が2回出てくるから真ん中が消えないよ。'],
      ['末尾は (−3) × (−3) でプラス', 'マイナスを2回掛けるので最後は必ず足し算になるよ。'],
    ],
    analogy: [
      '正方形のタイルの面積',
      '辺の長さが $(x - 3)$ の正方形を作ると、面積は「角の2枚」だけじゃなく細長い長方形が2本分ちゃんと関係してくるよ。',
    ],
    visual: {
      title: '正しい展開とよくあるミスを比較',
      body: '「前² ± 2×前×後 ＋ 後²」の3つの項をそろえよう。',
      diagram: {
        kind: 'compare_table',
        caption: '平方の公式のチェックポイント',
        columns: ['項の数', '末尾の符号'],
        rows: [
          { label: 'よくあるミス', values: ['2項だけ (x² − 9)', 'マイナス（誤り）'] },
          { label: '正しい展開', values: ['3項 (前² − 2前後 ＋ 後²)', 'プラス（正）'] },
        ],
      },
    },
    textbook: [
      '差の平方の公式',
      '$(a - b)^2$ は $a^2 - 2ab + b^2$ に展開され、中央項 $-2ab$ と正の定数項 $+b^2$ を含む。',
      '(a - b)^2 = a^2 - 2ab + b^2',
    ],
    hint: [
      '公式 $a^2 - 2ab + b^2$ で、中央項 $-2 \\times x \\times 3$ と末尾 $(-3)^2$ を別々に計算しよう。',
      '3つの項を並べて書くと、どんな式になりそうかな？',
    ],
    miniHint: '例：「かっこが2つあるから真ん中が2回ぶん出て…」で書いてみよう',
    steps: ['$x^2 - 2 \\times x \\times 3 + (-3)^2$', '$x^2 - 6x + 9$'],
    finalAnswerTex: 'x^2 - 6x + 9',
  }),

  // 2. j3_factorization
  build({
    id: 'sample_j3_factorization_kb',
    unitId: 'j3_factorization',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '和と積のペアで因数分解する基本',
    badge: '中3・ステップ図解',
    problemText: '次の式を因数分解しなさい。\n$x^2 + 7x + 12$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「かけて7、たして12」と逆にしてしまった。',
    empathy: '「かけて後ろ、たして真ん中」のリズムで探せば一瞬だよ！',
    gap: 'まずは **候補が少ない「かけ算のペア（後ろの数）」から書き出す** と、足し算に合う1組がすぐ見つかるんだ。',
    focus: [
      [
        'かけ算から先に書き出す',
        '足して $7$ は無限にあるけど、かけて $12$ の整数ペアは少ししかないよ。',
      ],
      ['全部プラスなら2つともプラス', '真ん中も後ろも＋なら、探すペアは正の数だけでOKだよ。'],
    ],
    analogy: [
      '合言葉のロックを絞る',
      'ヒントが広い方（たし算）より、候補が狭い方（かけ算）から先に当たると鍵が一瞬で開くよ。',
    ],
    visual: {
      title: '因数分解の3ステップ',
      body: '「かけて後ろ → たして真ん中 → かっこへ入れる」の順！',
      diagram: {
        kind: 'step_flow',
        caption: 'x² + (a+b)x + ab の因数分解',
        steps: [
          { title: '1. かけて +12 の組', detail: '(1,12), (2,6), (3,4) を挙げる' },
          { title: '2. たして +7 を選ぶ', detail: '和が 7 になるペアを1組決める' },
          { title: '3. 展開して逆確認', detail: '頭の中で戻して合っているかチェック' },
        ],
      },
    },
    textbook: [
      '乗法公式の逆による因数分解',
      '積が $q$、和が $p$ となる2数 $a, b$ を見つけて $x^2 + px + q = (x + a)(x + b)$ と変形する。',
      'x^2 + (a + b)x + ab = (x + a)(x + b)',
    ],
    hint: [
      'かけて $12$ になるペア $(1, 12), (2, 6), (3, 4)$ のそれぞれの和を計算してみよう。',
      '和が $7$ になるペアを使ってかっこ2つに並べるとどうなるかな？',
    ],
    miniHint: '例：「候補の少ないかけ算ペアから探して…」で書いてみよう',
    steps: ['積が $12$ で和が $7$ の数は $3$ と $4$', '$(x + 3)(x + 4)$'],
    finalAnswerTex: '(x + 3)(x + 4)',
  }),
  build({
    id: 'sample_j3_factorization_ta',
    unitId: 'j3_factorization',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'かけ算がマイナスのペアで符号を迷わず見抜く',
    badge: '中3・比較表図解',
    problemText: '次の式を因数分解しなさい。\n$x^2 - 2x - 15$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '3 と 5 のどちらにマイナスを付けるか逆にしてしまった。',
    empathy: '後ろがマイナスのときは「どっちが大きいか」だけ見れば符号ミスゼロだよ！',
    gap: '積が負なら **1つは＋・1つは−**。そして和が負なら **絶対値が大きい方にマイナス** を付けるんだ。',
    focus: [
      [
        '積がマイナス＝異符号ペア',
        '同じ符号どうしは必ずプラスになるので、まず「＋と−1つずつ」に決まるよ。',
      ],
      ['和の符号は「強い方」が勝つ', '真ん中が $-2$ だから、絶対値が大きい方に「−」が付くよ。'],
    ],
    analogy: [
      '差が 2 の綱引きでマイナスチーム勝ち',
      '数字の大きさが $5$ と $3$ のとき、差が $2$ で負が勝つなら、$5$ の方がマイナスチームに決まっているよね。',
    ],
    visual: {
      title: '積と和の符号からペアを決める表',
      body: '「まず積 → 次に和」で符号パターンが確定するよ。',
      diagram: {
        kind: 'compare_table',
        caption: '因数分解の符号決定ルール',
        columns: ['ペアの符号', '見極め方'],
        rows: [
          { label: '積＋・和＋', values: ['どちらも＋', '和が合う組を探す'] },
          { label: '積＋・和−', values: ['どちらも−', '和が合う組を探す'] },
          { label: '積−', values: ['＋と−が1つずつ', '絶対値大に和の符号'] },
        ],
      },
    },
    textbook: [
      '異符号ペアの因数分解',
      '定数項が負のとき、積が負となる2数は異符号であり、1次の係数の符号が絶対値の大きい方の符号と一致する。',
      'x^2 + (a + b)x + ab = (x + a)(x + b)',
    ],
    hint: [
      'かけて $15$、差が $2$ になる2つの正の数を先に見つけよう。',
      '真ん中がマイナスなので、大きい方の数に「−」を付けて並べるとどんな式になるかな？',
    ],
    miniHint: '例：「かけてマイナスだから異符号で、大きい方に…」で書いてみよう',
    steps: [
      '差が $2$・積が $15$ は $3$ と $5$',
      '和が $-2$ なので $+3$ と $-5$',
      '$(x - 5)(x + 3)$',
    ],
    finalAnswerTex: '(x - 5)(x + 3)',
  }),

  // 3. j3_square_roots
  build({
    id: 'sample_j3_square_roots_kb',
    unitId: 'j3_square_roots',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '分母の有理化は「分母の √ を上下に掛ける」',
    badge: '中3・ステップ図解',
    problemText: '次の式の分母を有理化しなさい。\n$\\frac{6}{\\sqrt{3}}$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '分母だけ √3 を掛けてしまい、値の大きさが変わってしまった。',
    empathy: '通分や約分と同じで「上下に同じ数を掛ける＝1を掛ける」から値は変わらないよ！',
    gap: '分母のルートを外すには **分母と分子の両方に $\\sqrt{3}$ を掛けて**、最後に整数どうしを約分するんだ。',
    focus: [
      ['√a × √a ＝ a の性質を使う', '分母のルートは同じルートをもう1回掛ければ整数に変わるよ。'],
      ['最後に必ず約分する', '分母が整数になったあと、分子の係数と約分できるか確認しよう。'],
    ],
    analogy: [
      '分数を「見た目の変装」で整える',
      '$\\frac{\\sqrt{3}}{\\sqrt{3}}$ はただの $1$。大きさは1ミリも変えずに、分母だけきれいな整数に着替えさせるイメージだよ。',
    ],
    visual: {
      title: '分母の有理化の3ステップ',
      body: '「上下に掛ける → 分母を整数化 → 約分」の順だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '有理化の手順',
        steps: [
          { title: '1. 上下に √ を掛ける', detail: '分母と同じルートを分子にも分母にも掛ける' },
          { title: '2. 分母を整数にする', detail: '√3 × √3 = 3 のようにルートを外す' },
          { title: '3. 外の数字を約分', detail: '分子と分母の整数どうしを約分して完成' },
        ],
      },
    },
    textbook: [
      '分母の有理化',
      '分母に根号を含む分数の分母・分子に同じ根号を掛けて、分母を根号を含まない数（有理数）に直す操作。',
      '\\frac{b}{\\sqrt{a}} = \\frac{b\\sqrt{a}}{a} \\quad (a > 0)',
    ],
    hint: [
      '分母と分子の両方に $\\sqrt{3}$ を掛けて、分母を整数に直してみよう。',
      '分子の $6$ と分母の $3$ を約分するとどんな形になるかな？',
    ],
    miniHint: '例：「分母と分子の両方に同じ√を掛ければ値は…」で書いてみよう',
    steps: [
      '$\\frac{6\\sqrt{3}}{\\sqrt{3}\\sqrt{3}} = \\frac{6\\sqrt{3}}{3}$',
      '約分して $2\\sqrt{3}$',
    ],
    finalAnswerTex: '2\\sqrt{3}',
  }),
  build({
    id: 'sample_j3_square_roots_ta',
    unitId: 'j3_square_roots',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '√18 − √8 が計算できる理由は「√の中を簡単にする」から',
    badge: '中3・比較表図解',
    problemText: '次の式を簡単にしなさい。\n$\\sqrt{18} - \\sqrt{8}$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '√の中が違うから計算できない、または √10 と答えてしまった。',
    empathy: '見た目だと別のルートだけど、中身を小さくすると「同じルート」が隠れて出てくるんだよ！',
    gap: 'まずは **ルートの中から2乗のペアを外へ出して（$a\\sqrt{b}$ の形）**、同じルートどうしかどうか確かめるんだ。',
    focus: [
      ['18＝9×2、8＝4×2 に分ける', 'それぞれ $3^2$ と $2^2$ のペアが外に出られるよ。'],
      [
        '中が同じになったあとで引き算',
        '前の係数だけを引き算して、ルートの中身は絶対に引かないよ。',
      ],
    ],
    analogy: [
      '両替してからまとめて数える',
      '1000円札の束と500円玉のままじゃ比べにくいけど、どちらも「同じ単位」に直せばスッと引き算できるよね。',
    ],
    visual: {
      title: '√ の加減でできること・ダメなこと',
      body: '「中身を引き算」はNG、「a√bに直して同類項」はOK！',
      diagram: {
        kind: 'compare_table',
        caption: '平方根の足し引きチェック',
        columns: ['やり方', '判定'],
        rows: [
          { label: '中どうしを引く', values: ['√(18 − 8) = √10', '×（まちがい）'] },
          { label: 'a√b に直して引く', values: ['係数どうしを引く', '○（正しい）'] },
        ],
      },
    },
    textbook: [
      '平方根の簡略化と加減',
      '$\\sqrt{a^2 b} = a\\sqrt{b}$ を用いて根号内を最も小さい自然数にしたのち、同じ根号の項をまとめる。',
      '\\sqrt{a^2 b} = a\\sqrt{b} \\quad (a>0,\\; b>0)',
    ],
    hint: [
      '$\\sqrt{18}$ と $\\sqrt{8}$ をそれぞれ $a\\sqrt{b}$ の形へ直してみよう。',
      '同じルートにそろったら、前の係数どうしを引くといくつ残るかな？',
    ],
    miniHint: '例：「見た目が違っても a√b に直すと中身が…」で書いてみよう',
    steps: [
      '$\\sqrt{18} = 3\\sqrt{2}$、$\\sqrt{8} = 2\\sqrt{2}$',
      '$3\\sqrt{2} - 2\\sqrt{2} = \\sqrt{2}$',
    ],
    finalAnswerTex: '\\sqrt{2}',
  }),

  // 4. j3_quadratic_eq
  build({
    id: 'sample_j3_quadratic_eq_kb',
    unitId: 'j3_quadratic_eq',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '平方根の考え方で解く二次方程式（±を忘れない）',
    badge: '中3・ステップ図解',
    problemText: '次の二次方程式を解きなさい。\n$(x - 1)^2 = 9$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'x − 1 = 3 の片方だけ解いてマイナスの解を落としてしまった。',
    empathy: '展開する前に平方根を取るのが一番速くてカッコいい解き方だよ！',
    gap: '2乗して $9$ になる数は **$+3$ だけじゃなく $-3$ もある** から、**最初に $\\pm$ を付けて** 2通りの答えを出すんだ。',
    focus: [
      ['わざわざ展開しない', '$(x - 1)$ を1つの大きなカタマリと見て、一気に平方根を取るよ。'],
      ['最後に 1 を足した2つの解', '$-1$ を移項すると、$+1+3$ と $+1-3$ の2つに分かれるよ。'],
    ],
    analogy: [
      '「2乗の箱」の中身は＋と−の2人',
      '箱を2乗したら9になった。中に入っていた候補は「+3」と「−3」の2人いるから、両方チェックしないと片方見落とすよ。',
    ],
    visual: {
      title: '平方根で解く3ステップ',
      body: '「± を付ける → 移項する → 2つ計算する」の順だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '(x + p)² = q の解き方',
        steps: [
          { title: '1. ± を付けて外す', detail: '左辺の2乗を外し、右辺に ±√ を付ける' },
          { title: '2. −1 を移項', detail: '定数項を右辺へ移項して整える' },
          { title: '3. 2つとも計算', detail: '足した値と引いた値を別々に出す' },
        ],
      },
    },
    textbook: [
      '平方根を利用した二次方程式の解法',
      '$(x + p)^2 = q$（$q > 0$）は $x + p = \\pm\\sqrt{q}$ より $x = -p \\pm \\sqrt{q}$ と解ける。',
      'A^2 = q \\iff A = \\pm\\sqrt{q}',
    ],
    hint: [
      '2乗を外すとき、右辺の $9$ はどんな「±つきの数」になるかな？',
      '$1 + 3$ と $1 - 3$ の 2 つをそれぞれ計算すると、どんな 2 つの解が出るかな？',
    ],
    miniHint: '例：「2乗して9になる数はプラスとマイナスの…」で書いてみよう',
    steps: ['$x - 1 = \\pm 3$', '$x = 1 \\pm 3$', '$x = 4, -2$'],
    finalAnswerTex: 'x = 4, -2',
  }),
  build({
    id: 'sample_j3_quadratic_eq_ta',
    unitId: 'j3_quadratic_eq',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '二次方程式の「x で割ってはいけない」落とし穴',
    badge: '中3・比較表図解',
    problemText: '次の方程式を間違えずに解きなさい。\n$x^2 = 5x$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '両辺を x で割って x = 5 だけと答えてしまった。',
    empathy:
      '「両辺を $x$ で割る」のは、実は **$x = 0$ の答えを消してしまう** 超危険な操作なんだ！',
    gap: '文字 $x$ は $0$ かもしれないから勝手に割らず、**すべて左辺に集めて共通因数 $x$ でくくる** と 2 つの解が両方残るよ。',
    focus: [
      [
        '0 で割ることは数学で禁止',
        '両辺を $x$ で割る操作は「$x \\neq 0$」を勝手に仮定したことになるよ。',
      ],
      ['移項して因数分解 x(x−5)=0', 'AB＝0 の形にすれば、$x = 0$ もちゃんと顔を出すよ。'],
    ],
    analogy: [
      '容疑者の1人を勝手に消去してしまう',
      '犯人候補に「0」が混ざっているのに「0じゃないだろう」と消して捜査したら、答えが半分抜け落ちちゃうよね。',
    ],
    visual: {
      title: 'x で割る危険な解法 vs 正しい因数分解',
      body: '「右辺を 0 にしてくくる」を絶対に守ろう。',
      diagram: {
        kind: 'compare_table',
        caption: 'x² = 5x の解き方比較',
        columns: ['やり方', '出てくる解'],
        rows: [
          { label: '両辺を x で割る', values: ['0 の可能性を消す', '1個しか出ない（NG）'] },
          { label: '左辺へ移項してくくる', values: ['x(x−p)=0 の形に変形', '2個とも出る（OK）'] },
        ],
      },
    },
    textbook: [
      '共通因数による二次方程式の解法',
      '未知数で両辺を割ると $x = 0$ の解を失うため、必ず $x^2 - px = 0$ と移項し $x(x - p) = 0$ に因数分解する。',
      'x(x - p) = 0 \\iff x = 0 \\text{ または } x = p',
    ],
    hint: [
      'まず $5x$ を左辺に移項して、右辺が $0$ の式を作ろう。',
      '左辺を共通因数 $x$ でくくると、かけ算が $0$ になる $x$ は何個出てくるかな？',
    ],
    miniHint: '例：「x が 0 かもしれないので割らずに…」で書いてみよう',
    steps: ['移項：$x^2 - 5x = 0$', '因数分解：$x(x - 5) = 0$', '$x = 0, 5$'],
    finalAnswerTex: 'x = 0, 5',
  }),

  // 5. j3_quadratic_formula
  build({
    id: 'sample_j3_quadratic_formula_kb',
    unitId: 'j3_quadratic_formula',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '係数 a, b, c を符号ごと抜いて解の公式へ代入',
    badge: '中3・ステップ図解',
    problemText: '解の公式を使って次の二次方程式を解きなさい。\n$x^2 - 4x + 1 = 0$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText:
      '公式の「−b」のマイナスと b = −4 のマイナスを消してしまい −4 と入れてしまった。',
    empathy:
      '「−b」は b の符号をひっくり返すスイッチだよ！符号ミスが一番起きる所だから先に書き出そう。',
    gap: '$a = 1, b = -4, c = 1$ と **横にメモしてから公式に入れる** ことで、$-(-4) = +4$ や約分を安全に通せるんだ。',
    focus: [
      ['最初に a, b, c をメモする', '頭の中だけで入れると符号の二重反転を見落としやすいよ。'],
      [
        '最後にルートを簡単にして約分',
        '分子の2つの項と分母を **3か所まとめて** 同じ数で約分するよ。',
      ],
    ],
    analogy: [
      '料理前に材料をボウルに出して計量',
      '冷蔵庫からそのまま投げ入れると量を間違える。$a, b, c$ を小皿に分けるひと手間で成功率が跳ね上がるよ。',
    ],
    visual: {
      title: '解の公式をミスなく使う3手順',
      body: '「抜く → 入れる → 整えて約分」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '解の公式の安全ステップ',
        steps: [
          { title: '1. a, b, c を符号ごとメモ', detail: 'a=1, b=−4, c=1 を明確にする' },
          { title: '2. かっこ付きで代入', detail: '−b は −(−4) に、b² は (−4)² にする' },
          { title: '3. √ を整理し3か所約分', detail: '分母と分子の両項を同時に割る' },
        ],
      },
    },
    textbook: [
      '二次方程式の解の公式',
      '$ax^2 + bx + c = 0$（$a \\neq 0,\\; b^2 - 4ac \\ge 0$）の解は $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$。',
      'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    ],
    hint: [
      'まず $b = -4$ なので、公式の $-b$ と $b^2 - 4ac$ の値がいくつか計算しよう。',
      '出てきた $\\sqrt{12}$ を $2\\sqrt{3}$ に直して、分母と分子全体を $2$ で割るとどうなるかな？',
    ],
    miniHint: '例：「−b に負の数を入れると符号がプラスに…」で書いてみよう',
    steps: [
      '$x = \\frac{4 \\pm \\sqrt{(-4)^2 - 4 \\cdot 1 \\cdot 1}}{2} = \\frac{4 \\pm \\sqrt{12}}{2}$',
      '$= \\frac{4 \\pm 2\\sqrt{3}}{2} = 2 \\pm \\sqrt{3}$',
    ],
    finalAnswerTex: 'x = 2 \\pm \\sqrt{3}',
  }),
  build({
    id: 'sample_j3_quadratic_formula_ta',
    unitId: 'j3_quadratic_formula',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '解の公式の「片側だけ約分」を防ぐ鉄則',
    badge: '中3・比較表図解',
    problemText:
      '次の式を最も簡単な形に約分し、間違えやすい理由も説明しなさい。\n$\\frac{6 \\pm 2\\sqrt{5}}{2}$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText:
      '6 と 2 だけ約分して 3 ± 2√5 にしたり、分母の 2 を消してルート側を放置した。',
    empathy: 'ここ、解の公式の「最後の1行」で毎年いちばん減点が出る所だよ！',
    gap: '分子が **足し引きの2項** になっているから、約分するときは **左の整数・右の係数・分母の3か所すべて** を同じ数で割るんだ。',
    focus: [
      [
        '分数のかたまりを2つに分けるイメージ',
        '$\\frac{6}{2} \\pm \\frac{2\\sqrt{5}}{2}$ と思えば、片方だけ忘れるミスが消えるよ。',
      ],
      [
        'ルートの中身は約分できない',
        '外に出ている係数どうしだけ約分し、$\\sqrt{5}$ の中には触らないよ。',
      ],
    ],
    analogy: [
      'お兄さんと弟の両方に割り算クーポン',
      '1つの屋根（分母）の下に住む2つの部屋。上の1部屋だけ割って片方を放置したら不公平だよね。',
    ],
    visual: {
      title: '正しい約分 vs よくあるNG約分',
      body: '「分母と分子の2項、あわせて3か所すべてが同じ数で割れるか」を確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '解の公式の約分チェック',
        columns: ['分け方のイメージ', '結果'],
        rows: [
          { label: '片側だけ約分', values: ['6 と 2 だけ割る', '×（計算間違い）'] },
          { label: '両項とも約分', values: ['6/2 と 2√5/2 に分ける', '○（正しい）'] },
        ],
      },
    },
    textbook: [
      '多項式分子の約分',
      '$\\frac{A \\pm B}{C} = \\frac{A}{C} \\pm \\frac{B}{C}$ であり、分子の全項と分母に共通因数があるときのみ約分できる。',
      '\\frac{A \\pm B}{C} = \\frac{A}{C} \\pm \\frac{B}{C}',
    ],
    hint: [
      'この分数を $\\frac{6}{2} \\pm \\frac{2\\sqrt{5}}{2}$ の2つに分けてみよう。',
      'それぞれを約分して合わせると、どんなスッキリした形になるかな？',
    ],
    miniHint: '例：「分子の2つ両方に分母が掛かっているから…」で書いてみよう',
    steps: ['$\\frac{6}{2} \\pm \\frac{2\\sqrt{5}}{2}$', '$3 \\pm \\sqrt{5}$'],
    finalAnswerTex: '3 \\pm \\sqrt{5}',
  }),

  // 6. j3_quadratic_func
  build({
    id: 'sample_j3_quadratic_func_kb',
    unitId: 'j3_quadratic_func',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '放物線の変域で「0をまたぐ」ときの最小値',
    badge: '中3・ステップ図解',
    problemText:
      '関数 $y = 2x^2$ で、$x$ の変域が $-2 \\leqq x \\leqq 3$ のときの $y$ の変域を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'x の最小 −2 を入れた値 8 をそのまま y の最小値にしてしまった。',
    empathy: '放物線は **「0でUターン」** するから、端だけ見たら絶対ひっかかるよ！',
    gap: '$x$ の変域が **$0$ をまたぐとき**、上に開く放物線（$a > 0$）の最小値は端ではなく **必ず頂点 $(0, 0)$ の $y = 0$** なんだ。',
    focus: [
      [
        '最初に「0をまたぐか」をチェック',
        '左がマイナス・右がプラスなら、真ん中に谷底（0）がある合図だよ。',
      ],
      [
        '最大値は 0 から遠い方の端',
        '$-2$ より $3$ の方が $0$ から遠いから、$y$ が一番高くなるよ。',
      ],
    ],
    analogy: [
      'スケボーのハーフパイプ',
      '左の壁（高さ8）から右の壁（高さ18）まで滑ったとき、一番低い場所は端じゃなく真ん中の床（高さ0）だよね。',
    ],
    visual: {
      title: 'y = ax² の変域を求める3手順',
      body: '「0をまたぐか → 遠い端で最大」でミスゼロ！',
      diagram: {
        kind: 'step_flow',
        caption: '放物線の変域攻略',
        steps: [
          { title: '1. 0 を含むか確認', detail: '−2〜3 なので 0 をまたいでいる' },
          { title: '2. 最小値は頂点 y=0', detail: 'a>0 なら谷底は必ず 0 になる' },
          { title: '3. 遠い方の端で最大値', detail: '|−2|=2 より |3|=3 が遠いので x=3 を代入' },
        ],
      },
    },
    textbook: [
      '関数 y = ax² の変域',
      '$a > 0$ かつ変域が $x = 0$ を含む場合、最小値は $0$、最大値は $x$ の絶対値が大きい方の端点でとる。',
      'y_{\\min} = 0 \\quad (a > 0,\\; p \\leqq 0 \\leqq q)',
    ],
    hint: [
      'まず $-2 \\leqq x \\leqq 3$ の中に $0$ が入っているか確認しよう。',
      '最小値は $0$ に決まるから、最大値が出る遠い方の端（$x = 3$）を入れると $y$ はいくつかな？',
    ],
    miniHint: '例：「変域に0が入るとグラフが谷底を通るから…」で書いてみよう',
    steps: [
      '$0$ をまたぎ $a = 2 > 0$ なので最小値は $0$',
      '$x = 3$ のとき最大値 $2 \\times 3^2 = 18$',
      '$0 \\leqq y \\leqq 18$',
    ],
    finalAnswerTex: '0 \\leqq y \\leqq 18',
  }),
  build({
    id: 'sample_j3_quadratic_func_ta',
    unitId: 'j3_quadratic_func',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'y = ax² の変化の割合を一瞬で出す式 a(p + q)',
    badge: '中3・比較表図解',
    problemText:
      '関数 $y = -x^2$ で、$x$ が $-1$ から $3$ まで増加するときの変化の割合を求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'x の負の値を2乗するとき符号を間違えたり、計算が長くなった。',
    empathy: 'いつもの定義でも出せるし、実は **「a(p + q)」** で一瞬検算もできるんだよ！',
    gap: '放物線の変化の割合は **$\\frac{y_2 - y_1}{x_2 - x_1}$** を因数分解すると $x_2 - x_1$ が約分されて **$a(p + q)$** に化けるんだ。',
    focus: [
      [
        '定義で必ず確かめる癖も大切',
        '$x = -1$ と $x = 3$ を代入した差を $3 - (-1)$ で割ると間違いがないよ。',
      ],
      ['検算用の最強ショートカット', '$a(p + q)$ なら 1 秒で同じ値になるか照合できるよ。'],
    ],
    analogy: [
      '2つの点を結ぶ橋の傾き',
      'スタートとゴールの横幅の差が分母でうまく約分されるから、残る情報は「スタート＋ゴール」の合計と $a$ だけなんだ。',
    ],
    visual: {
      title: '通常の定義 vs ショートカット公式',
      body: '「通常計算＋公式検算」で本番のケアレスミスを消そう。',
      diagram: {
        kind: 'compare_table',
        caption: '変化の割合の2つのルート',
        columns: ['計算方法', '特徴'],
        rows: [
          { label: '定義どおり', values: ['(yの増加量) ÷ (xの増加量)', 'どんな関数にも使える'] },
          { label: '裏ワザ公式', values: ['a × (p + q)', 'y=ax² 専用・1秒検算'] },
        ],
      },
    },
    textbook: [
      'y = ax² の変化の割合',
      '$x$ が $p$ から $q$ まで変化するとき、$\\frac{aq^2 - ap^2}{q - p} = a(p + q)$ が成り立つ。',
      '\\text{変化の割合} = a(p + q)',
    ],
    hint: [
      'まず $x = -1$ のときと $x = 3$ のときの $y$ の値を符号に気をつけて出してみよう。',
      '公式 $a(p + q)$ でも同じ値になりそうか、比べてみようかな？',
    ],
    miniHint: '例：「因数分解で x の増加量が約分されるから…」で書いてみよう',
    steps: [
      '$x=-1$ で $y=-1$、$x=3$ で $y=-9$',
      '変化の割合：$\\frac{-9 - (-1)}{3 - (-1)} = \\frac{-8}{4} = -2$',
    ],
    finalAnswerTex: '-2',
  }),

  // 7. j3_similarity
  build({
    id: 'sample_j3_similarity_kb',
    unitId: 'j3_similarity',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '相似比から対応する辺の長さを比例式で出す',
    badge: '中3・ステップ図解',
    problemText:
      '$\\triangle ABC \\sim \\triangle DEF$ で相似比が $2 : 3$ です。$AB = 6$ cm のとき、対応する辺 $DE$ の長さを求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '比の順番を逆にして 6 より短い答えになってしまった。',
    empathy: '「小さい方・大きい方」の順番を先に揃えれば比は絶対に間違えないよ！',
    gap: '相似比の順番を **$AB : DE = 2 : 3$** と対応順に並べて、**内側どうし＝外側どうし** の掛け算で解くんだ。',
    focus: [
      [
        '対応順を必ず同じにする',
        '左が $\\triangle ABC$、右が $\\triangle DEF$ の並びを崩さないよ。',
      ],
      ['内項の積＝外項の積', '分数にするよりミスが少なく、最後に割るだけで答えが出るよ。'],
    ],
    analogy: [
      '写真の拡大コピー',
      '縦2cmを3cmに拡大する倍率（1.5倍）。横の6cmも同じ倍率で大きくなるから、元より短くなることはあり得ないよね。',
    ],
    visual: {
      title: '相似比から辺を出す3ステップ',
      body: '「対応を並べる → 内内＝外外 → 大きさ確認」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '比例式で辺の長さを求める手順',
        steps: [
          { title: '1. 順をそろえて立式', detail: '2 : 3 = 6 : x のように対応順に置く' },
          { title: '2. 内側＝外側で計算', detail: '2x = 3 × 6 にして一次方程式を解く' },
          { title: '3. 大きさを常識チェック', detail: '比が大きい側が長いか確認する' },
        ],
      },
    },
    textbook: [
      '相似な図形の辺の比',
      '相似な2つの図形において対応する辺の長さの比はすべて等しく、相似比 $m : n$ に一致する。',
      'm : n = a : b \\iff mb = na',
    ],
    hint: [
      '$DE = x$ cm として、$2 : 3 = 6 : x$ の比例式を立ててみよう。',
      '内側どうしと外側どうしを掛けて $x$ を出すと、何 cm になりそうかな？',
    ],
    miniHint: '例：「小さい方と大きい方の順番をそろえて…」で書いてみよう',
    steps: ['$2 : 3 = 6 : x$', '$2x = 18 \\implies x = 9$（cm）'],
    finalAnswerTex: '9\\text{ cm}',
  }),
  build({
    id: 'sample_j3_similarity_ta',
    unitId: 'j3_similarity',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '相似比が 2:3 なら体積比は「3乗」になる理由',
    badge: '中3・比較表図解',
    problemText:
      '相似な2つの立体 A, B の相似比が $2 : 3$ です。A の体積が $16$ cm³ のとき、B の体積を求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '体積も面積と同じ2乗（4:9）や1乗（2:3）で計算してしまった。',
    empathy: '「長さ＝1回・面積＝2回・体積＝3回」の次元を数えると一発だよ！',
    gap: '体積は **縦 × 横 × 高さ の3方向すべて** が $\\frac{3}{2}$ 倍になるから、体積比は **$2^3 : 3^3$（3乗の比）** になるんだ。',
    focus: [
      ['次元が比の指数になる', '長さは $m:n$、面積は $m^2:n^2$、体積は $m^3:n^3$ だよ。'],
      [
        '3乗してから比例式に入れる',
        'まず $2^3$ と $3^3$ の比を出して、そこに $16$ を当てはめるよ。',
      ],
    ],
    analogy: [
      '2倍サイズのサイコロの中身',
      '縦も横も高さも2倍に拡大すると、元のサイコロが $2 \\times 2 \\times 2 = 8$ 個ぎっしり詰まるよね。',
    ],
    visual: {
      title: '相似比・面積比・体積比の比較',
      body: '「何回掛けた量か（次元）」で整理しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '相似比 m : n に対する各比',
        columns: ['比の公式', '次元'],
        rows: [
          { label: '長さ・周', values: ['m : n', '1次元（1回）'] },
          { label: '表面積・面積', values: ['m² : n²', '2次元（2回）'] },
          { label: '体積', values: ['m³ : n³', '3次元（3回）'] },
        ],
      },
    },
    textbook: [
      '相似な立体の体積比',
      '相似比が $m : n$ の立体どうしの表面積比は $m^2 : n^2$、体積比は $m^3 : n^3$ となる。',
      'V_A : V_B = m^3 : n^3',
    ],
    hint: [
      '相似比 $2 : 3$ の各数を $3$ 乗して、体積比をまず出してみよう。',
      '$8 : 27 = 16 : x$ の比例式を解くと、Bの体積は何 cm³ になりそうかな？',
    ],
    miniHint: '例：「縦・横・高さの3方向すべてが拡大されるから…」で書いてみよう',
    steps: [
      '体積比：$2^3 : 3^3 = 8 : 27$',
      '$8 : 27 = 16 : x \\implies x = 27 \\times 2 = 54$（cm³）',
    ],
    finalAnswerTex: '54\\text{ cm}^3',
  }),

  // 8. j3_circle_angles
  build({
    id: 'sample_j3_circle_angles_kb',
    unitId: 'j3_circle_angles',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '直径に対する円周角はいつでも 90°',
    badge: '中3・ステップ図解',
    problemText:
      '線分 $AB$ が円の直径で、点 $P$ が円周上（$A, B$ 以外）にあります。$\\angle PAB = 32^\\circ$ のとき、$\\angle PBA$ を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '∠APB の大きさが書いてないから解けないと思った。',
    empathy: '「直径」と書いてあったら、図に隠れた **直角マーク（90°）** をすぐ描き込もう！',
    gap: '直径に対する中心角は一直線の $180^\\circ$ だから、**円周角 $\\angle APB$ はその半分の $90^\\circ$** に決まっているんだ。',
    focus: [
      ['直径＝90° の合図', '問題文に「直径」を見つけたら、即座に円周角へ直角マークを書こう。'],
      [
        '残りの角は 90° − もう片方',
        '三角形の内角の和が $180^\\circ$ なので、$180 - 90 - 32$ と同じだよ。',
      ],
    ],
    analogy: [
      '半円の分度器の中にできる角',
      '直径を底辺にして円周上のどこへ頂点を動かしても、きれいな直角三角形だけが生まれる不思議な性質だよ。',
    ],
    visual: {
      title: '直径のある円周角を解く2ステップ',
      body: '「直径を見たら90°」を条件反射にしよう。',
      diagram: {
        kind: 'step_flow',
        caption: '直径に対する円周角の使い方',
        steps: [
          { title: '1. ∠APB = 90° を確定', detail: '直径（中心角180°）の半分が円周角' },
          { title: '2. 残りの角を引き算', detail: '90° − 既知の角 で一発計算' },
        ],
      },
    },
    textbook: [
      '半円の弧に対する円周角',
      '直径を弦とする円周角は中心角 $180^\\circ$ の半分となり、常に $90^\\circ$（直角）である。',
      '\\angle APB = 90^{\\circ}',
    ],
    hint: [
      '直径 $AB$ に対する円周角 $\\angle APB$ が何度になるか確認しよう。',
      '直角三角形の残り2つの角の和は $90^\\circ$ だから、$\\angle PBA$ は何度になりそうかな？',
    ],
    miniHint: '例：「直径に対する中心角は180°だから円周角は…」で書いてみよう',
    steps: [
      '直径に対する円周角なので $\\angle APB = 90^\\circ$',
      '$\\angle PBA = 90^\\circ - 32^\\circ = 58^\\circ$',
    ],
    finalAnswerTex: '58^{\\circ}',
  }),
  build({
    id: 'sample_j3_circle_angles_ta',
    unitId: 'j3_circle_angles',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '円に内接する四角形で「向かい合う角の和が 180°」な理由',
    badge: '中3・比較表図解',
    problemText:
      '円に内接する四角形 $ABCD$ で $\\angle A = 70^\\circ$ のとき、向かい合う角 $\\angle C$ の大きさとその理由を答えなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '普通の四角形の対角と同じく等しい（70°）と思ってしまった。',
    empathy: '平行四辺形は「対角が等しい」、円に内接は「足すと180°」！ここ超混ざりやすいよね。',
    gap: '$\\angle A$ と $\\angle C$ に対する **2つの中心角を足すと円一周 $360^\\circ$** になるから、その半分の円周角どうしの和は **$180^\\circ$** なんだ。',
    focus: [
      [
        '2つの弧でちょうど円1周',
        '弧 $BCD$ と弧 $DAB$ をつなげるとぐるっと $360^\\circ$ になるよ。',
      ],
      [
        '円周角は中心角の半分',
        '$360^\\circ$ の半分だから、向かい合う角の和はいつでも $180^\\circ$ だよ。',
      ],
    ],
    analogy: [
      '丸いピザを2つの弧で分け合う',
      'ピザ全体（360°）を2人のグループで分けたら、それぞれを見る円周角の合計はそのちょうど半分の180°になるよね。',
    ],
    visual: {
      title: '平行四辺形 vs 円に内接する四角形',
      body: '向かい合う角の関係を並べて混同を防ごう。',
      diagram: {
        kind: 'compare_table',
        caption: '四角形の向かい合う角の性質',
        columns: ['向かい合う角', '根拠'],
        rows: [
          { label: '平行四辺形', values: ['互いに等しい', '錯角と同位角の組'] },
          { label: '円に内接する四角形', values: ['足すと 180°', '中心角の和 360° の半分'] },
        ],
      },
    },
    textbook: [
      '円に内接する四角形の対角',
      '円に内接する四角形の向かい合う内角の和は、常に $180^\\circ$ である。',
      '\\angle A + \\angle C = 180^{\\circ}',
    ],
    hint: [
      '2つの対角が受け持つ中心角の和は円一周の何度になるかな？',
      'その半分の $180^\\circ$ から $\\angle A = 70^\\circ$ を引くと $\\angle C$ は何度かな？',
    ],
    miniHint: '例：「2つの中心角を足すと円1周の360°だから…」で書いてみよう',
    steps: [
      '中心角の和は $360^\\circ$ なので対角の和は $180^\\circ$',
      '$\\angle C = 180^\\circ - 70^\\circ = 110^\\circ$',
    ],
    finalAnswerTex: '110^{\\circ}',
  }),

  // 9. j3_pythagorean
  build({
    id: 'sample_j3_pythagorean_kb',
    unitId: 'j3_pythagorean',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '斜辺じゃない短い辺を三平方で求める',
    badge: '中3・ステップ図解',
    problemText: '斜辺の長さが $5$ cm、もう1辺が $3$ cm の直角三角形の残りの辺の長さを求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '5² + 3² と足してしまって、斜辺より長い辺が出てしまった。',
    empathy: '「一番長い斜辺がどこにあるか」を最初に見るだけで足し引きミスゼロだよ！',
    gap: '求めたいのが斜辺じゃないときは **$a^2 + 3^2 = 5^2$** の形になるから、**斜辺の2乗から引く** んだ。',
    focus: [
      ['直角の向かい側が斜辺 c', '斜辺 $c$ は絶対に一番長い辺。だから右辺の1人席に置くよ。'],
      ['最後に平方根をとる（＋だけ）', '長さは正の数なので、マイナスの解は選ばないよ。'],
    ],
    analogy: [
      '広い正方形から小さい正方形を引く',
      '斜辺の正方形がいちばん大きい親玉。残りの辺の面積を出すには、親玉からもう片方を引き算するよ。',
    ],
    visual: {
      title: '斜辺以外を求める3ステップ',
      body: '「まず斜辺に丸 → 式に当てはめる → 正の√」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '短い辺を出す手順',
        steps: [
          { title: '1. 斜辺を右辺に置く', detail: 'x² + 3² = 5² と配置を確認' },
          { title: '2. 引き算で x² を出す', detail: '斜辺² − もう1辺²' },
          { title: '3. 正の平方根を取る', detail: '長さ > 0 なのでプラス側を選ぶ' },
        ],
      },
    },
    textbook: [
      '三平方の定理の変形',
      '直角三角形の斜辺を $c$、他辺を $a, b$ とすると $a^2 = c^2 - b^2$ が成り立つ。',
      'a = \\sqrt{c^2 - b^2} \\quad (c > b > 0)',
    ],
    hint: [
      '斜辺が $5$ cm なので、$x^2 + 3^2 = 5^2$ を移項して $x^2 =$ の形にしよう。',
      '出てきた数の正の平方根を取ると、何 cm になりそうかな？',
    ],
    miniHint: '例：「斜辺じゃない辺を出すときは斜辺²から…」で書いてみよう',
    steps: ['$x^2 = 5^2 - 3^2 = 25 - 9 = 16$', '$x > 0$ より $x = 4$（cm）'],
    finalAnswerTex: '4\\text{ cm}',
  }),
  build({
    id: 'sample_j3_pythagorean_ta',
    unitId: 'j3_pythagorean',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '特別な直角三角形（1:1:√2 / 1:2:√3）で爆速計算',
    badge: '中3・比較表図解',
    problemText: '1辺が $6$ cm の正三角形の高さを、比を使って求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '正三角形の中に直角三角形の比が見つけられなかった。',
    empathy: '正三角形を真っ二つに割ると、有名な「$30^\\circ, 60^\\circ, 90^\\circ$」が現れるよ！',
    gap: '正三角形に垂線を下ろすと **辺の比 $1 : 2 : \\sqrt{3}$** の直角三角形ができ、高さは半分の底辺の **$\\sqrt{3}$ 倍** になるんだ。',
    focus: [
      [
        '斜辺が 2、半分の底辺が 1',
        '高さの比は $\\sqrt{3}$ だよ（斜辺が $\\sqrt{3}$ じゃないので注意！）。',
      ],
      ['半分の底辺を出してから ×√3', '1辺 $6$ cm なら底辺の半分は $3$ cm になるよ。'],
    ],
    analogy: [
      '三角定規を2枚背中合わせに貼る',
      '文房具セットに入っている細長い三角定規を2枚並べると、ぴったりの正三角形になるよね。',
    ],
    visual: {
      title: '2つの特別な直角三角形の比',
      body: '「斜辺が一番大きい数」を確かめると取り違えないよ。',
      diagram: {
        kind: 'compare_table',
        caption: '三角定規の辺の比',
        columns: ['角度', '辺の比（斜辺は最大）'],
        rows: [
          { label: '直角二等辺', values: ['45°, 45°, 90°', '1 : 1 : √2（斜辺√2）'] },
          { label: '正三角形の半分', values: ['30°, 60°, 90°', '1 : √3 : 2（斜辺2）'] },
        ],
      },
    },
    textbook: [
      '特別な直角三角形の辺の比',
      '$30^\\circ, 60^\\circ, 90^\\circ$ の直角三角形の3辺の比は $1 : \\sqrt{3} : 2$ である。',
      'h = \\frac{\\sqrt{3}}{2}a',
    ],
    hint: [
      '正三角形を縦に真っ二つに割ると、底辺の半分は何 cm になるかな？',
      '比 $1 : \\sqrt{3} : 2$ に当てはめると、高さは半分の底辺の何倍になりそうかな？',
    ],
    miniHint: '例：「真っ二つに割ると 1:2:√3 の三角形が…」で書いてみよう',
    steps: ['底辺の半分：$6 \\div 2 = 3$ cm', '高さ：$3 \\times \\sqrt{3} = 3\\sqrt{3}$ cm'],
    finalAnswerTex: '3\\sqrt{3}\\text{ cm}',
  }),

  // 10. j3_pythagorean_space
  build({
    id: 'sample_j3_pythagorean_space_kb',
    unitId: 'j3_pythagorean_space',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '円すいの高さを母線と底面の半径から求める',
    badge: '中3・ステップ図解',
    problemText: '母線が $13$ cm、底面の半径が $5$ cm の円すいの高さを求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '母線・半径・高さのどれが斜辺か迷ってしまった。',
    empathy: '円すいを真横からスパッと切った断面を見れば、ただの直角三角形だよ！',
    gap: '中心軸（高さ）は底面に垂直だから、**いちばん長い「母線」が直角三角形の斜辺** になるんだ。',
    focus: [
      ['高さ ⊥ 底面の半径', '円すいの断面には「高さ・半径・母線」の直角三角形が隠れているよ。'],
      ['母線² − 半径² ＝ 高さ²', '母線が斜辺なので、引き算して最後に正の平方根を取ろう。'],
    ],
    analogy: [
      'テントのポールと斜めのロープ',
      '地面の半径と真ん中のポール（高さ）は直角。外側に張った斜めのロープ（母線）が一番長い斜辺だよ。',
    ],
    visual: {
      title: '円すいの高さを出す3ステップ',
      body: '「断面を描く → 斜辺を母線に → 引き算して√」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '円すいの高さ計算',
        steps: [
          { title: '1. 断面で直角三角形', detail: '母線が斜辺、半径と高さが直角を挟む' },
          { title: '2. h² + r² = R²', detail: 'h² = 母線² − 半径² を計算' },
          { title: '3. 正の平方根を取る', detail: '高さ > 0 で整数か a√b に整理' },
        ],
      },
    },
    textbook: [
      '円すいの高さと母線',
      '母線 $R$、底面半径 $r$、高さ $h$ の円すいでは $h^2 + r^2 = R^2$ が成り立つ。',
      'h = \\sqrt{R^2 - r^2} \\quad (R > r > 0)',
    ],
    hint: [
      '母線 $13$ と底面半径 $5$ の2乗をそれぞれ計算して引き算してみよう。',
      '出てきた $144$ の正の平方根を取ると、高さは何 cm になりそうかな？',
    ],
    miniHint: '例：「真横の断面を見ると母線が斜辺の…」で書いてみよう',
    steps: ['$h^2 = 13^2 - 5^2 = 169 - 25 = 144$', '$h > 0$ より $h = 12$（cm）'],
    finalAnswerTex: '12\\text{ cm}',
  }),
  build({
    id: 'sample_j3_pythagorean_space_ta',
    unitId: 'j3_pythagorean_space',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '立体の表面を通る最短距離は「展開図でまっすぐ」',
    badge: '中3・比較表図解',
    problemText:
      '縦 $3$ cm、横 $4$ cm、高さ $5$ cm の直方体の側面上を、手前の左下から奥の右上まで最短で結ぶひもの長さを考えるとき、最初に何をするべきですか？',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '空間の対角線と混ぜてしまい、中を突き抜ける距離を出してしまった。',
    empathy: '「中を突き抜ける」のと「表面を這う」のはまったく別の問題だよ！',
    gap: '表面を歩く最短距離は、**通る2つの面を切り開いた展開図にして、直線で結んでから三平方** を使うんだ。',
    focus: [
      [
        '立体の中か・表面かを読み分ける',
        '「ひもをピンと張る」「表面を通る」なら展開図の出番だよ。',
      ],
      ['2つの長方形を並べた大長方形で計算', '横幅を足し合わせた辺と高さで直角三角形を作るんだ。'],
    ],
    analogy: [
      'アリが箱の表面を歩く最短ルート',
      'アリは箱の中をワープできない。段ボール箱を平らに開いて定規で真っすぐ線を引き、その線を歩くのが一番短いよね。',
    ],
    visual: {
      title: '空間対角線 vs 表面最短距離',
      body: '「中を通る」か「表面を歩く」かで使う道具を切り替えよう。',
      diagram: {
        kind: 'compare_table',
        caption: '立体距離の2タイプ',
        columns: ['通るルート', '解き方'],
        rows: [
          { label: '空間の対角線', values: ['立体の内部を突き抜ける', '√(縦²+横²+高²)'] },
          { label: '表面の最短距離', values: ['側面をなぞって進む', '展開図で直線→三平方'] },
        ],
      },
    },
    textbook: [
      '立体表面の最短距離',
      '通過する面を展開図上で平面に広げ、2点を結ぶ線分が最短経路となる。その長さは三平方の定理で求める。',
      'L = \\sqrt{(a + b)^2 + h^2}',
    ],
    hint: [
      'ひもは直方体の「中」と「表面」のどちらを通ると書いてあるかな？',
      '展開図にして真っすぐ線を引いた長方形の「横」は何 cm と何 cm の合計になりそうかな？',
    ],
    miniHint: '例：「表面は展開図で平らにして直線で結ぶと…」で書いてみよう',
    steps: [
      '通る2つの側面を展開図に広げ、2点を直線で結ぶ',
      '三平方で長さを求める（横 $3+4=7$ cm、高さ $5$ cm より $\\sqrt{7^2 + 5^2} = \\sqrt{74}$ cm）',
    ],
    finalAnswerTex: '\\text{展開図を開いて直線で結ぶ（}\\sqrt{74}\\text{ cm）}',
  }),

  // 11. j3_sampling
  build({
    id: 'sample_j3_sampling_kb',
    unitId: 'j3_sampling',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '標本の比率から袋全体の数を比例式で推定する',
    badge: '中3・ステップ図解',
    problemText:
      '白い玉がたくさん入った袋から $40$ 個取り出したら、うち $10$ 個に印がついていました。最初に印をつけて戻した玉が $100$ 個なら、袋全体の玉はおよそ何個と推定できますか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '全体と標本の比の上下を逆にして、100個より少なくなってしまった。',
    empathy: '「印つき ÷ 全体」の割合がどこでもだいたい同じ、と並べれば絶対に迷わないよ！',
    gap: '**「袋全体の印つき率 ＝ 標本の印つき率」** の比例式を作れば、大きな袋全体の数がスッキリ出てくるんだ。',
    focus: [
      ['対応する項を同じ順番に並べる', '「全体：印つき」を左右で揃えよう。'],
      ['最後に「およそ」を忘れない', '標本調査で求まる値は確率にもとづく推定値だよ。'],
    ],
    analogy: [
      'お味噌汁をひと口だけ味見する',
      'お鍋をよくかき混ぜれば、おたま1杯分の濃さと鍋全体の濃さはだいたい同じになるのを利用しているよ。',
    ],
    visual: {
      title: '標本調査で全体を推定する3手順',
      body: '「比例式をそろえる → 解く → 妥当性チェック」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '標本調査で全体の数を推定するステップ',
        steps: [
          { title: '1. 全体：印 の順で立式', detail: '（全体）:（元の印）=（標本）:（標本の印）' },
          { title: '2. 割合から x を求める', detail: '標本は印の 4 倍（40÷10）。全体も印の 4 倍' },
          { title: '3. 元の100個より大きいか確認', detail: '印の数より少なくなったら逆！' },
        ],
      },
    },
    textbook: [
      '標本調査による母集団の推定',
      '無作為抽出された標本における割合は母集団の割合とほぼ等しいとみなして比例式を立てる。',
      'N : M = n : m',
    ],
    hint: [
      '標本 $40$ 個のうち $10$ 個が印つきなので、全体は印つきの何倍になっていそうかな？',
      '元の印つき $100$ 個にその倍率を掛けると、袋全体はおよそ何個かな？',
    ],
    miniHint: '例：「よく混ぜた標本の割合は全体とほぼ同じだから…」で書いてみよう',
    steps: ['$x : 100 = 40 : 10$', '$10x = 4000 \\implies x = 400$（個）'],
    finalAnswerTex: '\\text{およそ }400\\text{個}',
  }),
  build({
    id: 'sample_j3_sampling_ta',
    unitId: 'j3_sampling',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '全数調査と標本調査を使い分ける判断基準',
    badge: '中3・比較表図解',
    problemText:
      '次のうち「標本調査」が向いているものをすべて選び、理由を説明しなさい。\n(A) 電池の寿命検査　(B) 学校の健康診断',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '両方とも正確なほうがよいから全数調査だと思ってしまった。',
    empathy: '「全部調べると商品が消えちゃう！」という視点があれば一発で見抜けるよ！',
    gap: '調べたあとに **壊れる・使い切ってしまう検査** や **数が膨大すぎる調査** は標本調査が必須。全員を守る健康診断は全数調査なんだ。',
    focus: [
      ['調べると壊れる？→ 標本調査', '全部試すと商品として売れなくなってしまう検査があるよ。'],
      ['1人残らず必要？→ 全数調査', '1人残らず把握しないと困る調査は全員を調べるよ。'],
    ],
    analogy: [
      'リンゴの糖度チェック',
      '全部かじって甘さを確かめたらお店で売れない。いくつかランダムに選んで試食する（標本調査）しかないよね。',
    ],
    visual: {
      title: '全数調査 vs 標本調査 の使い分け',
      body: '「全部調べたらどうなるか」を想像してみよう。',
      diagram: {
        kind: 'compare_table',
        caption: '調査方法の選び方',
        columns: ['向いている条件', '代表例'],
        rows: [
          { label: '全数調査', values: ['漏れNG・少人数', '国勢調査・選挙の投票集計'] },
          { label: '標本調査', values: ['破壊検査・母数膨大', 'お味噌汁の味見・テレビ視聴率'] },
        ],
      },
    },
    textbook: [
      '全数調査と標本調査',
      '対象が有限で全員の正確な把握が必要な場合は全数調査、破壊検査や大規模集団の傾向把握では標本調査を用いる。',
      null,
    ],
    hint: [
      'もし電池の寿命を「全数調査」したら、お店に並べる電池はどうなってしまうかな？',
      '一方で健康診断を一部だけしかやらなかったら、困ることが起きないかな？',
    ],
    miniHint: '例：「調べたら使えなくなるものは一部だけ選ぶ…」で書いてみよう',
    steps: [
      '(A) 電池を全部使い切ると販売できないため標本調査',
      '(B) 全員の健康を守る必要があるため全数調査',
    ],
    finalAnswerTex: '\\text{(A)のみ（破壊検査のため）}',
  }),
];
