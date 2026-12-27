import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Remaining 11 junior-high math units so math covers 29/29 (100%) of the curriculum DAG.
 */
export const MATH_LIBRARY_EXTRA_SEED: readonly SampleProblemSeed[] = [
  // 中1 (4)
  {
    id: 'sample_j1_signed_mul_div',
    subjectId: 'math',
    unitId: 'j1_signed_mul_div',
    title: '(-3)² と -3² の違いはなぜ？',
    badge: '中1・比較表図解',
    problemText: '次の2つの計算の結果が違う理由を説明して計算しなさい。\n$(-3)^2$ と $-3^2$',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'どちらも同じ 9 になると思ったのに、片方だけマイナスだった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_signed_mul_div',
      misconceptionDiagnosis: {
        empathyMessage:
          '見た目がそっくりなのに符号が違うから、誰もが最初に引っかかるポイントだよ！',
        gapSummary:
          '「2乗（右上のかけ算マーク）」が、マイナスごと包むのか、数字だけに効くのかの範囲の違いを見よう。',
      },
      keyFocusPoints: [
        {
          title: '指数は「すぐ左のまとまり」を2回かける',
          explanation:
            'かっこがあれば「かっこ全体」、なければ「数字だけ」が2回かけられる対象になるよ。',
        },
        {
          title: 'マイナスの個数で符号が決まる',
          explanation:
            '負の数を偶数個かけるとプラス、奇数個（先頭に残る1個）だけならマイナスのままになるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ラッピングの箱ごとコピーするか、中身だけコピーするか',
          body: 'マイナス記号を赤いシールだと思うと、**かっこで箱に入れたもの**を2回コピーすればシールも2枚になるよね。でも箱がなければ、外に置いたシールは1枚のまま数字だけ2回コピーされるイメージだよ。',
        },
        visual: {
          title: '2乗が効く範囲を表で比較',
          body: '「何が2回くり返されるか」を横に並べて見てみよう。',
          diagram: {
            kind: 'compare_table',
            caption: 'かっこの有無による2乗の範囲のちがい',
            columns: ['(-3)²（かっこあり）', '-3²（かっこなし）'],
            rows: [
              { label: '2乗の相手', values: ['かっこ全体 (-3)', '数字の 3 だけ'] },
              { label: '分解した形', values: ['(-3) × (-3)', '-(3 × 3)'] },
              { label: 'マイナスの数', values: ['2個（偶数）', '1個（奇数）'] },
            ],
          },
        },
        textbook: {
          title: '累乗と符号のきまり',
          body: '指数 $n$ は直前の数またはかっこ全体にだけ作用する。$(-a)^2 = (-a) \\times (-a)$、$-a^2 = -(a \\times a)$ として区別するよ。',
          formulaTex: '(-a)^2 = a^2,\\quad -a^2 = -(a^2)',
        },
      },
      nextStepHint: {
        firstAction: '2つの式をそれぞれ「$2$ をつけないかけ算の形」に書き開いてみよう。',
        checkQuestion: '書き開いたそれぞれの式で、マイナス記号は全部で何個並んでいるかな？',
      },
      miniTeacherPromptHint: '例：「右上の2は、すぐ左の…」でかっこ有無の違いを言ってみよう',
      answerPath: {
        steps: [
          '$(-3)^2 = (-3) \\times (-3) = 9$（マイナスが2個なので正）',
          '$-3^2 = -(3 \\times 3) = -9$（マイナスが先頭に1個だけ残る）',
        ],
        finalAnswerTex: '(-3)^2 = 9,\\; -3^2 = -9',
      },
    },
  },
  {
    id: 'sample_j1_inverse_prop',
    subjectId: 'math',
    unitId: 'j1_inverse_prop',
    title: '反比例のグラフはなぜ原点を通らない？',
    badge: '中1・比較表図解',
    problemText:
      '反比例 $y = \\frac{12}{x}$ の特徴を説明し、$x = 0$ の点がグラフにない理由を考えなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '比例みたいに原点を通ってまっすぐになるのかと思ってしまった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_inverse_prop',
      misconceptionDiagnosis: {
        empathyMessage: '比例のグラフと比べようとしたのがとてもいい視点だよ！',
        gapSummary:
          '反比例は「$x$ と $y$ の積が一定」という仕組みなので、$0$ をかけたときの性質がカギになるよ。',
      },
      keyFocusPoints: [
        {
          title: 'かけ算すると常に同じ数になる',
          explanation:
            '反比例 $y = \\frac{a}{x}$ は両辺に $x$ をかけると $xy = a$ というペアの関係を表しているよ。',
        },
        {
          title: '分母が 0 になる数は存在しない',
          explanation:
            '数学では $0$ で割ることはできないので、$x = 0$ に対応する $y$ は決められないんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '面積 12 の長方形をみんなで形変え',
          body: '面積 $12$ の長方形で「横の長さ $x$」をすごく細くしていくと、「縦 $y$」はどんどん高くなるよね。でも横がぴったり $0$ になったら面積も $0$ になってしまい、$12$ には絶対ならないんだ。',
        },
        visual: {
          title: '比例と反比例の違いを比較',
          body: '「比（商）」が一定なのか「積」が一定なのかで形が大きく変わるよ。',
          diagram: {
            kind: 'compare_table',
            caption: '比例と反比例の性質くらべ',
            columns: ['比例 y = ax', '反比例 y = a/x'],
            rows: [
              { label: '一定になるもの', values: ['y ÷ x = a (x ≠ 0)', 'x × y = a'] },
              {
                label: 'x = 0 のとき',
                values: ['y = 0（原点を通る）', '0 で割れない（通らない）'],
              },
              { label: 'グラフの形', values: ['1本の直線', '2本の曲線（双曲線）'] },
            ],
          },
        },
        textbook: {
          title: '反比例の性質と双曲線',
          body: '定数 $a \\neq 0$ に対し $y = \\frac{a}{x}$（つまり $xy = a$）を反比例といい、$x = 0$ のときは $y$ の値が決まらないためグラフは軸に近づきつつも交わらない。',
          formulaTex: 'y = \\frac{a}{x} \\iff xy = a \\quad (a \\neq 0)',
        },
      },
      nextStepHint: {
        firstAction: '式 $xy = 12$ に $x = 0$ を入れたらどんな式になるか書いてみよう。',
        checkQuestion: '$0$ に何かをかけて $12$ にできる数は見つかるかな？',
      },
      miniTeacherPromptHint: '例：「横と縦をかけて12にしたいのに、横が0だと…」と説明してみよう',
      answerPath: {
        steps: [
          '$y = \\frac{12}{x}$ は $xy = 12$ と同じ関係であり、$x = 0$ のとき $0 \\times y = 12$ を満たす数がない（0で割れない）',
          'よって $x$ 軸・$y$ 軸と交わらず、座標平面の右上と左下にわかれた2本の双曲線になる',
        ],
        finalAnswerTex: '\\text{0で割れず } xy=12 \\text{ が成り立たないため}',
      },
    },
  },
  {
    id: 'sample_j1_solid_geometry',
    subjectId: 'math',
    unitId: 'j1_solid_geometry',
    title: '円すい・角すいの体積はなぜ ×1/3？',
    badge: '中1・ステップ図解',
    problemText: '底面積が $18\\text{ cm}^2$、高さが $5\\text{ cm}$ の四角すいの体積を求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '18 × 5 までできたけれど、なぜ 3 で割るのか納得できない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_solid_geometry',
      misconceptionDiagnosis: {
        empathyMessage: '柱の体積（底面積×高さ）をしっかり押さえられている証拠だね！',
        gapSummary:
          '同じ底面・高さでも「上に向かってすぼまる形（すい）」は、柱をちょうど3つ分に分けたうちの1つ分という空間のイメージをつかもう。',
      },
      keyFocusPoints: [
        {
          title: 'まずは同じ底面・高さの「柱」を想像',
          explanation:
            'もし上まで太さが変わらなければ、底面積を高さ分だけ積み重ねた四角柱になるよ。',
        },
        {
          title: '立方体は同じ四角すい3個に分けられる',
          explanation:
            '頂点1つに向かって斜めに切り分けると、実はぴったり同じ大きさのすいが3つ生まれるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ペットボトルと三角コーンの水うつし',
          body: '同じ底の広さ・同じ高さの「円柱のコップ」と「円すいのカップ」を用意して、円すいで満杯にした水をコップに注ぐと、**ぴったり3杯目**で満タンになるよ。先が細くなる分だけちょうど3分の1になるんだ。',
        },
        visual: {
          title: 'すいの体積を出す2ステップ',
          body: 'まずは柱を出してから、すいの割合を掛ける流れで整理しよう。',
          diagram: {
            kind: 'step_flow',
            caption: '角すい・円すいの体積の求め方',
            steps: [
              { title: '1. 柱として計算', detail: '同じ底面積 × 高さをイメージ' },
              { title: '2. 3分の1にする', detail: 'すぼまった分 × 1/3 をかける' },
            ],
          },
        },
        textbook: {
          title: '角すい・円すいの体積公式',
          body: '底面積 $S$、高さ $h$ のすい体の体積は、同じ底面積と高さの柱体の体積の $\\frac{1}{3}$ になる。',
          formulaTex: 'V = \\frac{1}{3}Sh',
        },
      },
      nextStepHint: {
        firstAction:
          'まず底面積 $18$ と高さ $5$ を使って、先に約分しやすい組み合わせを探してみよう。',
        checkQuestion: '$18$ を先に $3$ で割ってから $5$ を掛けると計算がラクになりそうかな？',
      },
      miniTeacherPromptHint: '例：「同じ底と高さのコップに3杯分入るから…」で説明してみよう',
      answerPath: {
        steps: [
          '公式 $V = \\frac{1}{3}Sh$ に $S = 18,\\; h = 5$ を代入する',
          '$V = \\frac{1}{3} \\times 18 \\times 5 = 6 \\times 5 = 30$',
        ],
        finalAnswerTex: '30\\text{ cm}^3',
      },
    },
  },
  {
    id: 'sample_j1_data_basic',
    subjectId: 'math',
    unitId: 'j1_data_basic',
    title: '平均値と中央値、使い分けはなぜ？',
    badge: '中1・比較表図解',
    problemText:
      '次の5人のテスト点数の「平均値」と「中央値」の違いを説明し、それぞれ求めなさい。\n$40,\\; 50,\\; 55,\\; 60,\\; 95$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '平均と中央が同じような数字になると思っていたのに少しずれた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_data_basic',
      misconceptionDiagnosis: {
        empathyMessage: '2つの代表値を比べて「おや？」と気づけたのが鋭いね！',
        gapSummary:
          '極端に高い・低い値が1人まじったときに、引っ張られる代表値と引っ張られない代表値の違いを見てみよう。',
      },
      keyFocusPoints: [
        {
          title: '平均値は全員の合計からバランスを見る',
          explanation:
            '1人でも飛び抜けて高い点数（95）や低い点数がいると、重心ごと大きく動いてしまうよ。',
        },
        {
          title: '中央値は「並べた順位のど真ん中」',
          explanation:
            '端っこの数がいくつであっても、真ん中の順番にいる人の値だけを読むので影響を受けにくいんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'クラスのおこづかい比べ',
          body: '4人が月 1,000 円で、1人だけ大富豪で 100 万円もらっていたら、「平均」は約 20 万円になっちゃうよね。でも実態に近いのは、並んだときの真ん中（1,000 円）のほうなんだ。',
        },
        visual: {
          title: '3つの代表値の役割くらべ',
          body: 'それぞれ「何を代表したいか」を表で確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '平均値・中央値・最頻値の特徴',
            columns: ['平均値', '中央値', '最頻値'],
            rows: [
              {
                label: '求め方',
                values: ['合計 ÷ 個数', '小さい順に並べて真ん中', '最も度数が多い値'],
              },
              { label: '極端な値の影響', values: ['受けやすい', '受けにくい', '受けにくい'] },
            ],
          },
        },
        textbook: {
          title: 'データの代表値',
          body: '平均値はデータの総和を度数合計で割った値、中央値はデータを大きさの順に並べたときの中央の値（偶数個なら中央2つの平均）である。',
          formulaTex: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
        },
      },
      nextStepHint: {
        firstAction:
          'まず5つの点数を小さい順に並べ直して、ど真ん中（3番目）がいくつかを丸で囲んでみよう。',
        checkQuestion: '5つの合計を5で割った数と、3番目の数はどちらが高くなりそうかな？',
      },
      miniTeacherPromptHint:
        '例：「平均は飛び抜けた1人に引っ張られるけど、中央値は…」と書いてみよう',
      answerPath: {
        steps: [
          '平均値：$(40 + 50 + 55 + 60 + 95) \\div 5 = 300 \\div 5 = 60$（点）',
          '中央値：小さい順の3番目の値なので $55$（点）',
          '$95$ という高い値があるため、平均値の方が中央値より大きくなっている',
        ],
        finalAnswerTex: '\\text{平均値 } 60\\text{点，中央値 } 55\\text{点}',
      },
    },
  },

  // 中2 (4)
  {
    id: 'sample_j2_polynomial_ops',
    subjectId: 'math',
    unitId: 'j2_polynomial_ops',
    title: '多項式のひき算で後ろの符号が変わる理由',
    badge: '中2・ステップ図解',
    problemText: '次の計算をしなさい。\n$(4x - 2y) - (x - 5y)$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '4x - 2y - x - 5y と外してしまい、y の係数がずれた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_polynomial_ops',
      misconceptionDiagnosis: {
        empathyMessage: '後ろのかっこの $x$ のほうはバッチリ符号を変えられているね！',
        gapSummary:
          '後ろのかっこの前の「−」は、かっこの中の **最初の項だけでなく全員** にかかる合図なんだ。',
      },
      keyFocusPoints: [
        {
          title: 'かっこの前の「−」は隠れた「−1 ×」',
          explanation:
            '$-(x - 5y)$ は $(-1) \\times (x - 5y)$ の省略形なので、中にある項全部に $-1$ を配るよ。',
        },
        {
          title: '同じ文字どうしだけまとめる',
          explanation: 'かっこを外したら、$x$ グループと $y$ グループに分けて計算しよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'セットメニューまるごとキャンセル',
          body: '「ハンバーガーと、ポテト値引き券」が入ったセットをまるごと取り消すと、ハンバーガーが消えるだけでなく、**値引きの取り消し（プラス）**も起きるよね。だから後ろの項まで全部ひっくり返るんだ。',
        },
        visual: {
          title: '分配→整理の2ステップ',
          body: '必ず1行使って全部の符号を書き出してからまとめるとミスが激減するよ。',
          diagram: {
            kind: 'step_flow',
            caption: '多項式のひき算を安全に解く流れ',
            steps: [
              { title: '1. −1 を全員に配る', detail: '後ろのかっこ内の符号を全部逆にする' },
              { title: '2. 同類項をまとめる', detail: 'x の組と y の組を別々に計算' },
            ],
          },
        },
        textbook: {
          title: '多項式の減法と分配法則',
          body: '減法は分配法則を用いてかっこを外し、同類項どうしの係数をまとめる。',
          formulaTex: '-(a - b) = -a + b',
        },
      },
      nextStepHint: {
        firstAction: '後ろのかっこ内の $-5y$ に $-1$ をかけると何になるかメモしてみよう。',
        checkQuestion:
          '$x$ の項どうし、$y$ の項どうしをそれぞれ合わせるとどんな符号になりそうかな？',
      },
      miniTeacherPromptHint: '例：「かっこの前のマイナスは中の全員に配るから…」で説明してみよう',
      answerPath: {
        steps: [
          'かっこを外す：$4x - 2y - x + 5y$',
          '同類項をまとめる：$(4 - 1)x + (-2 + 5)y = 3x + 3y$',
        ],
        finalAnswerTex: '3x + 3y',
      },
    },
  },
  {
    id: 'sample_j2_simultaneous_word',
    subjectId: 'math',
    unitId: 'j2_simultaneous_word',
    title: '文章題で式を2本作るコツは？',
    badge: '中2・ステップ図解',
    problemText:
      '1個 120 円のりんごと 1個 80 円のみかんを合わせて 10 個買ったら、代金は 960 円でした。それぞれの個数を求める式を立てなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'どこを x と y にしていいか、2本目の式が浮かばない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_simultaneous_word',
      misconceptionDiagnosis: {
        empathyMessage: '文章題は「読む」より「仕分ける」ほうがぐっとラクになるよ！',
        gapSummary:
          '問題文にはいつも **「個数のルール」と「金額のルール」** のように、違う種類の合計が2つ隠れているんだ。',
      },
      keyFocusPoints: [
        {
          title: '聞かれている2つを素直に x, y にする',
          explanation: 'まずはりんごを $x$ 個、みかんを $y$ 個と置いて言葉の整理を始めよう。',
        },
        {
          title: '単位ごとに「＝」を1本ずつ作る',
          explanation: '「個」だけの式と、「円」だけの式を分けて作ると混ざらないよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'レシートの2つのチェック欄',
          body: '買い物レシートには「合計点数：10点」と「合計金額：960円」の2行が書いてあるよね。その2行をそのまま数式に翻訳するのが連立方程式の文章題なんだ。',
        },
        visual: {
          title: '文章を2本の式に分ける手順',
          body: '同じ単位（個・円）どうしを横に並べて式を作ろう。',
          diagram: {
            kind: 'step_flow',
            caption: '連立方程式の文章題3ステップ',
            steps: [
              { title: '1. 文字を置く', detail: 'りんご x 個、みかん y 個' },
              { title: '2. 個数の式', detail: '「合わせて10個」を式にする' },
              { title: '3. 金額の式', detail: 'それぞれの値段×個数の和 = 960' },
            ],
          },
        },
        textbook: {
          title: '連立方程式の立式',
          body: '未知数を2つ置いたとき、独立した2つの等量関係（数量の和と金額の和など）を立てることで一意に解ける。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: 'まず「りんご $x$ 個」の代金を文字式で表してみよう。',
        checkQuestion:
          '個数の式を $1$ つ、金額の式を $1$ つに分けると、それぞれ何と何の合計が右辺にくるかな？',
      },
      miniTeacherPromptHint: '例：「レシートみたいに個数の行と金額の行に分けて…」で書いてみよう',
      answerPath: {
        steps: [
          'りんごを $x$ 個、みかんを $y$ 個とする',
          '個数：$x + y = 10$、代金：$120x + 80y = 960$',
          '解くと $x = 4,\\; y = 6$（りんご4個、みかん6個）',
        ],
        finalAnswerTex: '\\begin{cases} x + y = 10 \\\\ 120x + 80y = 960 \\end{cases}',
      },
    },
  },
  {
    id: 'sample_j2_linear_func_eq',
    subjectId: 'math',
    unitId: 'j2_linear_func_eq',
    title: '2直線の交点が連立方程式で出る理由',
    badge: '中2・ステップ図解',
    problemText: '2直線 $y = 2x - 1$ と $y = -x + 5$ の交点の座標を求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'グラフを描かずに連立方程式で解いていい理由がピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_linear_func_eq',
      misconceptionDiagnosis: {
        empathyMessage:
          '「図形の問題なのに、どうして計算だけでわかるの？」と気づけたのが最高だよ！',
        gapSummary:
          'グラフの線は「その式を成り立たせる点の集まり」。交点は **両方のルールを同時にクリアしたたった1つの点** なんだ。',
      },
      keyFocusPoints: [
        {
          title: 'グラフ上の点はすべて式を満たす',
          explanation: '直線上のどの点 $(x, y)$ も、もとの式に入れると左辺＝右辺になるよ。',
        },
        {
          title: '同じ高さ y でつなぐと x が出る',
          explanation:
            '交点では2本の式の $y$ も $x$ もまったく同じ値だから、右辺どうしを「＝」で結べるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '2人の待ち合わせスポット探し',
          body: 'Aさんの歩く道とBさんの歩く道がクロスする場所は、「Aさんのルートにも載っていて、Bさんのルートにも載っている」たった1か所。両方の条件を同時に満たす組を探すのがまさに連立方程式だよ。',
        },
        visual: {
          title: '交点を計算で求める流れ',
          body: 'グラフと式の関係を3つのステップでつなげよう。',
          diagram: {
            kind: 'step_flow',
            caption: '2直線の交点を求めるステップ',
            steps: [
              { title: '1. y どうしをイコール', detail: '2つの式の右辺を ＝ で結ぶ' },
              { title: '2. x を求める', detail: 'できた一次方程式を解く' },
              { title: '3. y を戻して確認', detail: '両方の式に代入して一致を確かめる' },
            ],
          },
        },
        textbook: {
          title: '2直線の交点と連立方程式',
          body: '2つの一次関数のグラフの交点の座標 $(x, y)$ は、その2式を組にした連立方程式の解と一致する。',
          formulaTex: 'a_1x + b_1 = a_2x + b_2',
        },
      },
      nextStepHint: {
        firstAction: '2つの式の右辺を「$=$」で結んだ式をノートに書いてみよう。',
        checkQuestion: '$x$ が出たら、もう一方の式にも入れて同じ $y$ が出るか確かめられるかな？',
      },
      miniTeacherPromptHint: '例：「交点は両方の直線の条件を同時に満たす点だから…」で書いてみよう',
      answerPath: {
        steps: [
          '$2x - 1 = -x + 5$ を解くと $3x = 6$ より $x = 2$',
          '$y = 2(2) - 1 = 3$（他方でも $-2 + 5 = 3$）',
        ],
        finalAnswerTex: '(2, 3)',
      },
    },
  },
  {
    id: 'sample_j2_triangles_quads',
    subjectId: 'math',
    unitId: 'j2_triangles_quads',
    title: '二等辺三角形の底角が等しくなる理由',
    badge: '中2・ステップ図解',
    problemText:
      '二等辺三角形 $ABC$（$AB = AC$）で、2つの底角 $\\angle B = \\angle C$ が成り立つ理由を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '見た目で同じなのはわかるけれど、なぜ証明が必要なのかピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_triangles_quads',
      misconceptionDiagnosis: {
        empathyMessage:
          '見た目で気づける感覚は大事！それを「誰が見ても反論できない理由」にするのが証明の楽しさだよ。',
        gapSummary:
          'てっぺんの角 $\\angle A$ をちょうど半分に折る線（角の二等分線）を引いて、左右2つの三角形を比べよう。',
      },
      keyFocusPoints: [
        {
          title: '補助線1本で左右2つに分ける',
          explanation:
            '$\\angle A$ の二等分線と辺 $BC$ の交点を $D$ とすると、$\\triangle ABD$ と $\\triangle ACD$ が生まれるよ。',
        },
        {
          title: '重なるペアを3つ集める',
          explanation:
            'もともとの等しい辺・共通の辺・等しく分けた角がそろうと、合同条件が使えるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '折り紙を真ん中でパタンと重ねる',
          body: '左右の辺の長さが同じ三角形の折り紙を、上の角が半分になるように折ると、左と右がぴったり重なるよね。重なるからこそ下の角も同じ大きさって言えるんだ。',
        },
        visual: {
          title: '証明を組み立てる3ステップ',
          body: '「定義（約束）」から「性質（結論）」へ橋渡しをしよう。',
          diagram: {
            kind: 'step_flow',
            caption: '底角が等しいことの証明ステップ',
            steps: [
              { title: '1. 補助線を引く', detail: '∠A の二等分線を引いて交点を D とおく' },
              { title: '2. 3つの条件を確認', detail: '2組の辺とその間の角がそれぞれ等しいか見る' },
              { title: '3. 合同から角へ', detail: '対応する角が等しいと結論づける' },
            ],
          },
        },
        textbook: {
          title: '二等辺三角形の定義と性質',
          body: '「2つの辺が等しい三角形」という定義に、頂角の二等分線を引いた2つの三角形の合同を適用することで、2つの底角が等しいことが導かれる。',
          formulaTex: 'AB = AC \\implies \\angle B = \\angle C',
        },
      },
      nextStepHint: {
        firstAction:
          '$\\triangle ABD$ と $\\triangle ACD$ で、最初から同じとわかっている辺と角を3つ書き出してみよう。',
        checkQuestion: '共通して重なっている真ん中の辺はどれかな？',
      },
      miniTeacherPromptHint: '例：「上の角を半分に折る線を引くと左右が…」で説明してみよう',
      answerPath: {
        steps: [
          '$\\angle A$ の二等分線と $BC$ の交点を $D$ とする',
          '$AB = AC$（仮定）、$AD$ 共通、$\\angle BAD = \\angle CAD$（$AD$ は $\\angle A$ の二等分線だから）より、2組の辺とその間の角がそれぞれ等しく $\\triangle ABD \\equiv \\triangle ACD$',
          '合同な図形の対応する角は等しいので $\\angle B = \\angle C$',
        ],
        finalAnswerTex:
          '\\triangle ABD \\equiv \\triangle ACD \\text{ より } \\angle B = \\angle C',
      },
    },
  },

  // 中3 (3)
  {
    id: 'sample_j3_expand_poly',
    subjectId: 'math',
    unitId: 'j3_expand_poly',
    title: '乗法公式はなぜ「たして真ん中・かけて後ろ」？',
    badge: '中3・ステップ図解',
    problemText: '次の式を展開しなさい。\n$(x + 3)(x + 5)$',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '公式を忘れてしまい、どの項を足してどの項をかけるか迷った。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_expand_poly',
      misconceptionDiagnosis: {
        empathyMessage:
          '丸暗記しようとすると迷いやすいよね。実はしくみは長方形の面積と同じなんだ！',
        gapSummary:
          '分配法則を4回やったとき、$x$ が1乗のパーツが2つ生まれてまとまることが「たして真ん中」の正体だよ。',
      },
      keyFocusPoints: [
        {
          title: '全部の組み合わせを4つ作る',
          explanation: '前のかっこ2つ × 後ろのかっこ2つで、計4つの部屋（面積）ができるよ。',
        },
        {
          title: '同じ種類の部屋どうしを合体',
          explanation: '$x$ の部屋が2つできるので、係数どうしを足し算で1つにまとめられるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '4つに区切った畑の面積',
          body: '縦 $(x + 3)$、横 $(x + 5)$ の畑を4区画に切ると、大きな正方形 $x^2$ が1つ、細長い畑が2つ、右下に小さな数字だけの長方形が1つできるよ。細長い2つをくっつけるから「たし算」になるんだ。',
        },
        visual: {
          title: '展開公式が生まれる2ステップ',
          body: '公式を忘れたらいつでもこの流れに戻ればOKだよ。',
          diagram: {
            kind: 'step_flow',
            caption: '乗法公式のしくみ',
            steps: [
              { title: '1. 4回かけ算する', detail: 'x²、x の項2つ、数どうしの積に分かれる' },
              { title: '2. 真ん中をまとめる', detail: 'x の項2つを同類項として足し合わせる' },
            ],
          },
        },
        textbook: {
          title: '乗法公式（展開）',
          body: '$(x + a)(x + b)$ を分配法則で展開すると $x^2 + bx + ax + ab = x^2 + (a + b)x + ab$ になる。',
          formulaTex: '(x + a)(x + b) = x^2 + (a + b)x + ab',
        },
      },
      nextStepHint: {
        firstAction:
          '式の中にある2つの定数 $+3$ と $+5$ を使って、「和」と「積」を別々にメモしてみよう。',
        checkQuestion: '$x^2$ の項の後ろに「和×$x$」、最後に「積」を並べるとどんな式になるかな？',
      },
      miniTeacherPromptHint: '例：「畑を4つに分けたとき、xの細長い面積が2つ…」で説明してみよう',
      answerPath: {
        steps: ['分配法則で展開：$x^2 + 5x + 3x + 15$', '同類項をまとめる：$x^2 + 8x + 15$'],
        finalAnswerTex: 'x^2 + 8x + 15',
      },
    },
  },
  {
    id: 'sample_j3_similarity',
    subjectId: 'math',
    unitId: 'j3_similarity',
    title: '相似比が 1:2 のとき面積比が長さと同じ比にならない理由',
    badge: '中3・比較表図解',
    problemText: '相似比が $1 : 2$ の2つの三角形があります。面積比はどうなりますか？',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '長さが2倍だから面積も2倍だと思ったのに、4倍になる理由がわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_similarity',
      misconceptionDiagnosis: {
        empathyMessage:
          'すごく直感的な疑問！「長さ」と「広がり（面積）」の次元を分けて見るとスッキリするよ。',
        gapSummary:
          '面積は「横（底辺）× 縦（高さ）」のかけ算なので、縦も横も両方伸びた分が掛け合わされるんだ。',
      },
      keyFocusPoints: [
        {
          title: '拡大すると底辺も高さも両方 k 倍',
          explanation: 'コピー機で200%に拡大すると、横幅だけでなく縦の高さも同じ倍率で伸びるよ。',
        },
        {
          title: 'かけた回数だけ倍率もかける',
          explanation: '長さは1回、面積は2回（2乗）、体積は3回（3乗）伸びるから比が変わるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'タイルを縦にも横にも並べる',
          body: '小さい正方形のタイルを、横2列・縦2列に並べて大きな正方形を作ると、辺の長さは2倍でも**必要なタイルは4枚**になるよね。三角形もまったく同じで、2倍×2倍の広がりになるんだ。',
        },
        visual: {
          title: '長さ・面積・体積の倍率くらべ',
          body: '次元が増えるごとに同じ倍率をもう1回かけるルールを表で見よう。',
          diagram: {
            kind: 'compare_table',
            caption: '相似比 m:n に対する比の広がり',
            columns: ['倍率の計算', '1:2 のときのイメージ'],
            rows: [
              { label: '長さ（1次元）', values: ['m : n', '辺がそのままの倍率'] },
              { label: '面積（2次元）', values: ['m² : n²', '底辺倍 × 高さ倍'] },
              { label: '体積（3次元）', values: ['m³ : n³', '縦倍 × 横倍 × 高さ倍'] },
            ],
          },
        },
        textbook: {
          title: '相似な図形の面積比',
          body: '相似比が $m : n$ のとき、対応する辺と高さがともに $m : n$ になるため、面積比は $m^2 : n^2$ になる。',
          formulaTex: 'm : n \\implies \\text{面積比 } m^2 : n^2',
        },
      },
      nextStepHint: {
        firstAction: '元の比の数字「$1$」と「$2$」をそれぞれ $2$ 乗して並べてみよう。',
        checkQuestion: '横も $2$ 倍、縦も $2$ 倍のタイルは何枚分になるかな？',
      },
      miniTeacherPromptHint: '例：「横も縦も両方2倍になるから、面積は…」で説明してみよう',
      answerPath: {
        steps: ['相似比 $1 : 2$ のとき、面積比は $1^2 : 2^2$', '計算すると $1 : 4$'],
        finalAnswerTex: '1 : 4',
      },
    },
  },
  {
    id: 'sample_j3_sampling',
    subjectId: 'math',
    unitId: 'j3_sampling',
    title: '一部だけで全体の数を予想できる理由',
    badge: '中3・ステップ図解',
    problemText:
      '池にいる魚全体の数を調べるため、$50$ 匹に印をつけて放し、後日 $40$ 匹を捕まえたら印つきが $4$ 匹いました。池の魚は約何匹と推定できますか？',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'どの数字とどの数字を比で並べればいいか混乱してしまう。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_sampling',
      misconceptionDiagnosis: {
        empathyMessage: '池の魚は全部数えられないからこそ、この考え方がすごく実用的なんだよね！',
        gapSummary:
          'よく混ぜてから取り出せば、**「全体の中の印つきの割合」と「標本の中の印つきの割合」はだいたい同じ** になるのがポイント。',
      },
      keyFocusPoints: [
        {
          title: '割合（比）を「池全体」と「捕まえた組」でそろえる',
          explanation: 'どちらも「全体の数 : 印つきの数」の同じ順番にそろえると迷わないよ。',
        },
        {
          title: 'かたよりなく（無作為に）選ぶのが大前提',
          explanation:
            '同じ場所からだけ取ると割合がズレるから、よく混ざっている前提で推定するんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'お味噌汁の味見と同じ原理',
          body: '鍋のお味噌汁がしょっぱいか確かめるのに、鍋を全部飲む人はいないよね。よく混ぜて**スプーン1杯**飲めば、全体の濃さの割合がそのまま分かるのと同じだよ。',
        },
        visual: {
          title: '比例式を組み立てるステップ',
          body: '全体の数を $x$ 匹と置いて割合を一致させよう。',
          diagram: {
            kind: 'step_flow',
            caption: '標本調査で全体を推定する手順',
            steps: [
              { title: '1. 標本の割合を見る', detail: '40匹の中に印つきが4匹いる割合' },
              { title: '2. 全体の比例式', detail: '（全体の数）:（印つきの数）の同じ順で並べる' },
            ],
          },
        },
        textbook: {
          title: '標本調査（池の魚などの総数推定）',
          body: '母集団から無作為に抽出した標本における割合は、母集団全体の割合にほぼ等しいとみなして比例式で推定する。',
          formulaTex: 'N : M = n : m',
        },
      },
      nextStepHint: {
        firstAction: '「捕まえた数 $40$」は「印つき $4$」の何倍にあたるかをまず見てみよう。',
        checkQuestion: '同じ倍率を「最初に印をつけた数」に掛けると池全体の数になりそうかな？',
      },
      miniTeacherPromptHint: '例：「よく混ぜれば、一部の中の印の割合と全体が…」で書いてみよう',
      answerPath: {
        steps: [
          '全体の数を $x$ 匹とすると $x : 50 = 40 : 4$（つまり $10 : 1$）',
          '$4x = 2000$ より $x = 500$（約500匹）',
        ],
        finalAnswerTex: '\\text{約 } 500\\text{匹}',
      },
    },
  },
];
