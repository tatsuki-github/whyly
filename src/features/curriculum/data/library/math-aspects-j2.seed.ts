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
 * Math Grade 8 (J2) expansion: 11 units × 2 aspects (knowledge basic + thinking applied) = 22 problems.
 */
export const MATH_ASPECTS_J2_SEED: readonly SampleProblemSeed[] = [
  // 1. j2_polynomial_ops
  build({
    id: 'sample_j2_polynomial_ops_kb',
    unitId: 'j2_polynomial_ops',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '単項式の乗法・除法をまとめて約分',
    badge: '中2・ステップ図解',
    problemText: '次の計算をしなさい。\n$6a^2 b \\div 3a \\times 2b$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '後ろのかけ算を先にやって分母に入れてしまった。',
    empathy: '× と ÷ が並ぶときは、1つの大きな分数にまとめると絶対ミスしないよ！',
    gap: '**「÷ の直後の式だけ分母」、それ以外は分子** に乗せてから、数と文字を別々に約分するんだ。',
    focus: [
      ['÷ の直後だけ分母に落とす', '後ろの $\\times 2b$ は分子に置くのがポイントだよ。'],
      ['係数の約分 → 文字の約分', '数字と $a, b$ の個数を別々に整理すると簡単だよ。'],
    ],
    analogy: [
      '上に乗るチームと下に降りるチーム',
      '「÷」の看板が付いた1人だけエレベーターで1階（分母）へ降り、それ以外は2階（分子）に残るイメージだよ。',
    ],
    visual: {
      title: '1つの分数にまとめる3手順',
      body: '左から順に見落とさず配置しよう。',
      diagram: {
        kind: 'step_flow',
        caption: '単項式乗除の安全手順',
        steps: [
          { title: '1. ÷ の後ろを分母へ', detail: '3a だけ下、6a²b と 2b は上' },
          { title: '2. 係数を整理', detail: '(6 × 2) ÷ 3 のように先に約分' },
          { title: '3. 文字の個数を数える', detail: '同じ文字は分母ぶん消して残りを積に' },
        ],
      },
    },
    textbook: [
      '単項式の乗除の混合計算',
      '除法を逆数の乗法に直し、分数にまとめて係数・文字ごとに約分する。',
      'A \\div B \\times C = \\frac{AC}{B}',
    ],
    hint: [
      '分子に $6a^2b \\times 2b$、分母に $3a$ を置いた1つの分数を書こう。',
      '係数と文字 $a$ を約分すると、$a$ と $b$ はそれぞれ何個ずつ残るかな？',
    ],
    miniHint: '例：「÷のすぐ後ろだけ分母に置けば…」で説明してみよう',
    steps: ['$\\frac{6a^2 b \\times 2b}{3a}$', '約分して $2a \\times 2b^2 = 4ab^2$'],
    finalAnswerTex: '4ab^2',
  }),
  build({
    id: 'sample_j2_polynomial_ops_ta',
    unitId: 'j2_polynomial_ops',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '「偶数と偶数の和が偶数」を文字で説明する理由',
    badge: '中2・ステップ図解',
    problemText:
      '「偶数と偶数の和は必ず偶数になる」ことを、文字 $m, n$（整数）を使って説明するときの注意点を示して答えなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '両方とも 2n + 2n と同じ文字で置いてしまった。',
    empathy: '同じ文字で書いちゃうの、テストで減点されやすい超定番トラップだよ！',
    gap: '別々の偶数を足すときは **$2m$ と $2n$ のように違う文字を使う** ことと、最後に **$2 \\times (\\text{整数})$ の形にまとめる** ことがカギなんだ。',
    focus: [
      [
        '別の数だから別の文字にする',
        '両方 $2n$ にすると「同じ偶数を2倍した」特別な場合しか説明できていないよ。',
      ],
      ['最後に 2(　) でくくる', 'かっこ内が整数だと一言添えると「必ず偶数」が論理的に確定するよ。'],
    ],
    analogy: [
      '好きな数を2人に選んでもらう',
      'AさんとBさんが別々の偶数を選べるようにするには、別の箱 $m$ と $n$ を渡してあげる必要があるよね。',
    ],
    visual: {
      title: '文字を使った整数の説明3ステップ',
      body: '「置く → 形を作る → 結論を書く」の型を使おう。',
      diagram: {
        kind: 'step_flow',
        caption: '偶数の性質を説明する型',
        steps: [
          { title: '1. 別の文字で置く', detail: 'm, n を整数として 2m, 2n とする' },
          { title: '2. 和を 2(　) に変形', detail: '分配法則の逆で 2(整数) の形にくくる' },
          { title: '3. 整数であることを確認', detail: 'かっこ内が整数なので偶数と確定' },
        ],
      },
    },
    textbook: [
      '文字式による整数の性質の説明',
      '任意の2つの偶数は異なる整数 $m, n$ を用いて $2m, 2n$ と表す。和が $2(\\text{整数})$ の形になれば偶数と示せる。',
      '2(\\text{整数})',
    ],
    hint: [
      'まず「$m, n$ を整数とすると、2つの偶数は…」と違う文字で置いてみよう。',
      '2つを足した式を $2$ でくくると、かっこ内は整数と言えそうかな？',
    ],
    miniHint: '例：「同じ文字だと同じ数だけになるから…」で書いてみよう',
    steps: [
      '$m, n$ を整数として $2m, 2n$ とおく',
      '$2m + 2n = 2(m + n)$、$m + n$ は整数なので偶数',
    ],
    finalAnswerTex: '2(m+n)\\text{（偶数）}',
  }),

  // 2. j2_literal_eq
  build({
    id: 'sample_j2_literal_eq_kb',
    unitId: 'j2_literal_eq',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '三角形の面積公式を指定文字で解き直す',
    badge: '中2・天秤図解',
    problemText: '次の等式を $h$ について解きなさい。\n$S = \\frac{1}{2}ah$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '分数の 1/2 を消す前に a で割って分数が入れ子になった。',
    empathy: '最初に「分数を払ってから文字で割る」順番を決めれば超スッキリだよ！',
    gap: '求めたい文字 $h$ を左へ置いてから、**まず両辺を $2$ 倍して分数を消し、最後に係数 $a$ で割る** んだ。',
    focus: [
      ['先に両辺を入れ替える', '左に $h$ を持ってくるだけなら符号は1つも変わらないよ。'],
      ['分数→係数の順に消す', '掛け算で分数を消してから $a$ で割ると、二重分数にならないよ。'],
    ],
    analogy: [
      'プレゼントの包装を外す順番',
      '一番外側のかけ算（$\\frac{1}{2}$）から外して裸の $ah$ にすれば、あとは $a$ で割るだけで中身（$h$）が見えるよ。',
    ],
    visual: {
      title: '天秤で両辺を同じ倍率にする',
      body: 'まず2倍して $\\frac{1}{2}$ をスッキリ消そう。',
      diagram: {
        kind: 'balance_scale',
        caption: '等式の両辺を 2 倍して分数を消す',
        leftSideTex: '\\frac{1}{2}ah',
        rightSideTex: 'S',
        operationNote: '両辺を 2 倍してから a で割る',
      },
    },
    textbook: [
      '等式の変形',
      '指定された文字のみを左辺に残すよう、等式の性質を繰り返し適用する。',
      'A = \\frac{1}{n}B \\iff nA = B \\quad (n \\neq 0)',
    ],
    hint: [
      'まず左右を入れ替えて両辺を $2$ 倍してみよう。',
      '出てきた $ah = 2S$ の両辺を $a$ で割ると、どんな形になるかな？',
    ],
    miniHint: '例：「まず両辺を2倍して分数を消してから…」で書いてみよう',
    steps: [
      '左右入れ替え：$\\frac{1}{2}ah = S$',
      '両辺を $2$ 倍：$ah = 2S$',
      '両辺を $a$ で割る：$h = \\frac{2S}{a}$',
    ],
    finalAnswerTex: 'h = \\frac{2S}{a}',
  }),
  build({
    id: 'sample_j2_literal_eq_ta',
    unitId: 'j2_literal_eq',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '分数の等式変形で「約分のしすぎ」を防ぐ',
    badge: '中2・比較表図解',
    problemText: '次の等式を $y$ について解きなさい。\n$2x + 3y = 6$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '6 だけ 3 で割ってしまい、2x の方も割るのを忘れた。',
    empathy: '分数に分けるか、まとめて書くかで約分ミスが起きやすい定番問題だよ！',
    gap: '両辺を $3$ で割るときは **右辺のすべての項を $3$ で割る** 必要があり、$-2x$ は割れずそのまま残るんだ。',
    focus: [
      ['まず y の項だけ左に残す', '$2x$ を移項して符号をマイナスに変えるのが最初の一手だよ。'],
      ['約分は「全項が割れるときだけ」', '$-2x$ と $6$ の片方だけ約分してはいけないよ。'],
    ],
    analogy: [
      'お菓子の詰め合わせを3人に分ける',
      '袋の中に「チョコ(6)」と「クッキー(-2x)」の両方がある。チョコだけ3で割ったら不公平だよね。',
    ],
    visual: {
      title: '正しい約分とよくあるミスを比較',
      body: '「まとめて分数」か「両方それぞれ割る」かどちらかにそろえよう。',
      diagram: {
        kind: 'compare_table',
        caption: '等式変形での約分ルール',
        columns: ['形', '注意点'],
        rows: [
          { label: 'まとめて分数', values: ['(−ax + c) / b', '分子の一部だけ約分NG'] },
          { label: '項ごとに分ける', values: ['−(a/b)x + c/b', '両方の項を b で割る'] },
        ],
      },
    },
    textbook: [
      '1次方程式型の等式変形',
      '$ax + by = c$ を $y$ について解く場合、$by = -ax + c$ と移項してから両辺全体を $b$ で割る。',
      'y = \\frac{-ax + c}{b} = -\\frac{a}{b}x + \\frac{c}{b} \\quad (b \\neq 0)',
    ],
    hint: [
      'まず $2x$ を右辺に移項して $3y =$ の形を作ろう。',
      '右辺の $-2x$ と $+6$ の両方を $3$ で割って並べると、一次関数と同じ形のどんな式になるかな？',
    ],
    miniHint: '例：「片方の項だけ約分せず、全部を…」で書いてみよう',
    steps: ['移項：$3y = -2x + 6$', '両辺を $3$ で割る：$y = -\\frac{2}{3}x + 2$'],
    finalAnswerTex: 'y = -\\frac{2}{3}x + 2',
  }),

  // 3. j2_simultaneous_eq
  build({
    id: 'sample_j2_simultaneous_eq_kb',
    unitId: 'j2_simultaneous_eq',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '代入法が加減法より速いパターン',
    badge: '中2・ステップ図解',
    problemText: '次の連立方程式を解きなさい。\n$y = 2x - 1$\n$x + y = 8$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'わざわざ y = 2x − 1 を変形して加減法で解こうとしてしまった。',
    empathy: '片方が「y ＝ 〜」の形になっていたら、代入法のボーナスタイムだよ！',
    gap: '$y$ の正体が最初から分かっているから、**もう1本の式の $y$ の席へそのまま入れ替える** だけで1文字消えるんだ。',
    focus: [
      ['「y = 〜」の形を見逃さない', 'そのまま下の $y$ をかっこごと置き換えると最速だよ。'],
      ['出た x を上の式へ戻す', '$y = 2x - 1$ に入れると暗算レベルで $y$ まで求まるよ。'],
    ],
    analogy: [
      '引換券を本物に入れ替える',
      '上の式は「$y$ は $2x - 1$ と交換できるよ」というチケット。下の式の $y$ とサッと取り替えるだけだよ。',
    ],
    visual: {
      title: '代入法で解く3ステップ',
      body: '「入れ替える → 解く → 戻す」の流れを覚えよう。',
      diagram: {
        kind: 'step_flow',
        caption: '代入法の基本手順',
        steps: [
          { title: '1. y を丸ごと代入', detail: 'x + (2x−1) = 8 にして y を消す' },
          { title: '2. x を求める', detail: '1次方程式として整理する' },
          { title: '3. 元の式へ代入', detail: 'y = 2x−1 に x を入れて仕上げ' },
        ],
      },
    },
    textbook: [
      '連立方程式の代入法',
      '一方の方程式が1つの文字について解かれている場合、他方へ代入して文字を1つ消去する。',
      'x + (2x - 1) = 8',
    ],
    hint: [
      '下の式の $y$ を $(2x - 1)$ に置き換えた式を書いてみよう。',
      '$3x - 1 = 8$ から $x$ を求めたら、$y$ はいくつになりそうかな？',
    ],
    miniHint: '例：「y = の形だからそのまま下の式の y に…」で書いてみよう',
    steps: ['$x + (2x - 1) = 8 \\implies 3x = 9 \\implies x = 3$', '$y = 2 \\times 3 - 1 = 5$'],
    finalAnswerTex: 'x = 3,\\; y = 5',
  }),
  build({
    id: 'sample_j2_simultaneous_eq_ta',
    unitId: 'j2_simultaneous_eq',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '係数をそろえる加減法で「符号の引き算ミス」を防ぐ',
    badge: '中2・比較表図解',
    problemText: '次の連立方程式を解きなさい。\n$2x + 3y = 12$\n$x - y = 1$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '式を引くときに −(−2y) を足し引きで取り違えてしまった。',
    empathy: '引き算より **「足し算で消える符号ペア」を作る** とミスが激減するよ！',
    gap: '下の式を $3$ 倍すると $+3y$ と $-3y$ になるから、**引き算じゃなく足し算で安全に $y$ が消せる** んだ。',
    focus: [
      [
        '異符号ペアを作って「足す」',
        '2倍して $x$ を引くより、3倍して $y$ を足す方が符号ミスゼロだよ。',
      ],
      ['全部の項に 3 を掛ける', '右辺の $1$ も忘れずに $3$ 倍しよう。'],
    ],
    analogy: [
      'エレベーターの＋3階と−3階',
      '同じ階どうしを引き算するより、反対どうしを足し合わせる方が頭の中でスッとゼロになるよね。',
    ],
    visual: {
      title: 'x を消す vs y を消す 比較',
      body: 'どちらも正解だけど、足し算になる方を選ぶと速くて安全！',
      diagram: {
        kind: 'compare_table',
        caption: '消す文字の選び方',
        columns: ['掛ける操作', '計算の向き'],
        rows: [
          { label: 'x を消す', values: ['下の式 × 2', '引き算（符号注意）'] },
          { label: 'y を消す', values: ['下の式 × 3', '足し算（ミス少）'] },
        ],
      },
    },
    textbook: [
      '加減法による消去戦略',
      '消去する文字の係数の絶対値をそろえ、同符号なら減法、異符号なら加法で1文字を消去する。',
      '(2x + 3y) + (3x - 3y) = 12 + 3',
    ],
    hint: [
      '下の式全体を $3$ 倍して、上の式と縦に並べて足し算してみよう。',
      '$5x = 15$ から $x$ が出たら、$x - y = 1$ に代入して $y$ を出すといくつかな？',
    ],
    miniHint: '例：「引き算はミスしやすいから、符号が逆の y を…」で書いてみよう',
    steps: [
      '下の式 ×3：$3x - 3y = 3$',
      '足すと $5x = 15 \\implies x = 3$',
      '$3 - y = 1 \\implies y = 2$',
    ],
    finalAnswerTex: 'x = 3,\\; y = 2',
  }),

  // 4. j2_simultaneous_word
  build({
    id: 'sample_j2_simultaneous_word_kb',
    unitId: 'j2_simultaneous_word',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '個数と代金の2本セットで連立方程式を作る',
    badge: '中2・ステップ図解',
    problemText:
      '1個 $100$ 円のみかんと $1$ 個 $150$ 円のりんごを合わせて $8$ 個買い、代金が $950$ 円でした。それぞれ何個買いましたか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '1つの式に個数と金額を混ぜようとして混乱した。',
    empathy: '「個数の式」と「金額の式」の2階建てに分けると一瞬で作れるよ！',
    gap: '求めたい2つを $x, y$ と置いたら、**単位ごとに1本ずつ（個数どうし・円どうし）** 式を立てるんだ。',
    focus: [
      ['1本目は「個数の合計」', 'みかん $x$ 個＋りんご $y$ 個＝全部で $8$ 個だよ。'],
      ['2本目は「金額の合計」', '全部「円」の単位だけでそろえて式を組み立てるよ。'],
    ],
    analogy: [
      'レジのレシートの2つの情報',
      '「買上点数」の欄と「合計金額」の欄。レシートの行をそのまま2本の式にするイメージだよ。',
    ],
    visual: {
      title: '連立方程式の文章題3ステップ',
      body: '「文字2つ → 単位ごとの2式 → 検算」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '連立文章題の立て方',
        steps: [
          { title: '1. x, y を決める', detail: 'みかん x 個、りんご y 個' },
          { title: '2. 単位ごとに2本', detail: '個数の和の式と金額の和の式を並べる' },
          { title: '3. 解いて確かめる', detail: '両方の式に合うかチェック' },
        ],
      },
    },
    textbook: [
      '個数と金額の連立方程式',
      '未知の2数量を $x, y$ とし、数量の総和と重み付き総和から2元1次連立方程式を構成する。',
      '\\begin{cases} x + y = N \\\\ ax + by = C \\end{cases}',
    ],
    hint: [
      '2本目の式は全部 $50$ で割ると、$2x + 3y = 19$ とすごく簡単になるよ！',
      '1本目を $2$ 倍して引くと、りんご $y$ は何個になりそうかな？',
    ],
    miniHint: '例：「個数の式と金額の式を単位ごとに…」で書いてみよう',
    steps: ['$x + y = 8$ と $2x + 3y = 19$', '引くと $y = 3$、よって $x = 5$'],
    finalAnswerTex: '\\text{みかん }5\\text{個・りんご }3\\text{個}',
  }),
  build({
    id: 'sample_j2_simultaneous_word_ta',
    unitId: 'j2_simultaneous_word',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '増減の割合問題は「去年を x, y」にして軽快に解く',
    badge: '中2・比較表図解',
    problemText:
      '去年の部員は男女合わせて $50$ 人。今年は男子が $10\\%$ 増え、女子が $10\\%$ 減って全体は $51$ 人でした。去年の男子・女子は何人ですか？',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '今年を x, y にして分数が複雑になってしまった。',
    empathy: '「去年の人数を基準」にするのが、割合の連立で一番ラクする秘訣だよ！',
    gap: '全体の人数そのものではなく **「増えた人数 − 減った人数 ＝ ＋1人」の差の式** にすると計算が一気に小さくなるんだ。',
    focus: [
      [
        '去年を x, y と置く',
        '割合は「去年に対して」書かれているから、基準側を文字にするのが鉄則だよ。',
      ],
      [
        '増減だけ取り出した2本目の式',
        '$+0.1x - 0.1y = +1$ にすると、10倍するだけで $x - y = 10$ だよ！',
      ],
    ],
    analogy: [
      '貯金の残高より「増減額」を見る',
      '50万円から51万円に変わったとき、「+1万円」の収支だけ比べれば計算が10倍ラクだよね。',
    ],
    visual: {
      title: '去年と今年の変化を表で整理',
      body: '「去年の合計」と「増減の合計」で2本立てよう。',
      diagram: {
        kind: 'compare_table',
        caption: '男子・女子の増減表',
        columns: ['男子', '女子'],
        rows: [
          { label: '去年の人数', values: ['x 人', 'y 人'] },
          { label: '今年の増減', values: ['+0.1x 人', '−0.1y 人'] },
        ],
      },
    },
    textbook: [
      '増減率を含む連立方程式',
      '基準時（去年）の値を $x, y$ とし、第2式には増減分のみを立式すると係数が簡潔になる。',
      '\\begin{cases} x + y = N \\\\ px - qy = D \\end{cases}',
    ],
    hint: [
      '増減の式 $0.1x - 0.1y = 1$ の両辺を $10$ 倍してみよう。',
      '$x + y = 50$ と $x - y = 10$ を足し引きすると、去年の男女は何人ずつかな？',
    ],
    miniHint: '例：「増えた分と減った分の差だけ見れば…」で書いてみよう',
    steps: ['$x + y = 50$ と $x - y = 10$', '足すと $2x = 60 \\implies x = 30,\\; y = 20$'],
    finalAnswerTex: '\\text{男子 }30\\text{人・女子 }20\\text{人}',
  }),

  // 5. j2_linear_function
  build({
    id: 'sample_j2_linear_func_kb',
    unitId: 'j2_linear_function',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '右下がりの一次関数で「変域」を求める',
    badge: '中2・座標グラフ図解',
    problemText:
      '一次関数 $y = -x + 5$ で、$x$ の変域が $1 \\leqq x \\leqq 4$ のときの $y$ の変域を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'x の最小と最大を入れた結果をそのままの順で並べてしまった。',
    empathy: '傾きがマイナスだと、**左右の端の大小がひっくり返る** のがポイントだよ！',
    gap: '右下がりの直線では **$x$ が小さい方が $y$ は最大、$x$ が大きい方が $y$ は最小** になるから、小さい順に書き直すんだ。',
    focus: [
      ['まず両端の y を出す', '$x = 1$ のときと $x = 4$ のときの値をそれぞれ計算するよ。'],
      ['最後に「小 ≦ y ≦ 大」へ整える', '不等号の向きはいつでも左が小さい数になるよ。'],
    ],
    analogy: [
      'すべり台のスタートとゴール',
      '左端は高い所、右端は低い所。高さの範囲を言うときは「低い所から高い所まで」の順で言うよね。',
    ],
    visual: {
      title: '右下がりの直線と変域の対応（別の例）',
      body: '例として $y = -2x + 4$ で、端の点を2つ確認して高さの最小〜最大を読もう。',
      diagram: {
        kind: 'coordinate_plane',
        caption: '例：y = −2x + 4 のように右下がりの直線',
        slope: -2,
        intercept: 4,
        highlightPoints: [
          { x: 0, y: 4, label: '左端(高)' },
          { x: 2, y: 0, label: '右端(低)' },
        ],
      },
    },
    textbook: [
      '一次関数の変域',
      '$a < 0$ の一次関数 $y = ax + b$ は $x$ が増えるほど $y$ が減るため、変域の端点で最小・最大が入れ替わる。',
      'a < 0,\\; p \\leqq x \\leqq q \\implies aq + b \\leqq y \\leqq ap + b',
    ],
    hint: [
      '$x = 1$ と $x = 4$ をそれぞれ式に入れて $y$ の値を2つ出してみよう。',
      '出た 2 つの数を小さい順に並べると、$y$ の変域はどう書けるかな？',
    ],
    miniHint: '例：「傾きがマイナスで右下がりだから大小が…」で書いてみよう',
    steps: ['$x = 1$ で $y = 4$、$x = 4$ で $y = 1$', '小さい順に整える：$1 \\leqq y \\leqq 4$'],
    finalAnswerTex: '1 \\leqq y \\leqq 4',
  }),
  build({
    id: 'sample_j2_linear_func_ta',
    unitId: 'j2_linear_function',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '水槽の水が減るグラフで「x軸との交点」の意味',
    badge: '中2・ステップ図解',
    problemText:
      '水が $24$ L 入った水槽から毎分 $3$ L ずつ水を抜くとき、$x$ 分後の水の残量 $y$ L を $x$ の式で表し、空になるのは何分後か答えなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「空になる」を式にどう翻訳すればいいかわからなかった。',
    empathy: 'グラフの日本語訳ができれば、文章題も怖くないよ！',
    gap: '「空になる」は **$y = 0$（横軸とぶつかる瞬間）**、「最初に入っていた量」は **切片 $b$** を表しているんだ。',
    focus: [
      ['減るペースはマイナスの傾き', '1分あたり $3$ L 減るので、傾きは $-3$ になるよ。'],
      [
        '空になる瞬間＝y に 0 を入れる',
        '$y = 0$ にして一次方程式を解けば時間がそのまま出てくるよ。',
      ],
    ],
    analogy: [
      'スマホの充電残量グラフ',
      '最初24%（切片）で1分ごとに3%ずつ減る（傾き−3）。電池が切れる＝残量0%のときだね。',
    ],
    visual: {
      title: '状況を一次関数へ翻訳する3ステップ',
      body: '「スタート・変化・0になる点」を順に拾おう。',
      diagram: {
        kind: 'step_flow',
        caption: '文章から式と時間を出す手順',
        steps: [
          { title: '1. 切片と傾きを読む', detail: '開始の量が切片、減るペースが負の傾き' },
          { title: '2. 式を組み立てる', detail: 'y = (傾き)x + (切片) と表せる' },
          { title: '3. y = 0 を代入', detail: '空になる時間 x を方程式で求める' },
        ],
      },
    },
    textbook: [
      '一次関数の利用（x切片）',
      '減少する量は負の傾きとして表され、$y = 0$ を代入して得られる $x$ が事象の終了時刻に対応する。',
      '0 = ax + b \\implies x = -\\frac{b}{a}',
    ],
    hint: [
      'まず「毎分3L減る」を傾き、「最初は24L」を切片にして式を作ろう。',
      '空になる＝ $y = 0$ を式に入れると、何分後に水がゼロになりそうかな？',
    ],
    miniHint: '例：「減るから傾きマイナス、空になるのは…」で書いてみよう',
    steps: ['式：$y = -3x + 24$', '$y = 0$ を代入：$3x = 24 \\implies x = 8$（分後）'],
    finalAnswerTex: 'y=-3x+24,\\; 8\\text{分後}',
  }),

  // 6. j2_linear_func_eq
  build({
    id: 'sample_j2_linear_func_eq_kb',
    unitId: 'j2_linear_func_eq',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '傾きと通る1点から切片 b を決める',
    badge: '中2・ステップ図解',
    problemText: '傾きが $2$ で、点 $(3, 1)$ を通る直線の式を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'x と y の座標を逆に入れてしまった。',
    empathy: '1つずつ代入すれば絶対に間違えない定番サービス問題だよ！',
    gap: '傾きが分かっているなら、**$y = 2x + b$ と置いて $(x, y) = (3, 1)$ を入れるだけ** で切片 $b$ が出るんだ。',
    focus: [
      ['まず y = (傾き)x + b を書く', '分からないのは $b$ の1文字だけだからすごく簡単だよ。'],
      ['(x, y) の順番をメモする', '左側が $x$、右側が $y$ を確認してから代入しよう。'],
    ],
    analogy: [
      '坂の角度だけ決まった線路を点に合わせる',
      '傾き $2$ の定規を上下にスライドさせて、ぴったり $(3, 1)$ を通る高さ（$b$）を突き止めるイメージだよ。',
    ],
    visual: {
      title: '傾きと1点から式を作る手順',
      body: '「置く → 入れる → 戻す」の3ステップ！',
      diagram: {
        kind: 'step_flow',
        caption: '直線の式の決定',
        steps: [
          { title: '1. a だけ入れる', detail: 'y = 2x + b の形を置く' },
          { title: '2. 点を代入して b を解く', detail: '1 = 2(3) + b を計算する' },
          { title: '3. 式に仕上げる', detail: '求めた b を元の式に戻す' },
        ],
      },
    },
    textbook: [
      '傾きと1点からの直線決定',
      '傾き $a$ を代入した $y = ax + b$ に点 $(p, q)$ を代入し、$b = q - ap$ として求める。',
      'y = ax + b',
    ],
    hint: [
      '$y = 2x + b$ の $x$ に $3$、$y$ に $1$ を代入してみよう。',
      '移項して出た $b$ を $y = 2x + b$ に戻すとどんな式になるかな？',
    ],
    miniHint: '例：「傾きだけ入れて y = 2x + b にしてから…」で書いてみよう',
    steps: ['$1 = 2 \\times 3 + b \\implies 1 = 6 + b \\implies b = -5$', '$y = 2x - 5$'],
    finalAnswerTex: 'y = 2x - 5',
  }),
  build({
    id: 'sample_j2_linear_func_eq_ta',
    unitId: 'j2_linear_func_eq',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '2点を通る直線は「増加量の割り算」で傾きを先出し',
    badge: '中2・比較表図解',
    problemText: '2点 $(1, 3)$ と $(4, 9)$ を通る直線の式を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'xの増加量とyの増加量の上下を逆にしてしまった。',
    empathy: '連立方程式でも解けるけど、増加量から傾きを先に出す方が圧倒的に速いよ！',
    gap: '傾き $a$ は **「$y$ の変化 ÷ $x$ の変化」**。分子が縦($y$)、分母が横($x$)の向きをそろえて引き算するんだ。',
    focus: [
      ['引き算の順番を上下でそろえる', '右の点−左の点なら、分子も分母も同じ向きで引くよ。'],
      ['傾きが出たら好きな1点を代入', '計算がラクな小さい方の座標を入れるのがおすすめだよ。'],
    ],
    analogy: [
      '階段の「高さ÷奥行き」',
      '横に3歩進んで高さが6上がったなら、1歩あたりの段差（傾き）は $6 \\div 3$ になるよね。',
    ],
    visual: {
      title: '2点から式を出す2つの方法',
      body: 'どちらも同じ式になるから使い分けよう。',
      diagram: {
        kind: 'compare_table',
        caption: '2点を通る直線の解き方',
        columns: ['手順', '向いている場面'],
        rows: [
          {
            label: '変化の割合法',
            values: ['a = (yの増加量) ÷ (xの増加量)', '座標が簡単なとき最速'],
          },
          { label: '連立方程式法', values: ['2点を代入して引き算', '分数が出るとき確実'] },
        ],
      },
    },
    textbook: [
      '2点を通る直線の傾き',
      '異なる2点 $(x_1, y_1), (x_2, y_2)$ を通る直線の傾きは $a = \\frac{y_2 - y_1}{x_2 - x_1}$。',
      'a = \\frac{y_2 - y_1}{x_2 - x_1}',
    ],
    hint: [
      'まず $x$ が $1→4$ に増えたとき、$y$ は $3→9$ でどれだけ増えたか出そう。',
      '傾き $a$ を出してから $(1, 3)$ を代入すると、切片 $b$ はいくつになるかな？',
    ],
    miniHint: '例：「xが増えた分ぶんのyが増えた分で傾きを…」で書いてみよう',
    steps: [
      '$a = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2$',
      '$3 = 2(1) + b \\implies b = 1$',
      '$y = 2x + 1$',
    ],
    finalAnswerTex: 'y = 2x + 1',
  }),

  // 7. j2_parallel_angles
  build({
    id: 'sample_j2_parallel_angles_kb',
    unitId: 'j2_parallel_angles',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '五角形の内角の和を公式なしで思い出す',
    badge: '中2・ステップ図解',
    problemText: '五角形の内角の和を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '公式の「n − 2」が「n − 1」だか忘れてしまった。',
    empathy: '公式を忘れたときこそ、1つの頂点から対角線を引くだけで復活できるよ！',
    gap: '$n$ 角形は1つの頂点から対角線を引くと **必ず $(n - 2)$ 個の三角形に割れる** から、$180^\\circ$ を掛けるんだ。',
    focus: [
      ['1つの頂点から対角線を引く', '五角形なら線が2本引けて、三角形が3つに見えるよ。'],
      ['三角形1つ＝180° を掛ける', '丸暗記せず図を思い浮かべればどんな多角形も1秒だよ。'],
    ],
    analogy: [
      'ピザを三角形のピースに切る',
      '四角形は2枚、五角形は3枚、六角形は4枚。いつでも「角の数より2枚少ない」三角形に切れるんだ。',
    ],
    visual: {
      title: '多角形の内角の和を出す手順',
      body: '「三角に割る → 枚数を数える → 180°を掛ける」だけ！',
      diagram: {
        kind: 'step_flow',
        caption: 'n角形の内角の和',
        steps: [
          { title: '1. 1頂点から対角線', detail: 'n角形は三角形が (n − 2) 個に分かれる' },
          { title: '2. 180° × 三角形の数', detail: 'n角形なら 180° × (n − 2)' },
        ],
      },
    },
    textbook: [
      '多角形の内角の和',
      '$n$ 角形の内角の和は $180^\\circ \\times (n - 2)$。ちなみに外角の和はいつでも $360^\\circ$。',
      '180^{\\circ} \\times (n - 2)',
    ],
    hint: [
      '五角形の1つの頂点から対角線を引くと、三角形は何個に分けられるかな？',
      'その個数に $180^\\circ$ を掛けると、全部で何度になりそうかな？',
    ],
    miniHint: '例：「五角形を対角線で三角形に分けると…」で書いてみよう',
    steps: ['三角形は $5 - 2 = 3$ 個', '$180^\\circ \\times 3 = 540^\\circ$'],
    finalAnswerTex: '540^{\\circ}',
  }),
  build({
    id: 'sample_j2_parallel_angles_ta',
    unitId: 'j2_parallel_angles',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '平行線にはさまれた「くの字の角」の補助線',
    badge: '中2・ステップ図解',
    problemText:
      '平行線 $l \\parallel m$ の間で、折れ曲がった内角 $\\angle x$ があり、上側の直線 $l$ との角が $35^\\circ$、下側の直線 $m$ との角が $45^\\circ$ になっています。$\\angle x$ の求め方を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '折れ目のところで平行線が使えなくなって止まった。',
    empathy: '折れ目に「もう1本だけ平行線」をスッと足すのが図形の快感ポイントだよ！',
    gap: '折れ曲がった頂点を通って **$l, m$ に平行な補助線を1本引く** と、上下2組の Z 字（錯角）が現れるんだ。',
    focus: [
      [
        '折れ目に平行な補助線',
        'そのままの図だと錯角がバラバラだけど、1本足すだけで角度が移動してくるよ。',
      ],
      [
        '上の錯角 ＋ 下の錯角 ＝ x',
        '分かれた上下の2つの角がそのまま $\\angle x$ の正体になるんだ。',
      ],
    ],
    analogy: [
      '段差に仕切りの板を差し込む',
      '1つの折れた角を、上の階と下の階の2つの角度にスパッと分けると、それぞれ隣の平行線の角とぴったり重なるよ。',
    ],
    visual: {
      title: '補助線で折れ角を解く2ステップ',
      body: '「折れ目に平行線を引く」だけで一瞬だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '平行線の折れ角（くの字）攻略',
        steps: [
          { title: '1. 頂点に平行線を引く', detail: 'l, m と同じ向きの補助線を1本追加' },
          { title: '2. 錯角を合体させる', detail: '上下から写ってきた角を足し合わせる' },
        ],
      },
    },
    textbook: [
      '平行線と折れ線の角',
      '折れ点を通る平行線を引くことで錯角・同位角を適用でき、求める角を既知の角の和（または差）で表せる。',
      '\\angle x = \\alpha + \\beta',
    ],
    hint: [
      '折れ目に平行線を引いたとき、上側と下側からそれぞれ何度の錯角が移ってくるか見よう。',
      'その 2 つの錯角を足すと $\\angle x$ は何度になりそうかな？',
    ],
    miniHint: '例：「折れ目に平行線を1本引くと錯角が2つ…」で書いてみよう',
    steps: [
      '補助線より上が錯角 $35^\\circ$、下が錯角 $45^\\circ$',
      '$35^\\circ + 45^\\circ = 80^\\circ$',
    ],
    finalAnswerTex: '80^{\\circ}',
  }),

  // 8. j2_congruence_proof
  build({
    id: 'sample_j2_congruence_proof_kb',
    unitId: 'j2_congruence_proof',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '合同条件の3つを「選んだ情報」で見抜く',
    badge: '中2・比較表図解',
    problemText:
      '$\\triangle ABC$ と $\\triangle DEF$ で $AB = DE,\\; BC = EF,\\; \\angle B = \\angle E$ が分かっているとき、どの合同条件を使いますか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「2辺とその間の角」か「1辺とその両端の角」か文字で迷う。',
    empathy: 'アルファベットを2回見て共通している文字を探せば、図を描かなくても分かるよ！',
    gap: '辺 $AB$ と辺 $BC$ に共通する頂点は **$B$**。だから $\\angle B$ はちょうど **「2つの辺に共通する頂点の角」** なんだ。',
    focus: [
      ['辺の本数と角の個数を数える', '今回は「辺2つ・角1つ」なので候補は1つだけに絞れるよ。'],
      ['間の角かどうかを頂点で確認', '2つの辺のどちらにも含まれる文字なら「間の角」で合格だよ。'],
    ],
    analogy: [
      'コンパスと分度器のセット',
      '2本の棒と、そのつなぎ目の角度（開く幅）を固定したら、残り1本の棒の長さも勝手に決まるよ。',
    ],
    visual: {
      title: '3つの合同条件の一覧比較',
      body: '「辺の個数」から選ぶと一発だよ。',
      diagram: {
        kind: 'compare_table',
        caption: '三角形の合同条件（3種類）',
        columns: ['辺・角の数', '条件名'],
        rows: [
          { label: '条件①', values: ['辺3組', '3組の辺がそれぞれ等しい'] },
          { label: '条件②', values: ['辺2組・間の角1組', '2組の辺とその間の角がそれぞれ等しい'] },
          {
            label: '条件③',
            values: ['辺1組・両端の角2組', '1組の辺とその両端の角がそれぞれ等しい'],
          },
        ],
      },
    },
    textbook: [
      '三角形の合同条件（2組の辺とその間の角）',
      '2組の辺とその間の角がそれぞれ等しい2つの三角形は合同である。',
      'AB=DE,\\; BC=EF,\\; \\angle B=\\angle E \\implies \\triangle ABC \\equiv \\triangle DEF',
    ],
    hint: [
      '与えられた3つの条件の中に、辺は何組、角は何組あるか確認しよう。',
      '角 $B$ は辺 $AB$ と辺 $BC$ の「間」にあると言えそうかな？',
    ],
    miniHint: '例：「2つの辺に共通する頂点の角だから…」で書いてみよう',
    steps: [
      '$B$ は $AB$ と $BC$ の間の角、$E$ は $DE$ と $EF$ の間の角',
      '2組の辺とその間の角がそれぞれ等しい',
    ],
    finalAnswerTex: '\\text{2組の辺とその間の角がそれぞれ等しい}',
  }),
  build({
    id: 'sample_j2_congruence_proof_ta',
    unitId: 'j2_congruence_proof',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '証明で「対応する頂点の順番」をそろえる理由',
    badge: '中2・ステップ図解',
    problemText:
      '合同の証明で $\\triangle ABC \\equiv \\triangle DEF$ のように頂点の順番を対応順に書かなければならない理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '同じ三角形なら順番がバラバラでも意味は同じだと思っていた。',
    empathy: '「なんとなくマナーかな？」と思ってたよね！実はめちゃくちゃ実用的な理由があるんだ。',
    gap: '順番をそろえておけば、**図を見返さなくても「1番目と2番目の辺どうし」のように等しい辺と角が自動で読み取れる** からだよ。',
    focus: [
      [
        '文字の位置がそのままペア表',
        '$\\triangle ABC \\equiv \\triangle DEF$ と書けば、$AB = DE$ や $\\angle C = \\angle F$ が一目で保証されるよ。',
      ],
      ['証明の採点でとても重視される', '対応がズレていると、正しい理屈でも減点されてしまうんだ。'],
    ],
    analogy: [
      '背番号でペアを組む名簿',
      '1番同士・2番同士・3番同士が同じ役割だと決まっている名簿なら、写真を見なくても誰と誰がペアか即座にわかるよね。',
    ],
    visual: {
      title: '対応順が正しいと一目で分かること',
      body: '位置をそろえるだけで3組の辺と3組の角が自動で対応するよ。',
      diagram: {
        kind: 'step_flow',
        caption: '対応順のメリット',
        steps: [
          { title: '1. 1番目＝1番目', detail: '∠A = ∠D のように角の対応が即判明' },
          { title: '2. 1-2番目＝1-2番目', detail: 'AB = DE のように辺の対応も即判明' },
          { title: '3. 結論へそのまま接続', detail: '図を見間違えるミスがゼロになる' },
        ],
      },
    },
    textbook: [
      '合同記号と対応順',
      '合同を示す式では対応する頂点を同じ順に並べる規約により、対応する辺・角の一致を曖昧さなく読み取れる。',
      '\\triangle ABC \\equiv \\triangle DEF \\implies AB=DE,\\; \\angle A=\\angle D',
    ],
    hint: [
      '$\\triangle ABC \\equiv \\triangle DEF$ と書いたとき、1番目と2番目の文字から作られる辺ペアはどうなるかな？',
      'もし順番をバラバラにしてしまうと、読む側にどんな困ったことが起きそうかな？',
    ],
    miniHint: '例：「同じ順番に書いておけば、図を見なくても…」で書いてみよう',
    steps: ['対応する頂点を同じ位置に置くことで、等しい辺・角の組を式から直接判別できるため'],
    finalAnswerTex: '\\text{対応する辺・角を式から一意に示すため}',
  }),

  // 9. j2_triangles_quads
  build({
    id: 'sample_j2_triangles_quads_kb',
    unitId: 'j2_triangles_quads',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '二等辺三角形の頂角から底角を求める',
    badge: '中2・ステップ図解',
    problemText:
      '二等辺三角形 $ABC$（$AB = AC$）の頂角 $\\angle A$ が $50^\\circ$ のとき、底角 $\\angle B$ の大きさを求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '180 − 50 で止めて ÷2 を忘れた。',
    empathy: '2つの底角が同じ大きさであることを最後にもう1ステップ使おう！',
    gap: '$180^\\circ$ から頂角を引いた残りは **2つの底角の合計** だから、最後に $2$ で割って1つぶんを出すんだ。',
    focus: [
      ['等しい辺の向かいが等しい角', '$AB = AC$ なら底角は $\\angle B = \\angle C$ だよ。'],
      ['残りを2等分する', '180° − 頂角 が2個ぶんであることを忘れずに。'],
    ],
    analogy: [
      'おつりを2人で山分け',
      '合計180°から頂角の50°を引いて、残った角度を仲良く2等分するイメージだよ。',
    ],
    visual: {
      title: '底角を出す2ステップ',
      body: '「引いて、半分！」のリズムで解こう。',
      diagram: {
        kind: 'step_flow',
        caption: '二等辺三角形の角度計算',
        steps: [
          { title: '1. 180° から頂角を引く', detail: '残りが底角2個ぶんの合計' },
          { title: '2. 2 で割る', detail: '2つの底角は等しいので半分にする' },
        ],
      },
    },
    textbook: [
      '二等辺三角形の底角',
      '二等辺三角形の2つの底角は等しいため、頂角を $\\alpha$ とすると底角は $\\frac{180^\\circ - \\alpha}{2}$。',
      '\\angle B = \\frac{180^{\\circ} - \\angle A}{2}',
    ],
    hint: [
      'まず $180^\\circ$ から頂角 $50^\\circ$ を引いた残りを計算しよう。',
      'その値を底角 2 個ぶんとして $2$ で割ると、何度になりそうかな？',
    ],
    miniHint: '例：「残りは等しい底角2つぶんだから…」で書いてみよう',
    steps: ['$180^\\circ - 50^\\circ = 130^\\circ$', '$130^\\circ \\div 2 = 65^\\circ$'],
    finalAnswerTex: '65^{\\circ}',
  }),
  build({
    id: 'sample_j2_triangles_quads_ta',
    unitId: 'j2_triangles_quads',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '長方形・ひし形・正方形の関係を整理',
    badge: '中2・比較表図解',
    problemText: '「対角線が等しく、しかも垂直に交わる平行四辺形」は何という四角形ですか？',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '長方形かひし形かで迷い、両方合わせた形を思い浮かべられなかった。',
    empathy: '2つの性質を「両方ぜんぶ」満たす最強キャラが答えだよ！',
    gap: '対角線が等しいのが **長方形**、垂直に交わるのが **ひし形**。その両方を持つ特別な平行四辺形を考えよう。',
    focus: [
      [
        '性質を分解して1つずつ判定',
        '「長さが等しい」→角が90°のグループ、「垂直」→辺が等しいグループだよ。',
      ],
      ['2つの性質がそろう図形', '長方形の性質とひし形の性質を両方持つ四角形が答えだよ。'],
    ],
    analogy: [
      '2つの能力を合体したキャラクター',
      '角がぜんぶ直角の性質と、辺がぜんぶ等しい性質。2枚を重ねると、角も辺もぜんぶ等しい完璧な形だけが残るよ。',
    ],
    visual: {
      title: '特別な平行四辺形の対角線くらべ',
      body: '「等しいか」「垂直か」の2軸で見分けよう。',
      diagram: {
        kind: 'compare_table',
        caption: '特別な四角形の対角線の性質',
        columns: ['長さが等しい', '垂直に交わる'],
        rows: [
          { label: '長方形', values: ['○', '△（一般には×）'] },
          { label: 'ひし形', values: ['△（一般には×）', '○'] },
          { label: '？の四角形', values: ['○', '○'] },
        ],
      },
    },
    textbook: [
      '特別な平行四辺形の対角線',
      '長方形は4つの角が等しく対角線が等しい平行四辺形、ひし形は4つの辺が等しく対角線が直交する平行四辺形。両方の性質をあわせもつ四角形を考えよう。',
      null,
    ],
    hint: [
      'まず「対角線の長さが等しい」だけなら何という四角形か表で確かめよう。',
      'それに「垂直に交わる（ひし形の性質）」も加わると、どんな四角形になりそうかな？',
    ],
    miniHint: '例：「長方形とひし形の両方の特徴を…」で書いてみよう',
    steps: ['対角線が等しい→長方形の性質', '対角線が垂直→ひし形の性質', '両方満たすのは正方形'],
    finalAnswerTex: '\\text{正方形}',
  }),

  // 10. j2_probability
  build({
    id: 'sample_j2_probability_kb',
    unitId: 'j2_probability',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '硬貨2枚を同時に投げたときの樹形図',
    badge: '中2・ステップ図解',
    problemText: '硬貨2枚を同時に投げるとき、1枚が表で1枚が裏になる確率を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「表と裏」を1通りと数えて 1/3 にしてしまった。',
    empathy: 'それ、確率で一番引っかかる「区別なしエラー」だよ！',
    gap: '2枚を **A硬貨とB硬貨に分けて区別** すると、全部で $4$ 通りになり、（表, 裏）と（裏, 表）の2通りが該当するんだ。',
    focus: [
      [
        '同じ見た目の硬貨でも区別する',
        'それぞれの出方が「同様に確からしい」ように並べるのが鉄則だよ。',
      ],
      ['最後に必ず約分する', '$\\frac{2}{4}$ のまま止めず、既約分数にして答えよう。'],
    ],
    analogy: [
      '10円玉と100円玉にしてみる',
      '別々のコインだと思えば、「10円が表・100円が裏」と「10円が裏・100円が表」は全然ちがう出来事だと見えるよね。',
    ],
    visual: {
      title: '硬貨2枚の確率を求める手順',
      body: '「区別して全部書き出す」のが勝利の方程式。',
      diagram: {
        kind: 'step_flow',
        caption: '同様に確からしく数える3ステップ',
        steps: [
          { title: '1. 2枚に名前を付ける', detail: 'AとBと区別してすべて書き出す' },
          { title: '2. 当てはまる組を探す', detail: '条件に合う組をすべて拾う' },
          { title: '3. 分数にして約分', detail: '当てはまる数 ÷ 全体の数 を約分' },
        ],
      },
    },
    textbook: [
      '同様に確からしい場合の数',
      '複数の同種物でも区別して数えることで各場合が同様に確からしくなり、確率 $P = \\frac{a}{n}$ が適用できる。',
      'P = \\frac{a}{n}',
    ],
    hint: [
      '硬貨をA・Bと区別して、全部の出方を書き出すと何通りになるか数えよう。',
      'そのうち表1枚・裏1枚のペアは何通りあって、約分するといくつかな？',
    ],
    miniHint: '例：「同じコインでも2枚を区別して数えると…」で書いてみよう',
    steps: [
      '全4通り：(表,表), (表,裏), (裏,表), (裏,裏)',
      '該当は2通りなので $\\frac{2}{4} = \\frac{1}{2}$',
    ],
    finalAnswerTex: '\\frac{1}{2}',
  }),
  build({
    id: 'sample_j2_probability_ta',
    unitId: 'j2_probability',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '「少なくとも1回は表」は逆側から引く方が速い',
    badge: '中2・比較表図解',
    problemText: '硬貨を3枚同時に投げるとき、少なくとも1枚は表が出る確率を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '表が1枚・2枚・3枚の全部を数えて数え漏れた。',
    empathy: '「少なくとも1つ」って言葉を見たら、逆を考える合図だよ！',
    gap: '「少なくとも1枚は表」の反対は **「1枚も表が出ない（＝全部裏）」** のたった1通りだけだから、全体 $1$ から引くんだ。',
    focus: [
      [
        '反対の出来事（「〜ない」の場合）を探す',
        '1枚・2枚・3枚と3パターン数えるより、全部裏の1パターンだけ見る方が超速いよ。',
      ],
      ['確率は 1 −（逆の確率）', '全部の場合を足すと必ず $1$ になる性質を利用しよう。'],
    ],
    analogy: [
      '「雨が1日でも降る」の反対は「全部晴れ」',
      '1週間で雨の日を全部リストアップするより、「全部晴れの日」の確率を1から引く方がずっとラクだよね。',
    ],
    visual: {
      title: '正面から数える vs 反対から引く',
      body: '「少なくとも」が来たら迷わず右側を選ぼう。',
      diagram: {
        kind: 'compare_table',
        caption: '3枚投げの確率の数え方',
        columns: ['調べるパターン数', '計算のしやすさ'],
        rows: [
          { label: '正面から数える', values: ['1枚・2枚・3枚表の全部', '数え漏れしやすい'] },
          { label: '反対の出来事', values: ['1通り（全部裏）', '1 − 逆 で一瞬'] },
        ],
      },
    },
    textbook: [
      '「起こらない確率」の活用',
      '事象 A が起こる確率は、1 から「A が起こらない確率」を引いても求められる。',
      'P(A) = 1 - P(A\\text{ が起こらない})',
    ],
    hint: [
      '3枚のコインの全部の出方は $2 \\times 2 \\times 2$ で何通りになるかな？',
      'そのうち「全部裏」の確率を出して、$1$ から引くとどうなるかな？',
    ],
    miniHint: '例：「反対の『全部裏』だけ探して1から…」で書いてみよう',
    steps: ['全 $2^3 = 8$ 通り、全部裏は $1$ 通り', '$1 - \\frac{1}{8} = \\frac{7}{8}$'],
    finalAnswerTex: '\\frac{7}{8}',
  }),

  // 11. j2_parallelogram_cond
  build({
    id: 'sample_j2_parallelogram_cond_kb',
    unitId: 'j2_parallelogram_cond',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '対角線から平行四辺形を見抜く',
    badge: '中2・ステップ図解',
    problemText:
      '四角形 $ABCD$ の2本の対角線が点 $O$ で交わり、$OA = OC$ かつ $OB = OD$ が成り立つとき、この四角形は何と言えますか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '対角線が同じ長さでないと平行四辺形じゃないと勘違いした。',
    empathy: '「全体の長さ」が等しくなくても、「それぞれが真ん中で半分こ」なら平行四辺形になるよ！',
    gap: '$OA = OC$ かつ $OB = OD$ は、**「2本の対角線がそれぞれの中点で交わる」** ことを表しているよ。どの四角形の条件に当てはまるか見てみよう。',
    focus: [
      [
        'OA=OC と OB=OD の意味を読む',
        'AC が BD に二等分され、BD も AC に二等分されている状態だよ。',
      ],
      ['長方形との違いに注意', '4本とも等しい（$OA=OB=OC=OD$）まで言えると長方形だよ。'],
    ],
    analogy: [
      '長さの違う2本の棒を真ん中でピン留め',
      '長い棒と短い棒でも、ちょうどど真ん中どうしでクロスして4つの端を結ぶと、向かい合う辺どうしが平行になる特別な四角形ができるよ。',
    ],
    visual: {
      title: '条件文を判定する2ステップ',
      body: '「どの対角線のペアが等しいか」を確認しよう。',
      diagram: {
        kind: 'step_flow',
        caption: '対角線条件からの判定',
        steps: [
          { title: '1. 各対角線が半分ずつ', detail: 'OA=OC（ACの中点）、OB=OD（BDの中点）' },
          {
            title: '2. 5条件に当てはまる',
            detail: '「対角線がそれぞれの中点で交わる」に該当する形を確認',
          },
        ],
      },
    },
    textbook: [
      '四角形の対角線の条件',
      '「2組の対辺がそれぞれ平行・等しい」「2組の対角が等しい」「対角線がそれぞれの中点で交わる」などの5つの条件を使って特別な四角形を判定する。',
      null,
    ],
    hint: [
      '$O$ は線分 $AC$ にとって、また線分 $BD$ にとってどんな位置の点かな？',
      '5つの条件のうち「対角線が…」から始まるものに当てはまりそうかな？',
    ],
    miniHint: '例：「それぞれの対角線がど真ん中で…」で書いてみよう',
    steps: ['点 $O$ は $AC$ と $BD$ それぞれの中点', 'よって平行四辺形になるための条件を満たす'],
    finalAnswerTex: '\\text{平行四辺形}',
  }),
  build({
    id: 'sample_j2_parallelogram_cond_ta',
    unitId: 'j2_parallelogram_cond',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '「1組が平行、もう1組が等しい」はダメな理由',
    badge: '中2・比較表図解',
    problemText:
      '「1組の対辺が平行で、もう1組の対辺の長さが等しい四角形」は必ず平行四辺形と言えますか？反例を挙げて説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '平行と等しいの2条件があるから平行四辺形になると思っていた。',
    empathy: '言葉が1語だけ入れ替わった、証明問題で最強クラスのひっかけだよ！',
    gap: '平行な辺と **「同じ組」** が等しいなら確定するけど、**「別の組」** が等しいだけだと、平行四辺形ではない反例が作れてしまうんだ。',
    focus: [
      ['「その」か「もう1組」かを確認', '条件の文章で主語が変わっていないか指差しチェックしよう。'],
      [
        '反例を1つ見つけたら「言えない」',
        '上下が平行で、上だけ短い台形の左右の辺を同じ長さにして描いてみよう。',
      ],
    ],
    analogy: [
      '台形の左右の足を同じ長さにする',
      '上の短い棒と下の長い棒を平行に置いて、左右を同じ長さの棒でつなげば、左右対称な別の四角形ができちゃうよね。',
    ],
    visual: {
      title: '成立する条件 vs 成立しない罠',
      body: '「どの辺どうし」かが命だよ。',
      diagram: {
        kind: 'compare_table',
        caption: '平行＋長さ等しい の2パターン',
        columns: ['条件の中身', '結論'],
        rows: [
          { label: '同じ1組', values: ['AD∥BC かつ AD=BC', '必ず平行四辺形'] },
          { label: '別の1組', values: ['AD∥BC かつ AB=DC', '反例がありNG'] },
        ],
      },
    },
    textbook: [
      '平行四辺形の条件と反例',
      '「1組の対辺が平行でその長さが等しい」ことは条件になるが、平行な組と異なる組の長さが等しい場合は反例があるため十分とはいえない。',
      'AD \\parallel BC,\\; AB = DC \\not\\implies \\text{平行四辺形}',
    ],
    hint: [
      '上下の辺を平行にして、上だけ短くした四角形を頭の中で描いてみよう。',
      'その形でも「左右の辺の長さが同じ」なら条件に当てはまってしまいそうかな？',
    ],
    miniHint: '例：「別の組の辺が等しいだけだと、台形が…」で書いてみよう',
    steps: [
      '等脚台形は1組の対辺が平行で他方の対辺が等しいが、平行四辺形ではない',
      'よって必ずしも言えない',
    ],
    finalAnswerTex: '\\text{言えない（反例：等脚台形）}',
  }),
];
