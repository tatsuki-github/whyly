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
 * Math Grade 7 (J1) expansion: 11 units × 2 aspects (knowledge basic + thinking applied) = 22 problems.
 */
export const MATH_ASPECTS_J1_SEED: readonly SampleProblemSeed[] = [
  // 1. j1_signed_add_sub
  build({
    id: 'sample_j1_signed_add_sub_kb',
    unitId: 'j1_signed_add_sub',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '異符号のたし算、符号と大きさの決め方',
    badge: '中1・数直線図解',
    problemText: '次の計算をしなさい。\n$(-7) + (+3)$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '符号を足してマイナスかプラスか迷ってしまった。',
    empathy: '異符号どうしは「どっちの力が強いか」で考えると一瞬だよ！',
    gap: '数字だけ足すのではなく、**絶対値が大きい方の符号を付けて、大きさの差を取る** んだ。',
    focus: [
      ['強いチームが勝つ', 'マイナス軍とプラス軍で人数が多い方の符号が結果に残るよ。'],
      ['大きさは引き算', '向きが反対の矢印どうしなので、打ち消し合って差だけが残るよ。'],
    ],
    analogy: [
      '綱引きの勝敗イメージ',
      '左に $7$ の力、右に $3$ の力で引っ張ったら、全体の向きは左に傾いて、差の分だけ進むよね。',
    ],
    visual: {
      title: '数直線で打ち消し合いを見る（別の例）',
      body: '例として $(-5)+(+2)$ を見ると、スタートから右へ戻ってもゼロよりまだ左に残ることがわかるよ。',
      diagram: {
        kind: 'number_line',
        caption: '例：(−5) + (+2) で左向きと右向きの矢印を重ねるイメージ',
        min: -7,
        max: 2,
        points: [
          { value: 0, label: '0' },
          { value: -5, label: '起点(-5)' },
        ],
        arrows: [{ from: -5, to: -3, label: '右へ+2' }],
      },
    },
    textbook: [
      '異符号の2数の加法',
      '絶対値の大きい方の符号をつけ、大きい絶対値から小さい絶対値を引く。',
      '(-a) + (+b) = -(a - b) \\quad (a > b > 0)',
    ],
    hint: [
      'まず $7$ と $3$ のうち、どちらの絶対値が大きいか見よう。',
      '大きい方から小さい方を引いた値に、勝ったチームの符号を付けるとどうなるかな？',
    ],
    miniHint: '例：「向きが逆だから差を取って、大きい方の…」で説明してみよう',
    steps: ['絶対値は $7 > 3$ なので符号は負', '差を求める：$-(7 - 3) = -4$'],
    finalAnswerTex: '-4',
  }),
  build({
    id: 'sample_j1_signed_add_sub_ta',
    unitId: 'j1_signed_add_sub',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '平均との差から合計を手早く求める工夫',
    badge: '中1・比較表図解',
    problemText:
      'あるクラスの小テスト（基準 $70$ 点）との差が、Aさん $+4$、Bさん $-6$、Cさん $+2$ でした。3人の平均点を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '差だけで平均を出す意味がよくわからず、計算がややこしくなった。',
    empathy: '基準点からの「ズレ」だけで計算できると、大きな数でもすごく楽になるよ！',
    gap: '全員に共通の基準点 $70$ をいったん外して、**正負のズレの平均を出してから最後に戻す** 仕組みなんだ。',
    focus: [
      [
        '基準をズラして軽くする',
        'どの人数も $70$ 点ぶんは共通して持っているから、差だけ足せばいいよ。',
      ],
      ['最後に基準点を足し戻す', '差の平均が $0$ なら平均はちょうど基準点と同じになるんだ。'],
    ],
    analogy: [
      'おこづかいの貸し借り精算',
      'みんな同じベース金額を持っているとき、差額だけまとめて割り勘する方がずっと速いよね。',
    ],
    visual: {
      title: '通常の計算と基準法を比較',
      body: 'どちらも同じ答えになるけれど、差の計算の方がミスしにくいよ。',
      diagram: {
        kind: 'compare_table',
        caption: '平均を求める2つのルート',
        columns: ['計算の手順', 'メリット'],
        rows: [
          { label: 'そのまま合計', values: ['3人の実点を全部足して割る', '意味が直感的'] },
          { label: '仮平均（差）', values: ['正負の差だけ足して割り戻す', '桁が小さくて速い'] },
        ],
      },
    },
    textbook: [
      '仮平均の考え方',
      '基準 $m$ との差を $d_1, d_2, \\dots, d_n$ とすると、全体の平均は基準に差の平均を加えて求められる。',
      '\\bar{x} = m + \\frac{d_1 + d_2 + \\dots + d_n}{n}',
    ],
    hint: [
      'まず $+4$、$-6$、$+2$ の3つを足し合わせてみよう。',
      '差の合計を $3$ で割って基準 $70$ に戻すと、何点になりそうかな？',
    ],
    miniHint: '例：「全員共通の基準点をよけて、差だけで平均を…」で書いてみよう',
    steps: [
      '差の合計：$(+4) + (-6) + (+2) = 0$',
      '差の平均：$0 \\div 3 = 0$',
      '基準に戻す：$70 + 0 = 70$（点）',
    ],
    finalAnswerTex: '70\\text{点}',
  }),

  // 2. j1_signed_mul_div
  build({
    id: 'sample_j1_signed_mul_div_kb',
    unitId: 'j1_signed_mul_div',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '負の数のわり算と逆数の基本手順',
    badge: '中1・ステップ図解',
    problemText: '次の計算をしなさい。\n$(-12) \\div \\left(-\\frac{3}{2}\\right)$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '分数のひっくり返しと符号の両方に気を取られてミスした。',
    empathy: '「符号」と「分数のかけ算」の2ステップに分ければミスゼロになるよ！',
    gap: '一気に暗算しようとせず、**先に符号を決めてから、逆数をかけて約分する** とすごく安定するんだ。',
    focus: [
      [
        'マイナスが偶数個ならプラス',
        '負の数どうしのわり算も、かけ算と同じで符号は先に確定できるよ。',
      ],
      [
        '割る数をひっくり返して約分',
        '分母と分子を入れ替え、かけ算前に約分すると計算が軽くなるよ。',
      ],
    ],
    analogy: [
      '2つのチェックゲートを通る',
      '1つ目のゲートで符号のスタンプを押して、2つ目のゲートで分数をくるっと回すイメージだよ。',
    ],
    visual: {
      title: '符号 → 逆数 → 約分の3手順',
      body: 'この順番を守るだけで分数の正負計算が劇的に速くなるよ。',
      diagram: {
        kind: 'step_flow',
        caption: '正負の分数除法のステップ',
        steps: [
          { title: '1. 符号を確定', detail: 'マイナスの個数が偶数なら＋、奇数なら−' },
          { title: '2. 逆数にする', detail: '÷ 分数 を ×（分子分母を逆）へ直す' },
          { title: '3. 約分して掛ける', detail: '数を小さくしてから残りを掛ける' },
        ],
      },
    },
    textbook: [
      '負の数を含む除法と逆数',
      'ある数でわることは、その数の逆数をかけることと同じ。符号は乗法と同様に同符号で正、異符号で負。',
      '(-a) \\div \\left(-\\frac{b}{c}\\right) = a \\times \\frac{c}{b} \\quad (b, c \\neq 0)',
    ],
    hint: [
      'まずマイナスの個数が何個あるか数えて、答えの符号を決めよう。',
      '$12$ と分母の $3$ を約分したあと、残りを掛けるとどうなるかな？',
    ],
    miniHint: '例：「先に符号を決めて、分数は逆数にして…」で書いてみよう',
    steps: ['同符号なので符号は＋', '$12 \\times \\frac{2}{3} = 4 \\times 2 = 8$'],
    finalAnswerTex: '8',
  }),
  build({
    id: 'sample_j1_signed_mul_div_ta',
    unitId: 'j1_signed_mul_div',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '累乗の計算順序で符号がズレるひっかけ',
    badge: '中1・比較表図解',
    problemText: '次の計算で間違えやすい理由を説明しつつ解きなさい。\n$-2^3 + (-2)^2$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '前の項も後ろの項も全部プラスだと思ってしまった。',
    empathy: 'かっこの有無と指数（2か3か）がダブルで並ぶ超頻出ひっかけだよ！',
    gap: '指数は **すぐ直前のものだけ** にかかるから、マイナスまで繰り返すかどうかを1つずつ見る必要があるんだ。',
    focus: [
      ['$-2^3$ は「$2^3$ のマイナス」', 'かっこがないから、マイナスは1回だけ残るよ。'],
      ['$(-2)^2$ は「マイナスごと2回」', 'かっこごと掛かるので、負×負でプラスにひっくり返るよ。'],
    ],
    analogy: [
      'コピー機にかける範囲',
      'かっこは「この中身を丸ごとコピーしてね」という枠線。枠の外にあるマイナスは1枚しかコピーされないよ。',
    ],
    visual: {
      title: '2つの項のかかり方くらべ',
      body: '展開した形を見比べれば迷わないよ。',
      diagram: {
        kind: 'compare_table',
        caption: 'かっこの有無による累乗の違い',
        columns: ['展開した形', '結果の符号'],
        rows: [
          { label: '−2³', values: ['−(2×2×2)', 'マイナス'] },
          { label: '(−2)²', values: ['(−2)×(−2)', 'プラス'] },
        ],
      },
    },
    textbook: [
      '累乗の指数とかっこの扱い',
      '指数は直前の数値またはかっこ全体にのみ作用する。また、加減より累乗を先に計算する。',
      '-a^n = -(a^n), \\quad (-a)^2 = a^2',
    ],
    hint: [
      'まず前半 $-2^3$ と後半 $(-2)^2$ を別々に正負つきの数へ直してみよう。',
      '出てきた2つの数を足し合わせると、いくつになりそうかな？',
    ],
    miniHint: '例：「かっこがないマイナスは1回だけ残り…」で書いてみよう',
    steps: ['$-2^3 = -8$', '$(-2)^2 = +4$', '合計：$-8 + 4 = -4$'],
    finalAnswerTex: '-4',
  }),

  // 3. j1_algebraic_expr
  build({
    id: 'sample_j1_algebraic_expr_kb',
    unitId: 'j1_algebraic_expr',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '文字式のきまり（省略・係数・順番）',
    badge: '中1・ステップ図解',
    problemText:
      '次の式を文字式のルールにしたがって表しなさい。\n$y \\times (-1) \\times x + 3 \\div b$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '1 を消すか残すか、x と y の順番をどうするか迷った。',
    empathy: '文字式のルールは「誰でも同じ見た目で読みやすくする約束」だよ！',
    gap: '**「数 → アルファベット順」「係数1は省略」「わり算は分数」** の3つを順に整えるだけなんだ。',
    focus: [
      ['係数 1・−1 の「1」は書かない', '$-1x$ ではなくマイナスだけ残してスッキリ書くよ。'],
      ['わり算は分数の棒にする', '$a \\div b$ は $\\frac{a}{b}$ の形に直すのが基本だよ。'],
    ],
    analogy: [
      '服装のドレスコード',
      '同じ中身でも「名札は前、番号順、余計な記号なし」と揃えておくと、あとで式が長くなっても一瞬で読めるよ。',
    ],
    visual: {
      title: '文字式を整える3ステップ',
      body: '左から1つずつルールを適用しよう。',
      diagram: {
        kind: 'step_flow',
        caption: '文字式の表記ルール',
        steps: [
          { title: '1. × を消す', detail: '数を先頭、文字はアルファベット順に並べる' },
          { title: '2. 1 を省略', detail: '−1 や +1 の「1」だけ消す（符号は残す）' },
          { title: '3. ÷ を分数に', detail: 'わる数を分母に置いてまとめる' },
        ],
      },
    },
    textbook: [
      '文字式の表し方',
      '積では乗法記号を省き、数を文字の前に書き文字はアルファベット順にする。文字の前の係数 1 や -1 の 1 は省き、商は分数で書く。',
      'a \\div b = \\frac{a}{b}',
    ],
    hint: [
      'まず前半の $y \\times (-1) \\times x$ から「×」と「1」を外してアルファベット順に並べよう。',
      '後半の $3 \\div b$ を分数にしてつなげるとどんな式になるかな？',
    ],
    miniHint: '例：「かけ算は消してアルファベット順、わり算は…」で説明してみよう',
    steps: [
      '$y \\times (-1) \\times x = -xy$',
      '$3 \\div b = \\frac{3}{b}$',
      '合わせて $-xy + \\frac{3}{b}$',
    ],
    finalAnswerTex: '-xy + \\frac{3}{b}',
  }),
  build({
    id: 'sample_j1_algebraic_expr_ta',
    unitId: 'j1_algebraic_expr',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '分子に2つの項がある分数のひき算',
    badge: '中1・比較表図解',
    problemText: '次の式を1つの分数にして簡単にしなさい。\n$\\frac{x + 2}{2} - \\frac{x - 1}{3}$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '方程式と勘違いして分母を消してしまったり、後ろの符号を間違えた。',
    empathy: '「方程式の分母払い」と「文字式の通分」が混ざるのは中1で一番多いミスだよ！',
    gap: '「＝」がない式は **勝手に分母を消せない** から通分し、**分子全体にかっこを付けて** 符号を分配するんだ。',
    focus: [
      [
        '＝ がないなら分母は残す',
        '式の計算は大きさを変えられないので、最小公倍数の分母にそろえるよ。',
      ],
      ['分子のマイナスは後ろ全部に効く', '$-(x - 1)$ のかっこを忘れないのが最大のポイントだよ。'],
    ],
    analogy: [
      'パック売りのお弁当',
      '「x − 1」は分数の棒で1パックに包装されているから、外からマイナスを引くときは中身の全品に配る必要があるよ。',
    ],
    visual: {
      title: '式の通分と方程式の分母払いを比較',
      body: '「＝」があるかどうかで最初に確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '分数の扱い方の違い',
        columns: ['「＝」の有無', '分母の処理'],
        rows: [
          { label: '文字式の計算', values: ['＝ がない', '通分して分母は残す'] },
          { label: '一次方程式', values: ['＝ がある', '両辺に掛けて分母を払う'] },
        ],
      },
    },
    textbook: [
      '分数形の一次式の減法',
      '分母の最小公倍数で通分し、各分子をかっこでくくってから分配法則で展開して文字の部分が同じ項を整理する。',
      '\\frac{A}{m} - \\frac{B}{n} = \\frac{n(A) - m(B)}{mn}',
    ],
    hint: [
      '分母 $2$ と $3$ の最小公倍数で通分し、分子はかっこ付きで書き出そう。',
      '$-2(x - 1)$ を展開したとき、定数項の符号はどうなるかな？',
    ],
    miniHint: '例：「＝がないから分母は残して、分子を…」で説明してみよう',
    steps: ['通分して $\\frac{3(x+2) - 2(x-1)}{6}$', '分子を展開：$3x + 6 - 2x + 2 = x + 8$'],
    finalAnswerTex: '\\frac{x + 8}{6}',
  }),

  // 4. j1_linear_equations
  build({
    id: 'sample_j1_linear_eq_kb',
    unitId: 'j1_linear_equations',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '小数を含む一次方程式の解き方',
    badge: '中1・天秤図解',
    problemText: '次の方程式を解きなさい。\n$0.4x - 1.2 = 0.8$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '小数のまま割り算して位を間違えた。',
    empathy: '小数は見ているだけでミスが増えるよね！最初に整数へ変身させよう。',
    gap: '**両辺のすべての項を同じ 10 倍（100 倍）** にすると、つり合いを保ったまま整数の式になるんだ。',
    focus: [
      ['全項を忘れずに10倍', '右辺や定数項まで残さず全部10倍するのが鉄則だよ。'],
      ['整数の式になったら普通に解く', 'あとは移項して係数で割るだけでスッキリ終わるよ。'],
    ],
    analogy: [
      '単位をメートルからセンチに変える',
      '「0.4m − 1.2m = 0.8m」を全部10倍の縮尺で拡大しても、つり合い自体は1ミリも変わらないよ。',
    ],
    visual: {
      title: '両辺を丸ごと10倍してもつり合う',
      body: '天秤の左右を同じ倍率に拡大するイメージだよ。',
      diagram: {
        kind: 'balance_scale',
        caption: '全項に10を掛けて小数を消す',
        leftSideTex: '0.4x - 1.2',
        rightSideTex: '0.8',
        operationNote: '両辺すべての項を 10 倍する',
      },
    },
    textbook: [
      '係数に小数を含む一次方程式',
      '等式の両辺に 10 や 100 などの同じ数を掛けて、係数を整数にしてから解く。',
      'A = B \\iff 10A = 10B',
    ],
    hint: [
      'まず左辺の $0.4x, -1.2$ と右辺の $0.8$ をすべて $10$ 倍してみよう。',
      '整数になったら $-12$ を右辺へ移項して、係数で割るとどうなるかな？',
    ],
    miniHint: '例：「両辺の全部を10倍して整数に直せば…」で書いてみよう',
    steps: ['両辺を $10$ 倍：$4x - 12 = 8$', '移項：$4x = 20$', '両辺を $4$ で割る：$x = 5$'],
    finalAnswerTex: 'x = 5',
  }),
  build({
    id: 'sample_j1_linear_eq_ta',
    unitId: 'j1_linear_equations',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '分数方程式で「整数項だけ掛け忘れ」を防ぐ',
    badge: '中1・ステップ図解',
    problemText: '次の方程式を解きなさい。\n$\\frac{x - 1}{2} + 1 = \\frac{x + 2}{3}$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '分数の項だけ6倍して、真ん中の +1 をそのまま残してしまった。',
    empathy: '「+1」は分母がないから素通りしやすいよね！テストで超狙われるポイントだよ。',
    gap: '等式の性質は **両辺丸ごと掛け算** だから、整数項の $+1$ にも必ず最小公倍数 $6$ を掛けるんだ。',
    focus: [
      ['すべての項に同じ数を掛ける', '分数かどうかに関係なく、項ごとに $6$ 倍の印を付けよう。'],
      ['分子のかっこも同時に残す', '$3(x - 1)$ のように書いてから展開すると符号ミスが消えるよ。'],
    ],
    analogy: [
      '全員に同じクーポンを配る',
      'お皿の上の全部の品物に同じ倍率をかけないと天秤が傾く。「整数のおもり」だけ飛ばしてはいけないよ。',
    ],
    visual: {
      title: '分母を払うときの安全3ステップ',
      body: '整数項にも忘れずに最小公倍数をかけよう。',
      diagram: {
        kind: 'step_flow',
        caption: '分数方程式を確実に解く手順',
        steps: [
          { title: '1. 全項に ×6 を書く', detail: '分数だけでなく +1 にも忘れず ×6 を付ける' },
          { title: '2. かっこ付きで払う', detail: '分子をかっこ付きのまま書き残して整理' },
          { title: '3. 展開・移項して解く', detail: '文字の部分が同じ項をまとめて答えを検算する' },
        ],
      },
    },
    textbook: [
      '分数を含む一次方程式',
      '分母の最小公倍数を両辺のすべての項に乗じて整数係数の方程式に変形する。',
      'm(A + B) = mA + mB',
    ],
    hint: [
      'まず左辺の $2$ つの項と右辺の項すべてに $6$ を掛けて書き並べてみよう。',
      '展開して $x$ を左辺、数を右辺にまとめると、いくつになりそうかな？',
    ],
    miniHint: '例：「分母がない整数項にも同じ数を…」で書いてみよう',
    steps: [
      '全項を $6$ 倍：$3(x - 1) + 6 = 2(x + 2)$',
      '展開：$3x - 3 + 6 = 2x + 4 \\implies 3x + 3 = 2x + 4$',
      '移項：$x = 1$',
    ],
    finalAnswerTex: 'x = 1',
  }),

  // 5. j1_eq_word_problems
  build({
    id: 'sample_j1_eq_word_kb',
    unitId: 'j1_eq_word_problems',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '個数と合計金額を文字で整理する基本',
    badge: '中1・ステップ図解',
    problemText:
      '1本 $80$ 円の鉛筆と $1$ 冊 $120$ 円のノートを合わせて $10$ 点買ったら、合計 $960$ 円でした。鉛筆を何本買いましたか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'ノートの個数をどう文字で表せばいいか止まってしまった。',
    empathy: '2つ目の数量を「合計 − x」と置ければ、文章題の半分はクリアだよ！',
    gap: '合わせて $10$ 点で片方が $x$ 本なら、**残りのノートは $(10 - x)$ 冊** と1文字だけで表せるんだ。',
    focus: [
      [
        '求めたいものを x にする',
        '鉛筆の本数を $x$ と決めると、最後に出た値がそのまま答えになるよ。',
      ],
      ['合計金額の等式を1本作る', '鉛筆代＋ノート代＝合計金額 の日本語をそのまま式に直そう。'],
    ],
    analogy: [
      '箱の中に10個あるうち x 個取り出す',
      'リンゴとミカンが全部で10個、リンゴが3個ならミカンは $10 - 3$ 個。それが文字になっても $10 - x$ で同じだよ。',
    ],
    visual: {
      title: '文章題を式に変える3ステップ',
      body: '文字は1種類だけでOKだよ。',
      diagram: {
        kind: 'step_flow',
        caption: '1元一次方程式の文章題手順',
        steps: [
          { title: '1. x と 10−x を決める', detail: '鉛筆 x 本、ノート (10−x) 冊' },
          { title: '2. 代金をたす', detail: '鉛筆代 ＋ ノート代 ＝ 合計金額' },
          { title: '3. 解いて確かめる', detail: '出た本数が 0〜10 の整数か確認' },
        ],
      },
    },
    textbook: [
      '和と合計金額の一次方程式',
      '全体の個数が定まっている2種類の数量は $x$ と $(N - x)$ で表して等式を作る。',
      'ax + b(N - x) = C',
    ],
    hint: [
      '鉛筆 $x$ 本とノート $(10 - x)$ 冊の代金をたして $960$ 円になる式を作ろう。',
      '$120(10 - x)$ を展開して $x$ について解くと、何本になりそうかな？',
    ],
    miniHint: '例：「全体から x を引けばもう片方の個数が…」で書いてみよう',
    steps: [
      '$80x + 120(10 - x) = 960$',
      '$-40x + 1200 = 960 \\implies -40x = -240$',
      '$x = 6$（本）',
    ],
    finalAnswerTex: '6\\text{本}',
  }),
  build({
    id: 'sample_j1_eq_word_ta',
    unitId: 'j1_eq_word_problems',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '追いつく問題で「何を等しいと置くか」',
    badge: '中1・比較表図解',
    problemText:
      '弟が分速 $60$ m で出発してから $5$ 分後に、兄が分速 $100$ m で追いかけます。兄は出発して何分後に追いつきますか？',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '速さと時間のどれを＝で結べばいいか迷った。',
    empathy: '「追いつく」って言葉の裏に、隠れた「＝」が潜んでいるんだよ！',
    gap: '追いついた瞬間は **2人が家から進んだ「道のり」がぴったり同じ** になるから、道のり＝道のりで式を作るんだ。',
    focus: [
      [
        '兄が歩いた時間を x 分にする',
        '先に歩いた弟の時間は、兄より $5$ 分長い $(x + 5)$ 分になるよ。',
      ],
      [
        '道のり＝速さ×時間で比べる',
        '2人ともスタート地点は同じ家なので、追いつく＝進んだ距離が一致だよ。',
      ],
    ],
    analogy: [
      'ハンデありの徒競走',
      '先に5分走った弟を兄が追いかける。スタートラインから同じ距離に並んだ瞬間がゴールだよ。',
    ],
    visual: {
      title: '弟と兄の条件を表で整理',
      body: '時間と速さの掛け算（道のり）を＝でつなごう。',
      diagram: {
        kind: 'compare_table',
        caption: '追いつくまでの2人の表',
        columns: ['弟（先に出発）', '兄（あとから）'],
        rows: [
          { label: '速さ', values: ['分速 60 m', '分速 100 m'] },
          { label: '進んだ時間', values: ['(x + 5) 分', 'x 分'] },
        ],
      },
    },
    textbook: [
      '速さ・時間・道のりの方程式',
      '同じ地点から出発して追いつく場合、両者の進んだ道のりが等しいという関係式を立てる。',
      'v_1(x + t) = v_2 x',
    ],
    hint: [
      '弟の道のり $60(x + 5)$ と兄の道のり $100x$ を「＝」でつないでみよう。',
      '展開して移項すると、兄が追いつくまでの時間 $x$ は何分になりそうかな？',
    ],
    miniHint: '例：「追いつく瞬間は2人の進んだ距離が…」で説明してみよう',
    steps: ['$60(x + 5) = 100x$', '$60x + 300 = 100x \\implies 40x = 300$', '$x = 7.5$（分後）'],
    finalAnswerTex: '7.5\\text{分後}',
  }),

  // 6. j1_proportion
  build({
    id: 'sample_j1_proportion_kb',
    unitId: 'j1_proportion',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '1組の座標から比例の式を求める',
    badge: '中1・ステップ図解',
    problemText:
      '$y$ は $x$ に比例し、$x = 3$ のとき $y = -12$ です。$y$ を $x$ の式で表しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '代入したあと a を出す向きを逆にしてしまった。',
    empathy: '比例は形が $y = ax$ に固定だから、$a$ さえ出せばゴールだよ！',
    gap: 'まず **$y = ax$ の骨組みを置いてから** わかっている $(x, y)$ を代入すると、わり算の向きを間違えないんだ。',
    focus: [
      ['まず y = ax と書く', 'いきなり暗算で割らず、文字の式に数をはめ込む癖を付けよう。'],
      ['a は符号つきで求める', '$y$ がマイナスで $x$ がプラスなら、比例定数 $a$ もマイナスだよ。'],
    ],
    analogy: [
      '空欄のある名札を埋める',
      '比例のカードには最初から $y = [?]x$ と印字されている。わかった $x, y$ を入れれば空欄が自動で埋まるよ。',
    ],
    visual: {
      title: '比例の式を作る3ステップ',
      body: '「式に代入 → a を出す → 式に書き直す」の順だよ。',
      diagram: {
        kind: 'step_flow',
        caption: '比例定数 a の求め方',
        steps: [
          { title: '1. y = ax を置く', detail: '比例の基本形を先に書く' },
          { title: '2. (x, y) を代入', detail: 'わかった x, y を入れて a を解く' },
          { title: '3. 式に仕上げる', detail: '求めた a を y = ax に戻す' },
        ],
      },
    },
    textbook: [
      '比例の式の決定',
      '$y = ax$ に与えられた $x, y$ の組を代入して比例定数 $a$ を求め、$y = ax$ の形で答える。',
      'a = \\frac{y}{x} \\quad (x \\neq 0)',
    ],
    hint: [
      '$y = ax$ に $x = 3, y = -12$ を入れてみよう。',
      '両辺を $3$ で割った $a$ を $y = ax$ に戻すとどんな式になるかな？',
    ],
    miniHint: '例：「y = ax に組を代入して a を出して…」で書いてみよう',
    steps: ['$-12 = 3a \\implies a = -4$', '式に戻す：$y = -4x$'],
    finalAnswerTex: 'y = -4x',
  }),
  build({
    id: 'sample_j1_proportion_ta',
    unitId: 'j1_proportion',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '点Pが直線の上にあるか式で判定する',
    badge: '中1・座標グラフ図解',
    problemText: '点 $P(-2, 6)$ は、比例 $y = -3x$ のグラフの上にありますか？理由も説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'グラフを描かないと判定できないと思っていた。',
    empathy: '座標を全部方眼紙に打たなくても、式に聞くだけで1秒判定できるんだよ！',
    gap: '「グラフ上の点」とは **その $(x, y)$ を代入したときに左辺と右辺がぴったり一致する点** のことなんだ。',
    focus: [
      [
        '左辺 y と右辺 −3x を別計算',
        '両方が同じ数になったら「グラフ上にある」、違ったら「ない」だよ。',
      ],
      ['負×負の符号に注意', '$-3 \\times (-2)$ の符号チェックを忘れずに！'],
    ],
    analogy: [
      '合言葉チェック',
      '式は直線の会員ルール。座標 $(x, y)$ を入れて左右が同じ値なら「合格（乗っている）」だよ。',
    ],
    visual: {
      title: 'y = −3x のグラフの傾きイメージ',
      body: '右へ1進むと下に3下がる右下がりの直線だよ。',
      diagram: {
        kind: 'coordinate_plane',
        caption: '原点を通る右下がりの直線',
        slope: -3,
        intercept: 0,
        highlightPoints: [
          { x: 0, y: 0, label: '原点(0,0)' },
          { x: 1, y: -3, label: '(1,-3)' },
        ],
      },
    },
    textbook: [
      'グラフ上の点の条件',
      '点 $(p, q)$ が関数 $y = ax$ のグラフ上にあることと、$q = ap$ が成り立つことは同じ意味である。',
      'q = ap',
    ],
    hint: [
      '右辺 $-3x$ の $x$ に $-2$ を代入して、いくつか計算してみよう。',
      '出た値が左辺の $y$ 座標 $6$ と一致しているかな？',
    ],
    miniHint: '例：「x を代入した y が座標と同じなら…」で説明してみよう',
    steps: [
      '$x = -2$ を右辺に代入：$-3 \\times (-2) = 6$',
      '左辺の $y = 6$ と一致するのでグラフ上にある',
    ],
    finalAnswerTex: '\\text{ある（右辺}=6\\text{ で一致）}',
  }),

  // 7. j1_inverse_prop
  build({
    id: 'sample_j1_inverse_prop_kb',
    unitId: 'j1_inverse_prop',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '反比例の式は「x × y ＝ 一定」で一発',
    badge: '中1・ステップ図解',
    problemText:
      '$y$ は $x$ に反比例し、$x = 4$ のとき $y = -3$ です。$y$ を $x$ の式で表しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '比例と同じように y ÷ x をして間違えてしまった。',
    empathy: '比例は「割り算」、反比例は「掛け算」で $a$ が出るって対比すると忘れないよ！',
    gap: '反比例 $y = \\frac{a}{x}$ は両辺に $x$ を掛けると **$xy = a$** になるから、2つの数を掛けるだけで $a$ が決まるんだ。',
    focus: [
      ['比例定数 a ＝ x × y', '反比例ではペアの掛け算がどの点でも同じ数になるよ。'],
      ['最後に y = a/x の形へ戻す', '$a$ だけ出して終わらず、関数の式で答えよう。'],
    ],
    analogy: [
      '面積が決まった長方形',
      '縦と横を掛けるとずっと同じ面積（$a$）になる。縦が2倍なら横は半分になる、それが反比例だよ。',
    ],
    visual: {
      title: '反比例の式を求める2ステップ',
      body: '「掛けて a → 分数の式へ戻す」だけ！',
      diagram: {
        kind: 'step_flow',
        caption: '反比例の式の求め方',
        steps: [
          { title: '1. xy = a で掛ける', detail: 'x と y のペアを符号ごと掛け算する' },
          { title: '2. y = a/x に戻す', detail: '出た a を分子に置き、マイナスは前に出す' },
        ],
      },
    },
    textbook: [
      '反比例の式の決定',
      '$y = \\frac{a}{x}$ のとき常に $xy = a$ が成り立つ。1組の $(x, y)$ の積から比例定数 $a$ を求める。',
      'a = xy,\\quad y = \\frac{a}{x} \\quad (a, x \\neq 0)',
    ],
    hint: [
      'まず $x = 4$ と $y = -3$ を掛け算して比例定数 $a$ を出してみよう。',
      '出た数を $y = \\frac{a}{x}$ の分子に置くとどんな式になるかな？',
    ],
    miniHint: '例：「反比例は x と y を掛けるといつでも…」で書いてみよう',
    steps: ['$a = 4 \\times (-3) = -12$', '式に戻す：$y = -\\frac{12}{x}$'],
    finalAnswerTex: 'y = -\\frac{12}{x}',
  }),
  build({
    id: 'sample_j1_inverse_prop_ta',
    unitId: 'j1_inverse_prop',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '反比例の「整数座標の点」をすべて数える',
    badge: '中1・比較表図解',
    problemText:
      '反比例 $y = \\frac{6}{x}$ のグラフ上の点で、$x$ 座標と $y$ 座標がともに整数になる点は何個ありますか？',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'x がプラスの組だけ数えて終わってしまった。',
    empathy: '「マイナス側にも双曲線がある」ことを思い出せるかが勝負のわかれ目だよ！',
    gap: '$xy = 6$ を満たす整数の組は、**正の約数ペアだけでなく負の約数ペアも同じだけある** んだ。',
    focus: [
      [
        'x は 6 の約数（＋も−も）',
        'まずは $6$ を割り切る正の整数を書き出して、それをマイナスにも広げよう。',
      ],
      [
        '座標は必ず (x, y) のペアで数える',
        '負×負でも $+6$ になるから、左下（負どうしの側）にも同じだけ点があるよ。',
      ],
    ],
    analogy: [
      '鏡写しのもう1本の曲線',
      '右上（プラス側）にある曲線と点対称に、左下（マイナス側）にもまったく同じ形が並んでいるよ。',
    ],
    visual: {
      title: '正の約数と負の約数をペアで確認',
      body: '両方合わせて漏れなく数えよう。',
      diagram: {
        kind: 'compare_table',
        caption: '積が 6 になる整数の符号パターン',
        columns: ['x の候補', '点の場所'],
        rows: [
          { label: '正の約数', values: ['（＋, ＋）の組', '右上（x > 0, y > 0）'] },
          { label: '負の約数', values: ['（−, −）の組', '左下（x < 0, y < 0）'] },
        ],
      },
    },
    textbook: [
      '双曲線上の整数の座標を持つ点',
      '$y = \\frac{a}{x}$ 上で $x, y$ が整数となる点は、$x$ が $a$ の正および負の約数であるときに限られる。',
      'xy = a \\implies x \\text{ は } a \\text{ の正・負の約数}',
    ],
    hint: [
      'まず $6$ を割り切る正の整数を全部挙げて個数を数えよう。',
      '負の約数も同じ個数だけあるから、合計すると何個になりそうかな？',
    ],
    miniHint: '例：「負の約数どうしを掛けてもプラスだから…」で説明してみよう',
    steps: ['正の約数は 4 個、負の約数も 4 個', '合計：$4 + 4 = 8$（個）'],
    finalAnswerTex: '8\\text{個}',
  }),

  // 8. j1_plane_geometry
  build({
    id: 'sample_j1_plane_geometry_kb',
    unitId: 'j1_plane_geometry',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'おうぎ形の面積を「円×割合」で求める',
    badge: '中1・ステップ図解',
    problemText: '半径 $6$ cm、中心角 $60^\\circ$ のおうぎ形の面積を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '弧の長さの公式と混ざって 2πr を使ってしまった。',
    empathy: '「長さ」は直径、「面積」は半径×半径！ここを分ければバッチリだよ。',
    gap: '円全体の面積に、ピザの取り分 **$\\frac{\\text{中心角}}{360}$** を掛けるだけでおうぎ形の面積になるんだ。',
    focus: [
      ['まず円全体の面積を出す', '面積は $\\pi r^2$。単位が cm² になるから半径を2回掛けるよ。'],
      ['割合を先に約分する', '$\\frac{60}{360}$ を小さくしてから掛けると暗算でできるよ。'],
    ],
    analogy: [
      'ホールケーキを等分して1切れ取る',
      '360° のホールケーキを 60° ずつ切るとちょうど 6 等分。だから面積もケーキ丸ごとの $\\frac{1}{6}$ だよ。',
    ],
    visual: {
      title: 'おうぎ形の面積を求める3ステップ',
      body: '「割合を約分」すると計算がとても楽になるよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'おうぎ形の面積計算',
        steps: [
          { title: '1. 円の面積', detail: 'π × 半径² で全体を出す' },
          { title: '2. 中心角の割合', detail: '中心角 ÷ 360 を約分する' },
          { title: '3. 掛け合わせる', detail: '全体の面積に割合を掛けて単位を添える' },
        ],
      },
    },
    textbook: [
      'おうぎ形の面積',
      '半径 $r$、中心角 $a^\\circ$ のおうぎ形の面積 $S$ は、円の面積 $\\pi r^2$ に $\\frac{a}{360}$ を乗じて求める。',
      'S = \\pi r^2 \\times \\frac{a}{360}',
    ],
    hint: [
      '半径 $6$ cm の円全体の面積と、$\\frac{60}{360}$ を約分した分数を出そう。',
      '2つを掛け合わせると何 $\\pi$ cm² になりそうかな？',
    ],
    miniHint: '例：「円の面積に 中心角÷360 の割合を…」で書いてみよう',
    steps: [
      '円の面積：$6^2 \\pi = 36\\pi$',
      '割合：$\\frac{60}{360} = \\frac{1}{6}$',
      '$36\\pi \\times \\frac{1}{6} = 6\\pi$（cm²）',
    ],
    finalAnswerTex: '6\\pi\\text{ cm}^2',
  }),
  build({
    id: 'sample_j1_plane_geometry_ta',
    unitId: 'j1_plane_geometry',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '中心角が分からないおうぎ形の面積のショートカット',
    badge: '中1・比較表図解',
    problemText:
      '半径 $8$ cm、弧の長さ $3\\pi$ cm のおうぎ形の面積を、中心角を出さずに求める方法を説明して解きなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '弧の長さから中心角を逆算しようとして途中で複雑になった。',
    empathy: '中心角なしで一発で出せる公式、知っているだけでテストが超速くなるよ！',
    gap: 'おうぎ形を細長く切って並べると三角形とそっくりになるから、**$S = \\frac{1}{2}lr$（弧×半径÷2）** が成り立つんだ。',
    focus: [
      [
        '弧＝底辺、半径＝高さ と見る',
        'ピザを細かく割って交互に並べると、三角形と同じ面積式にたどり着くよ。',
      ],
      [
        '中心角が書かれていない合図',
        '「半径」と「弧の長さ」だけ分かっているときは、迷わずこの式を使おう。',
      ],
    ],
    analogy: [
      'カーブした帯をほどいて三角形にする',
      'おうぎ形の弧が底辺、半径がそのまま高さになった三角形だと思うと、なぜ $\\frac{1}{2}$ が付くのか納得できるよ。',
    ],
    visual: {
      title: '2つの面積公式の使い分け',
      body: '問題文にどのヒントがあるかで選ぼう。',
      diagram: {
        kind: 'compare_table',
        caption: 'おうぎ形面積の2公式',
        columns: ['わかっている情報', '使う式'],
        rows: [
          { label: '中心角がある', values: ['半径 r・中心角 a°', 'πr² × a/360'] },
          { label: '弧の長さがある', values: ['半径 r・弧 l', '1/2 × l × r'] },
        ],
      },
    },
    textbook: [
      '弧と半径を用いたおうぎ形の面積',
      '$l = 2\\pi r \\cdot \\frac{a}{360}$ を面積式に代入すると、中心角 $a$ が約分されて消え $S = \\frac{1}{2}lr$ を得る。',
      'S = \\frac{1}{2}lr',
    ],
    hint: [
      '弧の長さ $l = 3\\pi$ と半径 $r = 8$ を三角形の面積のように $\\frac{1}{2}lr$ に入れよう。',
      '約分して掛けると何 $\\pi$ cm² になりそうかな？',
    ],
    miniHint: '例：「弧を底辺、半径を高さとみなすと…」で書いてみよう',
    steps: ['$S = \\frac{1}{2} \\times 3\\pi \\times 8$', '約分して $12\\pi$（cm²）'],
    finalAnswerTex: '12\\pi\\text{ cm}^2',
  }),

  // 9. j1_solid_geometry
  build({
    id: 'sample_j1_solid_geometry_kb',
    unitId: 'j1_solid_geometry',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '円すいの体積は「底面積×高さ÷3」',
    badge: '中1・ステップ図解',
    problemText: '底面の半径が $3$ cm、高さが $5$ cm の円すいの体積を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '最後に ÷3 を忘れたり、底面積に 2πr を使ってしまった。',
    empathy: '「柱の3分の1」の ÷3 を最初に書いておけば忘れ知らずだよ！',
    gap: 'すいの体積は **$\\frac{1}{3} \\times \\text{底面積} \\times \\text{高さ}$**。円柱を求めてから 3 等分するイメージなんだ。',
    focus: [
      [
        '底面積は円の面積 πr²',
        '半径 $3$ を2回掛けて $9\\pi$ にするよ（$2 \\times 3$ ではないよ）。',
      ],
      [
        '最初に 1/3 を置いておく',
        '式の先頭に $\\frac{1}{3}$ を書くと、掛け忘れも防げて約分もしやすいよ。',
      ],
    ],
    analogy: [
      '同じ底と高さのコップ3杯ぶん',
      '円すいの容器に水を入れて同じ底・高さの円柱コップに注ぐと、ちょうど3杯で満タンになるよ。',
    ],
    visual: {
      title: '円すいの体積を求める3ステップ',
      body: '「1/3 → 底面積 → 高さ」の順で式を作ろう。',
      diagram: {
        kind: 'step_flow',
        caption: '円すい体積の計算手順',
        steps: [
          { title: '1. 底面の面積', detail: '半径² × π で円の面積を出す' },
          { title: '2. 高さを掛ける', detail: '円柱ぶんの体積をイメージする' },
          { title: '3. 1/3 を掛ける', detail: 'とがった形なので最後に 3 で割る' },
        ],
      },
    },
    textbook: [
      'すいの体積',
      '底面積 $S$、高さ $h$ の角すい・円すいの体積 $V$ は $V = \\frac{1}{3}Sh$ で求められる。',
      'V = \\frac{1}{3} \\pi r^2 h',
    ],
    hint: [
      'まず底面の円の面積（$3^2 \\pi$）を求めてみよう。',
      'それに高さ $5$ と $\\frac{1}{3}$ を掛けると何 $\\pi$ cm³ になるかな？',
    ],
    miniHint: '例：「とがった形は同じ円柱のちょうど…」で書いてみよう',
    steps: [
      '底面積：$3^2 \\pi = 9\\pi$',
      '体積：$\\frac{1}{3} \\times 9\\pi \\times 5 = 15\\pi$（cm³）',
    ],
    finalAnswerTex: '15\\pi\\text{ cm}^3',
  }),
  build({
    id: 'sample_j1_solid_geometry_ta',
    unitId: 'j1_solid_geometry',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '円すいの展開図で「側面積＝母線×半径×π」な理由',
    badge: '中1・比較表図解',
    problemText: '母線が $10$ cm、底面の半径が $4$ cm の円すいの側面積を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '側面の中心角が書いていなくて展開図から止まった。',
    empathy: '展開図の「くっつく辺の長さ」に気づけば、中心角なしで秒殺できるよ！',
    gap: '側面のおうぎ形の **弧の長さ ＝ 底面の円周** になるから、中心角が約分されて **母線 × 半径 × $\\pi$** になるんだ。',
    focus: [
      [
        '組み立てるとぴったり合う2本線',
        '側面のおうぎ形の弧は、底面の円周とぐるっと縫い合わされるよ。',
      ],
      ['中心角いらずの裏ワザ公式', '側面積は $\\pi R r$（$R$＝母線、$r$＝底面半径）で一瞬だよ。'],
    ],
    analogy: [
      '円すいの帽子を開いたときののりしろ',
      '円周の長さがそのまま扇のふちの長さになるから、半径と母線を掛けるだけで面積まで届いちゃうんだ。',
    ],
    visual: {
      title: '円すいの側面と底面の対応',
      body: '「母線＝おうぎ形の半径」に置き換えて整理しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '組み立てる前後で等しい部分',
        columns: ['立体のとき', '展開図の側面'],
        rows: [
          { label: '側面の半径', values: ['母線 R', 'おうぎ形の半径 R'] },
          { label: 'ふちの長さ', values: ['底面の円周 2πr', 'おうぎ形の弧 l'] },
        ],
      },
    },
    textbook: [
      '円すいの側面積',
      '$S = \\frac{1}{2}lR = \\frac{1}{2}(2\\pi r)R = \\pi Rr$（$R$: 母線, $r$: 底面半径）。',
      'S_{\\text{側}} = \\pi R r',
    ],
    hint: [
      '側面のおうぎ形の弧が底面の円周と同じ長さになることを確認しよう。',
      '公式 $\\pi \\times \\text{母線} \\times \\text{底面半径}$ に当てはめると何 $\\pi$ cm² かな？',
    ],
    miniHint: '例：「展開図の弧が底面の円周と同じだから…」で書いてみよう',
    steps: [
      '側面積 $= \\pi \\times \\text{母線} \\times \\text{底面半径} = \\pi \\times 10 \\times 4$',
      '$40\\pi$（cm²）',
    ],
    finalAnswerTex: '40\\pi\\text{ cm}^2',
  }),

  // 10. j1_data_basic
  build({
    id: 'sample_j1_data_basic_kb',
    unitId: 'j1_data_basic',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '偶数個のデータの中央値の求め方',
    badge: '中1・ステップ図解',
    problemText: '次の 6 個のデータの中央値を求めなさい。\n$8,\\; 3,\\; 10,\\; 5,\\; 12,\\; 6$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '並べ替えずに真ん中を見たり、2つのうち片方を選んでしまった。',
    empathy: 'データの個数が偶数のときは「ど真ん中が2人」になるんだよね！',
    gap: 'まず **小さい順に並べ替え** て、真ん中にある **2つの値の平均** を取るのが中央値のルールだよ。',
    focus: [
      ['必ず小さい順に並べる', '元の問題文の並びはバラバラなことがほとんどだから要注意！'],
      ['偶数個なら真ん中2つの平均', '6個なら3番目と4番目を足して2で割った値が中央値だよ。'],
    ],
    analogy: [
      '背の順で並んで真ん中の2人の間',
      '6人一列だと1人だけの真ん中がいない。だから3番目と4番目のちょうど中間をみんなの代表にするよ。',
    ],
    visual: {
      title: '中央値を出す3ステップ',
      body: '並べ替えさえ忘れなければ超シンプル！',
      diagram: {
        kind: 'step_flow',
        caption: '偶数個の中央値の手順',
        steps: [
          { title: '1. 小さい順に整列', detail: 'データの漏れがないよう印を付けながら並べる' },
          { title: '2. 中央2つを選ぶ', detail: '6個なら3番目と4番目' },
          { title: '3. 2つの平均を取る', detail: '(小さい方＋大きい方) ÷ 2' },
        ],
      },
    },
    textbook: [
      '中央値（メジアン）',
      '資料を大きさの順に並べたときの中央の値。資料数が偶数の場合は中央の2値の平均値とする。',
      '\\text{中央値} = \\frac{x_{n/2} + x_{n/2+1}}{2}',
    ],
    hint: [
      'まず 6 個の数を小さい順に並べ替えて、3番目と4番目の数を見つけよう。',
      'その 2 つの数を足して $2$ で割ると、いくつになりそうかな？',
    ],
    miniHint: '例：「小さい順に並べて、偶数個だから…」で説明してみよう',
    steps: [
      '小さい順：$3, 5, 6, 8, 10, 12$',
      '3番目 $6$ と 4番目 $8$ の平均：$(6 + 8) \\div 2 = 7$',
    ],
    finalAnswerTex: '7',
  }),
  build({
    id: 'sample_j1_data_basic_ta',
    unitId: 'j1_data_basic',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '人数が違う組は「度数」でなく「相対度数」で比べる',
    badge: '中1・比較表図解',
    problemText:
      'A組（$40$ 人中 $8$ 人）とB組（$25$ 人中 $6$ 人）で、記録を満たした人の割合が高いのはどちらの組ですか？',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '人数が多い A 組の方が 8 人で多いから高いと答えてしまった。',
    empathy: '母数（全体の人数）が違うのに人数だけで比べちゃうのは日常でもよくある罠だよ！',
    gap: '全体の人数が違う集団どうしを公平に比べるには、**度数 ÷ 合計 の「相対度数（割合）」** にそろえるんだ。',
    focus: [
      ['絶対人数で比べると不公平', '分母が大きい組の方が人数自体は多くなりやすいよ。'],
      ['小数で同じ土俵に乗せる', 'どちらも「全体 $1$ のうちいくつか」に直せば一目で比較できるよ。'],
    ],
    analogy: [
      'シュートの成功数 vs 成功率',
      '10本中8本決めた人と、100本中10本決めた人。本数ではなく「決めた割合」で見ないと本当の上手さはわからないよね。',
    ],
    visual: {
      title: 'A組とB組の比較表',
      body: '人数と割合の違いを並べて確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '全体人数が異なる組の比較軸',
        columns: ['A組（40人）', 'B組（25人）'],
        rows: [
          { label: '度数（人数）', values: ['8人', '6人'] },
          { label: '相対度数の式', values: ['8 ÷ 40', '6 ÷ 25'] },
        ],
      },
    },
    textbook: [
      '相対度数',
      '各階級の度数を全体の度数で割った値。総数の異なる複数のデータ群の分布を比較するときに用いる。',
      '\\text{相対度数} = \\frac{\\text{階級の度数}}{\\text{度数の合計}}',
    ],
    hint: [
      'A組は $8 \\div 40$、B組は $6 \\div 25$ をそれぞれ小数に直してみよう。',
      '2つの小数を比べると、どちらの組の方が割合が大きくなりそうかな？',
    ],
    miniHint: '例：「全体の人数が違うから、割合にそろえて…」で書いてみよう',
    steps: ['A組：$8 \\div 40 = 0.20$', 'B組：$6 \\div 25 = 0.24$', 'よって B組の方が高い'],
    finalAnswerTex: '\\text{B組（}0.24 > 0.20\\text{）}',
  }),

  // 11. j1_prime_factors
  build({
    id: 'sample_j1_prime_factors_kb',
    unitId: 'j1_prime_factors',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '素因数分解をすだれ算で進める基本',
    badge: '中1・ステップ図解',
    problemText: '$36$ を素因数分解しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '途中で 4 や 6 などの合成数で割ってしまい、素数だけにならなかった。',
    empathy: 'すだれ算で「小さい素数だけ使う」と決めれば絶対に迷わないよ！',
    gap: '$4$ や $6$ で割らず、**$2, 3, 5, 7\\dots$ の素数だけで下へ割り進めて、最後に指数でまとめる** んだ。',
    focus: [
      ['必ず素数で割る', '合成数の $4$ や $9$ で割ってしまうと分解が終わっていないよ。'],
      ['最後に小さい順＋指数にする', '$2$ が何個、$3$ が何個か数えて右上にまとめるよ。'],
    ],
    analogy: [
      'レゴを一番小さいブロックまで分解',
      '2個くっついたパーツのまま止めずに、1とその数自身以外で割り切れない基本ブロック（素数）になるまでばらすイメージだよ。',
    ],
    visual: {
      title: '素因数分解の3ステップ',
      body: '「割り切れなくなるまで素数で割る」のが合言葉。',
      diagram: {
        kind: 'step_flow',
        caption: 'すだれ算の手順',
        steps: [
          { title: '1. 2で割れなくなるまで', detail: '偶数ならまず 2 で次々割る' },
          { title: '2. 次に 3, 5… で割る', detail: '最後の商が素数になったらストップ' },
          { title: '3. 指数でまとめる', detail: '外側の素数をすべて掛ける形にする' },
        ],
      },
    },
    textbook: [
      '素因数分解',
      '自然数を素数だけの積の形で表すこと。同じ素因数の積は累乗の指数を用いて整理する。',
      'a \\times a \\times b \\times b = a^2 \\times b^2',
    ],
    hint: [
      'まず $36$ を $2$ で何回割れるか試してみよう。',
      '残った数を素数で最後まで割り切ると、$2$ と $3$ がそれぞれ何個そろうかな？',
    ],
    miniHint: '例：「4や6じゃなく小さい素数で割り切れるまで…」で書いてみよう',
    steps: ['$36 \\div 2 = 18,\\; 18 \\div 2 = 9$', '$9 \\div 3 = 3$', '$2^2 \\times 3^2$'],
    finalAnswerTex: '2^2 \\times 3^2',
  }),
  build({
    id: 'sample_j1_prime_factors_ta',
    unitId: 'j1_prime_factors',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'ある自然数を掛けて「何かの2乗」にする問題',
    badge: '中1・比較表図解',
    problemText:
      '$18$ にできるだけ小さい自然数 $a$ を掛けて、ある整数の $2$ 乗になるようにしたい。$a$ の値を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '1倍、2倍、3倍と闇雲に試していた。',
    empathy: '順番に試す前に「素数のパーツがペアか？」を見ると一発で抜けてる1個が見えるよ！',
    gap: '整数の2乗になる数とは **素因数分解したとき、すべての指数が偶数（ペア）になっている数** なんだ。',
    focus: [
      [
        'まず元の数を素因数分解',
        'パーツが何個ずつあるか並べてみると、足りないパーツが光って見えるよ。',
      ],
      [
        '奇数個の素数に1個ずつ足す',
        'ペアを作れなかった素数だけ掛ければ、最小の数で2乗が完成するよ。',
      ],
    ],
    analogy: [
      '靴下のペアづくり',
      '白い靴下が2足（1ペア）あるけど、黒い靴下だけ1枚しかない。もう1枚だけ黒を買えば全部ペアで揃うよね。',
    ],
    visual: {
      title: '指数が偶数か奇数かをチェック',
      body: '奇数になっている素数をペアにしてあげよう。',
      diagram: {
        kind: 'compare_table',
        caption: '平方数（整数の2乗）の条件',
        columns: ['素数の個数', '必要な操作'],
        rows: [
          { label: '指数が偶数', values: ['ペア完成', 'そのままOK'] },
          { label: '指数が奇数', values: ['1個あまる', '同じ素数を1個足す'] },
        ],
      },
    },
    textbook: [
      '素因数分解と平方数',
      '自然数 $N$ が平方数になるのは、素因数分解したときの各素因数の指数がすべて偶数であること。',
      'N = p_1^{2k_1} p_2^{2k_2} \\cdots',
    ],
    hint: [
      'まず $18$ を素因数分解して、各素数が何個ずつ入っているか見てみよう。',
      'ペアが足りていない（1個しかない）素数はどれかな？',
    ],
    miniHint: '例：「2乗になるには全部の素数をペアにするから…」で書いてみよう',
    steps: [
      '$18 = 2 \\times 3^2$',
      '$2$ だけ1個（奇数）なので $a = 2$ を掛ける（$18 \\times 2 = 36 = 6^2$）',
    ],
    finalAnswerTex: '2',
  }),
];
