import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Additional curated junior high math problems (14 items) powering /practice.
 * Combined with the 4 featured 1-min demo samples in samples.seed.ts:
 * 中1 = 6問 / 中2 = 6問 / 中3 = 6問（計18問・事前キャッシュで応答~15ms / LLMコスト¥0）
 */
export const EXTRA_PRACTICE_PROBLEMS_SEED: readonly SampleProblemSeed[] = [
  // ===== 中1（+4 → 合計6問） =====
  {
    id: 'sample_j1_algebraic_expr',
    subjectId: 'math',
    unitId: 'j1_algebraic_expr',
    title: 'かっこの前のマイナス、全部に効く？',
    badge: '中1・ステップ図解',
    problemText: '次の式を簡単にしなさい。\n3x − (2x − 5)',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '3x − 2x − 5 としてしまった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_algebraic_expr',
      misconceptionDiagnosis: {
        empathyMessage: '前のかっこを外すところまではバッチリできてるよ！',
        gapSummary:
          'かっこの前の「−」を先頭の項だけに掛けて、後ろの「−5」の符号をひっくり返し忘れているところがポイント。',
      },
      keyFocusPoints: [
        {
          title: '「−(　)」は「−1 × (　)」の省略形',
          explanation:
            '隠れている $-1$ をかっこ内のすべての項に配る（分配法則）と、全部の符号が反転するよ。',
        },
        {
          title: '文字の部分が同じ項どうしだけまとめる',
          explanation: '$x$ がついた項と、ただの数字の項はグループが別なので混ぜずに整理しよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '「キャンセル箱」に入っているセット',
          body: '「りんご2個分の値段（$2x$円）から5円引き（$-5$円）したセット」をまるごと**取り消す（−）**と考えてみて。りんご2個分の値段は引かれるけれど、**割引の取り消しはプラスに戻る**よね。だからかっこの中は全員サインが逆になるんだ。',
        },
        visual: {
          title: '−1 を配ってから整理する流れ',
          body: 'いきなり暗算せず、隠れた $-1$ を書いて矢印2本で配るのがミスゼロのコツだよ。',
          diagram: {
            kind: 'step_flow',
            caption: 'かっこの前のマイナスを外す3ステップ',
            steps: [
              { title: '1. −1 を全部に配る', detail: '2x と −5 の両方に −1 をかける' },
              { title: '2. 符号を確認', detail: 'プラスとマイナスが入れ替わる' },
              { title: '3. 同じ文字の項を整理', detail: 'x の項どうしをまとめる' },
            ],
          },
        },
        textbook: {
          title: '分配法則と符号の反転',
          body: '負の数をかっこに分配すると、かっこの中のすべての項の符号が変わる。特に後ろの項の符号変化に注意しよう。',
          formulaTex: '-(a - b) = -a + b',
        },
      },
      nextStepHint: {
        firstAction: '式の中の「−(2x − 5)」の部分を、項2つとも符号を反転させて書き直してみよう。',
        checkQuestion: '符号を変えたあと、$3x$ と $x$ の項を合わせるとどうなるかな？',
      },
      miniTeacherPromptHint: '例：「かっこの前のマイナスは全員の符号を…」で書いてみよう',
      answerPath: {
        steps: [
          '−1 を分配してかっこを外す：$3x - 2x + 5$',
          '文字の部分が同じ項 $3x - 2x$ をまとめる：$x + 5$',
        ],
        finalAnswerTex: 'x + 5',
      },
    },
  },
  {
    id: 'sample_j1_eq_word',
    subjectId: 'math',
    unitId: 'j1_eq_word_problems',
    title: '20%引きの文章題、何に何をかける？',
    badge: '中1・天秤図解',
    problemText: 'ある定価のシャツを 20% 引きで買ったら 1,600 円でした。定価を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '1600 × 0.2 と書いてしまい、変な金額になった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_eq_word_problems',
      misconceptionDiagnosis: {
        empathyMessage: '割引の文章題は「どの金額に0.2をかけるか」がみんな迷う難所だよ！',
        gapSummary:
          '20%引きの「もと」になっているのは支払額ではなく「定価」のほう。そこを逆に見ているのがズレの原因だよ。',
      },
      keyFocusPoints: [
        {
          title: '「元の定価」を $x$ 円と置く',
          explanation:
            '定価を $1$（$100\\%$）と見ると、20%引きのあとは何%ぶんを払うことになるかな？',
        },
        {
          title: '同じ金額を2通りで表して「＝」で結ぶ',
          explanation: '「定価 × 実際に払う割合」と「実際に払った金額」が左右つり合う天秤だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '10マスに切った値札で考える',
          body: '定価という値札を10マス（$100\\%$）に分けてみよう。2マス（$20\\%$）ぶん引き算してもらったので、残った**8マスぶんの金額**がレジで払った金額と同じになるんだ。',
        },
        visual: {
          title: '天秤の左右を「支払額」でそろえる',
          body: '左は「定価 $x$ 円と残りの割合を使った式」、右は「問題文にある支払額」でつり合わせよう。',
          diagram: {
            kind: 'balance_scale',
            caption: '定価×残りの割合 と 支払額 が同じ重さ',
            leftSideTex: '\\text{定価} \\times \\text{残りの割合}',
            rightSideTex: '\\text{支払額}',
            operationNote: '両辺を 10倍して整数に → 係数で割る',
          },
        },
        textbook: {
          title: '百分率（割合）の一次方程式',
          body: 'もとにする量（定価）を $x$ とすると、$p\\%$ 引きの代金は元の $(100 - p)\\%$ にあたる。小数のまま解きにくければ両辺を $10$ 倍して整数に直そう。',
          formulaTex: 'x \\times \\left(1 - \\frac{p}{100}\\right) = \\text{代金}',
        },
      },
      nextStepHint: {
        firstAction: '定価を $x$ 円として、「残りの割合 × $x$ ＝ 支払額」の方程式を立ててみよう。',
        checkQuestion:
          '小数が出たら両辺を $10$ 倍して整数に直そう。係数で割ると定価はいくらになるかな？',
      },
      miniTeacherPromptHint: '例：「20%引きは80%を払うことだから…」と説明してみよう',
      answerPath: {
        steps: [
          '定価を $x$ 円とすると、20%引きの価格は $0.8x$ 円',
          '方程式を立てる：$0.8x = 1600$',
          '両辺を $10$ 倍して $8x = 16000$、両辺を $8$ で割って $x = 2000$',
        ],
        finalAnswerTex: '2000\\text{円}',
      },
    },
  },
  {
    id: 'sample_j1_proportion',
    subjectId: 'math',
    unitId: 'j1_proportion',
    title: '比例の傾きがマイナスだとどっち向き？',
    badge: '中1・グラフ図解',
    problemText:
      '比例 y = −2x のグラフが通る点を2つ答え、グラフが右上がりか右下がりか説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: null,
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_proportion',
      misconceptionDiagnosis: {
        empathyMessage: 'マイナスがつくとグラフの向きがイメージしづらいよね。いい着眼点だよ！',
        gapSummary:
          '比例定数が負の数のとき、「$x$ が右（プラス）に増えると $y$ はどう動くか」がまだ図とつながっていない状態だよ。',
      },
      keyFocusPoints: [
        {
          title: '比例はかならず原点 $(0, 0)$ を通る',
          explanation: '$x = 0$ を入れると $y = 0$ になるので、1つ目の点はすぐ見つかるよ。',
        },
        {
          title: '比例定数は「右に1進んだときの上下」',
          explanation: '符号がマイナスなら、右に1歩あるくたびに下へさがっていくよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '1歩ごとに下るすべり台',
          body: '原点（0階）からスタートして、**右に1歩あるくたびに地下へ決まった段数ずつおりていく**すべり台を想像しよう。右に進むほど高さが低くなるので、全体としては「右下がり」の線になるんだ。',
        },
        visual: {
          title: '原点と「右1・下3」をプロット（別の例）',
          body: '例として $y = -3x$ で、点 $(0, 0)$ から右に $1$、下に $3$ 進んだ点を通る直線を見てみよう。',
          diagram: {
            kind: 'coordinate_plane',
            caption: '例：y = −3x のように比例定数が負の直線',
            slope: -3,
            intercept: 0,
            highlightPoints: [
              { x: 0, y: 0, label: '原点(0, 0)' },
              { x: 1, y: -3, label: '右1・下3' },
            ],
          },
        },
        textbook: {
          title: '比例 $y = ax$ のグラフの向き',
          body: '比例のグラフは原点 $(0, 0)$ を通る直線。比例定数 $a > 0$ のとき右上がり、$a < 0$ のとき右下がりの直線になる。',
          formulaTex: 'a > 0 \\implies \\text{右上がり},\\; a < 0 \\implies \\text{右下がり}',
        },
      },
      nextStepHint: {
        firstAction: 'まずは一番計算がかんたんな $x = 0$ と $x = 1$ を式に代入してみよう。',
        checkQuestion: '右に $1$ 進んだとき、$y$ の値は増えているかな？それとも減っているかな？',
      },
      miniTeacherPromptHint: '例：「前の数がマイナスだと、右に行くたびに…」で書いてみよう',
      answerPath: {
        steps: [
          '$x = 0$ のとき $y = 0$ なので $(0, 0)$ を通る',
          '$x = 1$ のとき $y = -2$ なので $(1, -2)$ を通る',
          '比例定数 $a = -2 < 0$ より、グラフは右下がりの直線',
        ],
        finalAnswerTex: '(0, 0),\\; (1, -2)\\; \\text{（右下がり）}',
      },
    },
  },
  {
    id: 'sample_j1_plane_geometry',
    subjectId: 'math',
    unitId: 'j1_plane_geometry',
    title: 'おうぎ形の弧の長さ、なぜ360で割る？',
    badge: '中1・ステップ図解',
    problemText: '半径 6cm、中心角 60° のおうぎ形の弧の長さを求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '公式を忘れてしまって、何をかければいいか出てこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_plane_geometry',
      misconceptionDiagnosis: {
        empathyMessage:
          '丸暗記しようとすると忘れやすい公式だよね。「なぜ？」を知ると一生忘れないよ！',
        gapSummary:
          'おうぎ形を「円とは別の新しい図形」と見ているため、円周の公式とのつながりが見えなくなっている状態だよ。',
      },
      keyFocusPoints: [
        {
          title: 'おうぎ形は「ホールケーキを切った一部」',
          explanation:
            '円一周はいつでも $360^\\circ$。$60^\\circ$ なら $\\frac{60}{360}$（$=6$等分の1つ分）のように、割合だけ取り出す形だよ。',
        },
        {
          title: '弧の長さのベースは「円周」',
          explanation: '面積とまざらないように、「ふちの長さ（弧）＝円周の一部」と意識しよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ピザ1枚を何等分したかで見る',
          body: '丸いピザ（$360^\\circ$）を $60^\\circ$ ずつ切ると、ちょうど $6$ 等分のうちの **1ピース** だよね。耳（弧）の長さも、ピザ一周分の耳のぴったり $\\frac{1}{6}$ になるんだ。',
        },
        visual: {
          title: '3ステップでおうぎ形を切り出す',
          body: '新しい公式を暗記するより、「円全体 × ケーキの割合」の順番で考えるとシンプル！',
          diagram: {
            kind: 'step_flow',
            caption: '円周に「中心角÷360」の割合をかける手順',
            steps: [
              { title: '1. 円一周を出す', detail: '直径（半径×2）× π' },
              { title: '2. 割合をつくる', detail: '中心角 ÷ 360° を約分' },
              { title: '3. かけ合わせる', detail: '円周 × 割合 で弧の長さ' },
            ],
          },
        },
        textbook: {
          title: 'おうぎ形の弧の長さの公式',
          body: '半径 $r$、中心角 $a^\\circ$ のおうぎ形の弧の長さ $l$ は、円周 $2\\pi r$ に中心角の割合をかけたものになる。',
          formulaTex: 'l = 2\\pi r \\times \\frac{a}{360}',
        },
      },
      nextStepHint: {
        firstAction:
          'まず、半径 $6$cm の「円一周ぶんの長さ」と、$60 \\div 360$ の約分結果を別々に書いてみよう。',
        checkQuestion: '円一周の長さを何分の1にすれば、今回の弧の長さが出るかな？',
      },
      miniTeacherPromptHint: '例：「丸いピザを360°で分けたうちの…」のように伝えてみよう',
      answerPath: {
        steps: [
          '円一周の長さ：$2 \\times \\pi \\times 6 = 12\\pi$ cm',
          '中心角の割合：$\\frac{60}{360} = \\frac{1}{6}$',
          'かけ算する：$12\\pi \\times \\frac{1}{6} = 2\\pi$ cm',
        ],
        finalAnswerTex: '2\\pi\\text{ cm}',
      },
    },
  },

  // ===== 中2（+5 → 合計6問） =====
  {
    id: 'sample_j2_simultaneous_eq',
    subjectId: 'math',
    unitId: 'j2_simultaneous_eq',
    title: '連立方程式、なぜ2つの式を足していいの？',
    badge: '中2・ステップ図解',
    problemText: '次の連立方程式を解きなさい。\nx + y = 7\n2x − y = 5',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '上の式と下の式をまとめて足し算できる理由がモヤモヤする。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_simultaneous_eq',
      misconceptionDiagnosis: {
        empathyMessage: '手順だけマネせず「なんで足していいの？」に気づけたのはすごく鋭いよ！',
        gapSummary:
          '2つの式を「別の計算問題」と見ているけれど、実はどちらも**つり合っている天秤**。同じ重さ同士なら合体してもつり合ったままなんだ。',
      },
      keyFocusPoints: [
        {
          title: '「同じ重さ＋同じ重さ」はやっぱりつり合う',
          explanation:
            '上の式も下の式も左と右が等しいから、左どうし・右どうしを足しても「＝」が保たれるよ。',
        },
        {
          title: 'ゴールは「知らない文字を1つだけにする」',
          explanation: '$+y$ と $-y$ がそろうと、足すだけで $y$ が消えて一次方程式に変身するよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '2つのつり合う皿をまとめて合体',
          body: '天秤A（左＝右）と天秤B（左＝右）があったら、Aの左皿とBの左皿、Aの右皿とBの右皿を**それぞれまとめて乗せても**つり合ったままだよね。これが加減法の正体だよ。',
        },
        visual: {
          title: '1文字消して「知っている世界」へ',
          body: '文字が2つあるから難しいだけ。まず1つ消せば中1の一次方程式に落ちるよ。',
          diagram: {
            kind: 'step_flow',
            caption: '加減法で2文字を1文字に減らす3ステップ',
            steps: [
              { title: '1. 左どうし・右どうし足す', detail: '+y と −y が打ち消し合う' },
              { title: '2. x を求める', detail: 'いつもの一次方程式を解く' },
              { title: '3. 元の式へ代入', detail: 'もう一方の y も確定させる' },
            ],
          },
        },
        textbook: {
          title: '加減法と等式の性質',
          body: '$A = B$ かつ $C = D$ のとき、$A + C = B + D$ が成り立つ。係数と符号を見て、1つの文字が消えるように足し引きする。',
          formulaTex: 'A = B,\\; C = D \\implies A + C = B + D',
        },
      },
      nextStepHint: {
        firstAction:
          '2つの式の左辺どうし・右辺どうしを縦に並べて足してみよう（$y$ の符号に注目！）。',
        checkQuestion: '$x$ だけの式になったら、次はどちらの式に代入すると計算しやすいかな？',
      },
      miniTeacherPromptHint: '例：「天秤を2つまとめて足しても、つり合いが…」で書いてみよう',
      answerPath: {
        steps: [
          '2つの式を足す：$(x + y) + (2x - y) = 7 + 5 \\implies 3x = 12$',
          '両辺を $3$ で割る：$x = 4$',
          '上の式に代入：$4 + y = 7 \\implies y = 3$',
        ],
        finalAnswerTex: 'x = 4,\\; y = 3',
      },
    },
  },
  {
    id: 'sample_j2_literal_eq',
    subjectId: 'math',
    unitId: 'j2_literal_eq',
    title: '等式の変形、文字だけになっても怖くない？',
    badge: '中2・天秤図解',
    problemText: '次の等式を h について解きなさい。\nS = (1/2)ah',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '分数の 1/2 をどっちにどう動かせばいいか迷ってしまう。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_literal_eq',
      misconceptionDiagnosis: {
        empathyMessage: '文字が3つ並ぶと急に難しそうに見えるよね。気持ちすごくわかるよ！',
        gapSummary:
          '「$h$ について解く」を特別な新ルールだと思っているけれど、実際は「$h$ 以外の文字や数を全部どかすだけ」で一次方程式と同じだよ。',
      },
      keyFocusPoints: [
        {
          title: 'ゴールは「$h =$ 〇〇」の形',
          explanation: 'ほかの文字（$S$ や $a$）は、ただの数字の箱と同じように扱ってOKだよ。',
        },
        {
          title: '分数があったら先に消すとスッキリ',
          explanation: '右辺の $\\frac{1}{2}$ を消すには、両辺に同じ数をかけて整数に直そう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '左右ひっくり返した「お皿のかたづけ」',
          body: 'まず「$h$ がいるお皿」を左に持ってくると見やすいよ。あとは $h$ にくっついている「$\\times \\frac{1}{2}$」と「$\\times a$」を、両辺に同じ操作をして1つずつはがすだけなんだ。',
        },
        visual: {
          title: '天秤の左右に同じ操作をする',
          body: '分母を払ってから、最後に残った文字で両辺を割るときれいになるよ。',
          diagram: {
            kind: 'balance_scale',
            caption: 'まず両辺を2倍して分数の 1/2 を外す',
            leftSideTex: '\\frac{1}{2}ah',
            rightSideTex: 'S',
            operationNote: '両辺を 2 倍 → 次に a で割る',
          },
        },
        textbook: {
          title: '等式の性質を使った文字式の変形',
          body: '「$h$ について解く」とは $h = (\\text{他の文字の式})$ の形に直すこと。両辺の入れ替え・同数を掛ける・同数で割る（$a \\neq 0$）だけで導ける。',
          formulaTex: 'AB = C \\iff B = \\frac{C}{A} \\quad (A \\neq 0)',
        },
      },
      nextStepHint: {
        firstAction:
          'まず左辺と右辺をまるごと入れ替えて $\\frac{1}{2}ah = S$ にし、両辺を $2$ 倍してみよう。',
        checkQuestion: '$h$ の前に残った文字を消すには、両辺を何で割ればいいかな？',
      },
      miniTeacherPromptHint: '例：「h だけ1人にするために、分数を消してから…」で説明しよう',
      answerPath: {
        steps: [
          '左右を入れ替える：$\\frac{1}{2}ah = S$',
          '両辺を $2$ 倍する：$ah = 2S$',
          '両辺を $a$ で割る：$h = \\frac{2S}{a}$',
        ],
        finalAnswerTex: 'h = \\frac{2S}{a}',
      },
    },
  },
  {
    id: 'sample_j2_parallel_angles',
    subjectId: 'math',
    unitId: 'j2_parallel_angles',
    title: '平行線の錯角と外角、どこから見つける？',
    badge: '中2・ステップ図解',
    problemText: '三角形 ABC で ∠A = 50°、∠B = 60° のとき、頂点 C の外角の大きさを求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '外角がどこの角度かイメージしにくい。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_parallel_angles',
      misconceptionDiagnosis: {
        empathyMessage: '外角の性質は一度スッキリわかると角度問題が一気に速くなる武器だよ！',
        gapSummary:
          '「外角＝内側を全部引いた残り」を毎回別々に計算していて、三角形の180°と一直線の180°のつながりが隠れている状態だよ。',
      },
      keyFocusPoints: [
        {
          title: '外角は「辺をまっすぐ伸ばした外側の角」',
          explanation:
            '内角 $\\angle C$ と一直線にならぶので、合わせるとぴったり $180^\\circ$ だよ。',
        },
        {
          title: 'どちらも「180° − ∠C」で同じ大きさ！',
          explanation:
            '三角形の和も一直線も $180^\\circ$ だから、となり合わない2つの内角の和と一致するんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '残りが同じ「180°の枠」',
          body: '合計180°から $\\angle C$ を引いた残りは、**三角形の残り2つ（$\\angle A$ と $\\angle B$）を合わせた大きさ**と同じだよね。これが「外角＝となり合わない2つの内角の和」の正体だよ。',
        },
        visual: {
          title: '2つの「180°」をつなげて見る',
          body: '回り道して内角 $\\angle C$ を出さなくても、同じ $180^\\circ$ から引き合うだけで一発！',
          diagram: {
            kind: 'step_flow',
            caption: '外角が「他の2つの内角の和」になる理由',
            steps: [
              { title: '1. 三角形の内角', detail: '∠A + ∠B + ∠C = 180°' },
              { title: '2. 一直線の角', detail: '∠C の外角 + ∠C = 180°' },
              { title: '3. 同じ ∠C を比べる', detail: '外角 = ∠A + ∠B が確定' },
            ],
          },
        },
        textbook: {
          title: '三角形の外角の性質',
          body: '三角形の1つの外角は、そのとなり合わない2つの内角の和に等しい。証明でも非常によく使う重要な定理だよ。',
          formulaTex: '\\text{∠Cの外角} = \\angle A + \\angle B',
        },
      },
      nextStepHint: {
        firstAction:
          '外角の性質を使って、となりの $\\angle C$ を出す前に「$\\angle A$ と $\\angle B$」をそのまま並べてみよう。',
        checkQuestion: '内角 $\\angle C$ を求めて $180^\\circ$ から引いた答えとも一致するかな？',
      },
      miniTeacherPromptHint: '例：「どちらも180°から∠Cを引いた残りだから…」と書いてみよう',
      answerPath: {
        steps: [
          '三角形の1つの外角は、となり合わない2つの内角の和に等しい',
          '$\\angle C\\text{の外角} = \\angle A + \\angle B = 50^\\circ + 60^\\circ = 110^\\circ$',
        ],
        finalAnswerTex: '110^{\\circ}',
      },
    },
  },
  {
    id: 'sample_j2_congruence_proof',
    subjectId: 'math',
    unitId: 'j2_congruence_proof',
    title: 'なぜ「2辺と端の角」じゃ合同と言えないの？',
    badge: '中2・ステップ図解',
    problemText:
      '三角形の合同条件で「2組の辺とその間の角」が必要な理由（間の角でないとダメな理由）を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '角ならどこでも同じ形に決まると思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_congruence_proof',
      misconceptionDiagnosis: {
        empathyMessage: '「なぜ“その間”じゃなきゃダメなの？」は図形が得意になる最高の疑問だよ！',
        gapSummary:
          '2つの辺のつながり方を「固定されたL字」だと思っているけれど、間の角が自由だとコンパスみたいに**別の形に折り返せる**んだ。',
      },
      keyFocusPoints: [
        {
          title: '間の角を決めると「口の開き方」が1通りに固定',
          explanation:
            'はさみのように2辺の付け根の角度が固定されれば、向かい側の辺の長さも1つに決まるよ。',
        },
        {
          title: '端の角だけだと「2通りの三角形」が作れる',
          explanation: 'コンパスで弧を描いたとき、直線と**2か所**で交わってしまうことがあるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ドアとつっかえ棒のイメージ',
          body: '2本の棒（辺）を蝶番でつないだだけだとパタパタ動くよね。**蝶番の角度（間の角）**を決めればカチッと1通りに固まるけど、端の角だけだと「内側に折った三角形」と「外側に開いた三角形」の**2種類**が作れてしまうんだ。',
        },
        visual: {
          title: '形が1通りに決まるかをチェック',
          body: '合同条件は「誰が描いてもコピーしたように同じ形になるか？」のテストだよ。',
          diagram: {
            kind: 'step_flow',
            caption: '間の角 vs 端の角で決まり方が変わる理由',
            steps: [
              { title: '1. 2辺の長さを固定', detail: 'コンパスで円弧を描くイメージ' },
              { title: '2. 端の角だけ固定', detail: '円弧が直線と2回交わる場合がある' },
              { title: '3. 間の角を固定', detail: '残り2頂点がただ1通りに確定！' },
            ],
          },
        },
        textbook: {
          title: '三角形の合同条件（2組の辺とその間の角）',
          body: '合同条件は「形と大きさがただ1通りに決定する条件」。2辺とその**間の角**が決まるときのみ、向かい合う第3の辺の位置が1通りに決まる。',
          formulaTex:
            'AB=DE,\\; AC=DF,\\; \\angle A = \\angle D \\implies \\triangle ABC \\equiv \\triangle DEF',
        },
      },
      nextStepHint: {
        firstAction:
          '紙に長い線と斜めの線を描いて、短い棒（辺）をコンパスみたいにブランコさせてみよう。',
        checkQuestion: '短い棒が下の直線にぶつかる場所は、1か所だけかな？それとも2か所できるかな？',
      },
      miniTeacherPromptHint: '例：「間の角じゃないと、コンパスが直線に…」のように伝えてみよう',
      answerPath: {
        steps: [
          '間の角でない角を固定すると、もう1辺を円弧のように回転させたとき直線と2点で交わることがある',
          'そのため内側に折れた形と外側に開いた形の2通りの異なる三角形が作れてしまう（1通りに決まらない）',
        ],
        finalAnswerTex: '\\text{反例あり（2通り作図可能）}',
      },
    },
  },
  {
    id: 'sample_j2_probability',
    subjectId: 'math',
    unitId: 'j2_probability',
    title: 'さいころ2個の和が7、なぜ1/11じゃない？',
    badge: '中2・ステップ図解',
    problemText: '大小2つのさいころを同時に投げるとき、目の和が 7 になる確率を求めなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '和は2〜12の11通りだから、7が出る確率は 1/11 と思った。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_probability',
      misconceptionDiagnosis: {
        empathyMessage: '「2〜12の11通り」に気づいたのは鋭い！でもそこに確率最大のワナがあるんだ。',
        gapSummary:
          'それぞれの合計の**出やすさ（組み合わせの数）が同じではない**のに、11通りを同じ確率と見てしまったところがズレの原因だよ。',
      },
      keyFocusPoints: [
        {
          title: '確率の分母は「同様に確からしい」全部の数',
          explanation: '大の目と小の目を区別すると、$(1,6)$ と $(6,1)$ は別の出方として数えるよ。',
        },
        {
          title: '和が2は1通りだけ、和が7はたくさんある！',
          explanation: '表（6×6のマス目）にすると、出方の多さがひと目で見えるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '6×6のくじ引きマスで公平に数える',
          body: '和が $2$ になるのは「$1$ と $1$」の**1マスだけ**。でも和が $7$ になるのは「$1$と$6$」「$2$と$5$」…と**斜めの対角線ぜんぶ**が当たりマス！ だから「11種類あるから等しい」ではなく、36マスのうち何マス当たりかで数えるんだ。',
        },
        visual: {
          title: '「区別して全部数える」3ステップ',
          body: '大小（または赤・青）で区別して、同じ確率の1マスを分母にそろえよう。',
          diagram: {
            kind: 'step_flow',
            caption: 'さいころ2個の確率を正確に数える手順',
            steps: [
              { title: '1. 全部のマスの数', detail: '6通り × 6通り を区別する' },
              { title: '2. 当たりを書き出す', detail: '(大, 小) の組をすべて列挙' },
              { title: '3. 分数にして約分', detail: '当たり ÷ 全部 を簡単にする' },
            ],
          },
        },
        textbook: {
          title: '確率の定義（同様に確からしい）',
          body: '起こるすべての場合が同じ程度に起こりやすいとき（$n$ 通り）、事象 $A$ が $a$ 通りなら確率は $P = \\frac{a}{n}$ で求められる。',
          formulaTex: 'P = \\frac{a}{n}',
        },
      },
      nextStepHint: {
        firstAction:
          '大のさいころが $1, 2, 3, 4, 5, 6$ のそれぞれで、和が $7$ になる相方（小の目）を書いてみよう。',
        checkQuestion: '全部で $36$ 通りに対して、今書き出した当たりは何組あるかな？',
      },
      miniTeacherPromptHint: '例：「和が2と和が7では出やすさが違うから…」で書いてみよう',
      answerPath: {
        steps: [
          '大小を区別した全体の出方は $6 \\times 6 = 36$ 通り',
          '和が $7$ になる組は $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ の $6$ 通り',
          '約分する：$\\frac{6}{36} = \\frac{1}{6}$',
        ],
        finalAnswerTex: '\\frac{1}{6}',
      },
    },
  },

  // ===== 中3（+5 → 合計6問） =====
  {
    id: 'sample_j3_square_roots',
    subjectId: 'math',
    unitId: 'j3_square_roots',
    title: '√2 + √3 は、なぜ √5 にならない？',
    badge: '中3・数直線図解',
    problemText: '√2 + √3 が √5 と等しくならない理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'かけ算が √2 × √3 = √6 なのに、足し算はダメなのがしっくりこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_square_roots',
      misconceptionDiagnosis: {
        empathyMessage: 'かけ算の感覚とごっちゃになるの、めちゃくちゃ自然な疑問だよ！',
        gapSummary:
          'ルートの中どうしをそのまま足していいか確かめるとき、**両辺を2乗したりおよその数で比べたりする**と違いが一瞬で見えるよ。',
      },
      keyFocusPoints: [
        {
          title: 'およその大きさを数直線に置いてみよう',
          explanation:
            '$\\sqrt{2} \\approx 1.414$、$\\sqrt{3} \\approx 1.732$、$\\sqrt{5} \\approx 2.236$ だよ。',
        },
        {
          title: '足し算を2乗すると「真ん中の項」が生まれる',
          explanation: '$(a + b)^2 = a^2 + 2ab + b^2$ だから、単純に中身を足す形とは別物なんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'お金の感覚で「1.4円＋1.7円」',
          body: 'だいたい **1.4** と **1.7** を足したら **3.1** くらいになるよね。でも $\\sqrt{5}$ は $2^2 = 4$ よりちょっと大きいだけの **約2.2**。ぜんぜん違う場所に立っている数なんだ！',
        },
        visual: {
          title: '数直線で2つの場所を比べる',
          body: 'だいたいの位置を並べてみると、明らかなスキマがあるのがひと目でわかるよ。',
          diagram: {
            kind: 'number_line',
            caption: '√5(約2.24) と √2+√3(約3.15) はまったく別の点',
            min: 0,
            max: 4,
            points: [
              { value: 1.41, label: '√2(約1.41)' },
              { value: 2.24, label: '√5(約2.24)' },
              { value: 3.15, label: '√2+√3(約3.15)' },
            ],
            arrows: [{ from: 1.41, to: 3.15, label: '+√3(約+1.73)' }],
          },
        },
        textbook: {
          title: '平方根の加法と2乗の比較',
          body: '正の数 $a, b$ について $(\\sqrt{a} + \\sqrt{b})^2 = a + b + 2\\sqrt{ab}$ となり、$(\\sqrt{a+b})^2 = a + b$ より常に $2\\sqrt{ab}$ だけ大きい。',
          formulaTex: '(\\sqrt{a} + \\sqrt{b})^2 = a + b + 2\\sqrt{ab} \\neq a + b',
        },
      },
      nextStepHint: {
        firstAction:
          '$\\sqrt{2} + \\sqrt{3}$ と $\\sqrt{5}$ を、それぞれ「2乗した値」で並べてみよう。',
        checkQuestion: '展開公式を使うと、左の式には右の式にないどんな余分な項が残るかな？',
      },
      miniTeacherPromptHint: '例：「およその数や2乗で比べると…」のように一言で説明しよう',
      answerPath: {
        steps: [
          'およその数：$\\sqrt{2} + \\sqrt{3} \\approx 1.414 + 1.732 = 3.146$（約 $3.15$）、$\\sqrt{5} \\approx 2.24$',
          '2乗で比較：$\\left(\\sqrt{2} + \\sqrt{3}\\right)^2 = 5 + 2\\sqrt{6} \\neq 5 = (\\sqrt{5})^2$',
        ],
        finalAnswerTex: '\\sqrt{2}+\\sqrt{3} \\neq \\sqrt{5}',
      },
    },
  },
  {
    id: 'sample_j3_factorization',
    subjectId: 'math',
    unitId: 'j3_factorization',
    title: '2x² − 18 の因数分解、最初の一手は？',
    badge: '中3・ステップ図解',
    problemText: '次の式を因数分解しなさい。\n2x² − 18',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'いきなり乗法公式に当てはめようとして、2の扱いで止まった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_factorization',
      misconceptionDiagnosis: {
        empathyMessage:
          '公式を当てはめようとした発想はすごくいい！あと「最初のチェック」だけ足せば完璧だよ。',
        gapSummary:
          '乗法公式の逆を使う前に「全部の項に共通する数（共通因数）でくくる」という鉄則を飛ばしてしまっている状態だよ。',
      },
      keyFocusPoints: [
        {
          title: '因数分解の第1チェックは「共通因数」',
          explanation: '$2x^2$ と $-18$ は、どちらも同じある数で割り切れるよ。まず外に出そう！',
        },
        {
          title: 'かっこの中をもう1回チェック！',
          explanation:
            '外に出したあとに「2乗 − 2乗」の形が現れたら、和と差の公式で仕上げられるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '荷物の「おそろいリボン」を先にくくっておく',
          body: '両方の項に同じシール（公約数）が貼られているときは、いきなりバラすより**最初にまとめて外にくくり出す**ほうが中身のパズルが超シンプルになるんだ。',
        },
        visual: {
          title: '2段階の因数分解チェック',
          body: '「①共通因数 → ②乗法公式」の順番を習慣にすると応用問題が一気に解けるよ。',
          diagram: {
            kind: 'step_flow',
            caption: '共通因数を先にくくる3ステップ',
            steps: [
              { title: '1. 共通因数を出す', detail: '2x² と −18 を同じ数でくくる' },
              { title: '2. かっこ内を観察', detail: '「2乗 − 2乗」の形になっていないか確認' },
              { title: '3. 公式で仕上げ', detail: '和と差の積に分解して完了' },
            ],
          },
        },
        textbook: {
          title: '共通因数と平方の差の因数分解',
          body: 'まずすべての項に共通する因数があれば外にくくり出し、残りの多項式がさらに因数分解できないか確認する。',
          formulaTex: 'a^2 - b^2 = (a + b)(a - b)',
        },
      },
      nextStepHint: {
        firstAction:
          '$2x^2$ と $-18$ の両方から割り切れる数を見つけて、かっこの外にくくり出してみよう。',
        checkQuestion: 'かっこ内に残った数は、何の2乗になっているかな？',
      },
      miniTeacherPromptHint: '例：「因数分解はまず共通因数を外に出してから…」で書こう',
      answerPath: {
        steps: [
          '共通因数 $2$ でくくる：$2(x^2 - 9)$',
          '和と差の公式を当てはめる：$2(x + 3)(x - 3)$',
        ],
        finalAnswerTex: '2(x + 3)(x - 3)',
      },
    },
  },
  {
    id: 'sample_j3_quadratic_func',
    subjectId: 'math',
    unitId: 'j3_quadratic_func',
    title: 'y = x² の変化の割合、なぜ一定じゃない？',
    badge: '中3・グラフ図解',
    problemText:
      '関数 y = x² について、x の値が 1 から 3 まで増加するときの変化の割合を求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '一次関数みたいに前の数字（1）がそのまま変化の割合だと思った。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_quadratic_func',
      misconceptionDiagnosis: {
        empathyMessage: '一次関数でしっかり勉強したからこその自然な勘違いだよ！',
        gapSummary:
          'まっすぐな直線（一次関数）では坂道の急さがずっと同じだけど、放物線は**場所によって坂の急さがどんどん変わる**のが大きな違いだよ。',
      },
      keyFocusPoints: [
        {
          title: '変化の割合＝「yの増加量 ÷ xの増加量」',
          explanation: 'これは2つの点を結んだときの**直線の傾き（平均の坂道）**を表すよ。',
        },
        {
          title: 'まず両端の $y$ の値を出そう',
          explanation:
            '$x$ がスタートからゴールまでいくら増えたか、$y$ がいくら増えたかを並べて割り算するだけ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'だんだん急になるジェットコースター',
          body: '直線は一定スピードの階段だからどこで測っても傾きが同じ。でも $y = x^2$ は進むほど急に加速して上る放物線！ だから $x$ の区間が違えば「平均の上がり方」も変わるんだ。',
        },
        visual: {
          title: '2つの点を結ぶ「平均の坂道」を出す手順',
          body: '放物線では場所によって急さが変わるので、開始点と終了点を直線で結んだ傾きを3ステップで測るよ。',
          diagram: {
            kind: 'step_flow',
            caption: '変化の割合を求める3ステップ（放物線の例）',
            steps: [
              { title: '1. 両端の y を出す', detail: 'x の開始値・終了値をそれぞれ式に代入' },
              { title: '2. 増加量をそれぞれ引く', detail: 'y の増加量と x の増加量を計算' },
              { title: '3. 割り算する', detail: 'y の増加量 ÷ x の増加量 が平均の坂道' },
            ],
          },
        },
        textbook: {
          title: '変化の割合の定義',
          body: 'すべての関数で変化の割合は $\\frac{y\\text{の増加量}}{x\\text{の増加量}}$。$y = ax^2$ で $x$ が $p$ から $q$ まで変わるときは $a(p+q)$ とも一致するよ。',
          formulaTex: '\\text{変化の割合} = \\frac{y_2 - y_1}{x_2 - x_1}',
        },
      },
      nextStepHint: {
        firstAction:
          '$x = 1$ のときの $y$ と、$x = 3$ のときの $y$ をそれぞれ計算して書き出してみよう。',
        checkQuestion: '$y$ の増加量を、$x$ の増加量（$3 - 1$）で割るといくつになるかな？',
      },
      miniTeacherPromptHint: '例：「放物線は場所で坂道の急さが変わるから…」で書こう',
      answerPath: {
        steps: [
          '$x = 1$ のとき $y = 1^2 = 1$、$x = 3$ のとき $y = 3^2 = 9$',
          '$x$ の増加量：$3 - 1 = 2$、$y$ の増加量：$9 - 1 = 8$',
          '変化の割合：$\\frac{8}{2} = 4$',
        ],
        finalAnswerTex: '4',
      },
    },
  },
  {
    id: 'sample_j3_circle_angles',
    subjectId: 'math',
    unitId: 'j3_circle_angles',
    title: '円周角が「中心角の半分」になる理由は？',
    badge: '中3・ステップ図解',
    problemText: '同じ弧 AB に対する中心角 ∠AOB が 100° のとき、円周角 ∠APB の大きさを求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '半分にすれば解けるのは知っているけど、なぜちょうど半分なのか気になる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_circle_angles',
      misconceptionDiagnosis: {
        empathyMessage: '「なぜ半分？」をちゃんと知りたい姿勢、ほんとうに素晴らしいよ！',
        gapSummary:
          '円の中心から円周に引いた線（半径）は**全部同じ長さ**。そのせいで中に「二等辺三角形」が隠れていることに気づくと一気に証明できるよ。',
      },
      keyFocusPoints: [
        {
          title: '補助線 $PO$ を引くと二等辺三角形が2つ！',
          explanation: '$OA = OB = OP$ は全部同じ半径だから、底角どうしが等しくなるよ。',
        },
        {
          title: '「外角＝2つの内角の和」で2倍が生まれる',
          explanation: '同じ角度が2回ぶん外角に集まるから、中心角がちょうど円周角の2倍になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '同じ長さの2本の棒がつくる「2倍ミラー」',
          body: '中心 $O$ と点 $P$ を結ぶと、左右に2つの二等辺三角形ができるよ（中心 $O$ が角の内部にある場合）。それぞれの**上の角を1つずつ足したもの**が円周角、**2つずつ足したもの**が中心角に集まるんだ。',
        },
        visual: {
          title: '円の定理の裏にある3ステップ',
          body: '丸暗記の公式に見えて、実は中2の「二等辺三角形と外角」だけで証明できちゃうよ。',
          diagram: {
            kind: 'step_flow',
            caption: '中心角＝円周角×2 になる仕組み',
            steps: [
              { title: '1. 補助線 PO を引く', detail: '半径なので OA=OB=OP が等しい' },
              { title: '2. 二等辺三角形を発見', detail: '底角がそれぞれ同じ大きさになる' },
              { title: '3. 外角に集める', detail: '同じ角が2個分ずつ中心にそろう' },
            ],
          },
        },
        textbook: {
          title: '円周角の定理',
          body: '1つの弧に対する円周角の大きさは、その弧に対する中心角の大きさの半分であり、その弧を除いた円周上のどの点にとっても一定になる（中心 $O$ が $\\angle APB$ の辺上や外部にある場合も同様に証明できるよ）。',
          formulaTex: '\\angle APB = \\frac{1}{2}\\angle AOB',
        },
      },
      nextStepHint: {
        firstAction: '同じ弧に対する中心角の大きさを、円周角の定理にあてはめて式を書いてみよう。',
        checkQuestion: '点 $P$ を円周上の別の場所に動かしても、答えは変わるかな？',
      },
      miniTeacherPromptHint: '例：「半径が同じで二等辺三角形ができるから…」で書いてみよう',
      answerPath: {
        steps: [
          '同じ弧に対する円周角は、中心角の半分に等しい',
          '$\\angle APB = \\frac{1}{2} \\times 100^\\circ = 50^\\circ$',
        ],
        finalAnswerTex: '50^{\\circ}',
      },
    },
  },
  {
    id: 'sample_j3_pythagorean',
    subjectId: 'math',
    unitId: 'j3_pythagorean',
    title: '三平方の定理、なぜ「2乗のたし算」？',
    badge: '中3・ステップ図解',
    problemText: '直角をはさむ2辺の長さが 3cm と 4cm の直角三角形の斜辺の長さを求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '3 + 4 = 7 とは違うのはわかるけど、なぜ2乗するのかイメージできない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_pythagorean',
      misconceptionDiagnosis: {
        empathyMessage: '「なぜ2乗するの？」は数学史上いちばん面白い問いのひとつだよ！',
        gapSummary:
          '三平方の定理は「長さ」をそのまま比べる公式ではなく、**各辺にくっつけた正方形の「面積」**がぴったり合体するルールなんだ。',
      },
      keyFocusPoints: [
        {
          title: '「2乗」は辺の上に作った正方形の面積',
          explanation:
            '短い2辺の正方形の面積を足すと、一番長い斜辺の正方形の面積にぴったり等しくなるよ。',
        },
        {
          title: '斜辺（直角の向かい）が一番長い！',
          explanation:
            '式を立てるときは、右辺の単独席にかならず「直角の向かいの辺（斜辺）」を置こう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '3つの正方形タイルをパズル合体',
          body: '長さ $3$ の正方形タイル（面積 $9$）と、長さ $4$ の正方形タイル（面積 $16$）のすき間なく並べ替えて敷き詰めると、斜辺の上にぴったり乗る**大きな正方形**の面積と等しくなるんだ！',
        },
        visual: {
          title: '面積→長さへ戻す3ステップ',
          body: '2乗して面積を出したあと、最後に平方根（√）で辺の長さへ戻すのが流れだよ。',
          diagram: {
            kind: 'step_flow',
            caption: '三平方の定理で斜辺を求める手順',
            steps: [
              { title: '1. 2辺の面積を出す', detail: '直角をはさむ2辺をそれぞれ2乗' },
              { title: '2. 面積をたし算', detail: '斜辺の正方形の面積（c²）が出る' },
              { title: '3. 正の平方根をとる', detail: '長さなのでプラスの数を採用' },
            ],
          },
        },
        textbook: {
          title: '三平方の定理（ピタゴラスの定理）',
          body: '直角三角形の直角をはさむ2辺を $a, b$、斜辺を $c$ とすると、$a^2 + b^2 = c^2$ が成り立つ。長さは正なので $c > 0$ の解をとる。',
          formulaTex: 'a^2 + b^2 = c^2 \\quad (c > 0)',
        },
      },
      nextStepHint: {
        firstAction: '斜辺を $c$ cm と置いて、$3^2$ と $4^2$ をそれぞれ計算して足してみよう。',
        checkQuestion: '面積がわかったら、「2乗してその数になるプラスの数」はいくつかな？',
      },
      miniTeacherPromptHint: '例：「各辺に正方形を貼ると面積の合計が…」で説明しよう',
      answerPath: {
        steps: [
          '斜辺を $c$ cm とすると $3^2 + 4^2 = c^2$',
          '$9 + 16 = c^2 \\implies c^2 = 25$',
          '$c > 0$ より $c = 5$',
        ],
        finalAnswerTex: '5\\text{ cm}',
      },
    },
  },
];
