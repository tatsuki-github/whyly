import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Batch 2 curated problems for Math (+4) and English (+5).
 */
export const BATCH2_MATH_ENGLISH_SEED: readonly SampleProblemSeed[] = [
  // ===== Math (4) =====
  {
    id: 'sample_j1_prime_factors',
    subjectId: 'math',
    unitId: 'j1_prime_factors',
    title: '1 はなぜ素数に入らないの？',
    badge: '中1・比較表図解',
    problemText: '素因数分解で $1$ を素数に入れない理由を説明し、$12$ を素因数分解しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '1も1とその数で割れるから素数だと思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_prime_factors',
      misconceptionDiagnosis: {
        empathyMessage: 'そこ、本当に鋭い疑問！実は数学の「きれいなルール」を守るためなんだ。',
        gapSummary:
          '素数は **「約数がちょうど2個ある数」** と決めておかないと、素因数分解の答えが1通りに決まらなくなってしまうんだよ。',
      },
      keyFocusPoints: [
        {
          title: '約数の個数が「ぴったり2個」',
          explanation: '2 や 3 や 5 は「1と自分」の2個だけど、1 の約数は「1」の1個しかないよ。',
        },
        {
          title: 'もし 1 が素数だと分解が無限に増える',
          explanation:
            '$12 = 2^2 \\times 3 \\times 1 \\times 1 \\times \\dots$ と何通りも書けて不便になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ブロックの「基本パーツ」は増減させない',
          body: '「何個かけても同じ結果が変わらない 1」を基本パーツに入れると、同じ数字のレシピが何万通りも作れてしまうよね。だから 1 は別枠にしているんだ。',
        },
        visual: {
          title: '約数の個数でくらべる',
          body: '1 と素数と合成数のちがいを表で確かめよう。',
          diagram: {
            kind: 'compare_table',
            caption: '約数の個数による整数の分類',
            columns: ['約数の個数', '例'],
            rows: [
              { label: '1 だけ（特別）', values: ['1個だけ', '1'] },
              { label: '素数', values: ['ちょうど2個', '2, 3, 5, 7...'] },
              { label: '合成数', values: ['3個以上', '4, 6, 8, 9...'] },
            ],
          },
        },
        textbook: {
          title: '素因数分解の一意性',
          body: '1より大きい自然数のうち、約数が1とその数自身の2個だけの数を素数という。これにより合成数の素因数分解は順序を除きただ1通りに定まる。',
          formulaTex: 'n = p_1^{a_1} p_2^{a_2} \\cdots',
        },
      },
      nextStepHint: {
        firstAction: '元の数をいちばん小さい素数「$2$」から順番に割っていこう。',
        checkQuestion: '割れなくなったら、同じ素数の個数を右上の指数でまとめられるかな？',
      },
      miniTeacherPromptHint: '例：「もし1を素数に入れると、分解のしかたが…」と説明してみよう',
      answerPath: {
        steps: [
          '1 は約数が1個しかなく、素因数分解をただ1通りに定めるため素数から除外する',
          '$12 \\div 2 = 6,\\; 6 \\div 2 = 3$ より $2^2 \\times 3$',
        ],
        finalAnswerTex: '2^2 \\times 3',
      },
    },
  },
  {
    id: 'sample_j2_parallelogram_cond',
    subjectId: 'math',
    unitId: 'j2_parallelogram_cond',
    title: '「1組が平行かつ等しい」だけで平行四辺形な理由',
    badge: '中2・ステップ図解',
    problemText:
      '四角形 $ABCD$ で「$AD \\parallel BC$ かつ $AD = BC$」だけで平行四辺形になる理由を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '残り1組の辺について何も言っていないのに、なぜ言えるのか不思議。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_parallelogram_cond',
      misconceptionDiagnosis: {
        empathyMessage: '「2組とも条件がいるはずじゃ？」と疑えるのが、証明のセンス抜群だよ！',
        gapSummary:
          '対角線を1本引いて三角形を2つ作ると、**錯角と共通辺で2つが合同になり、残りの角（錯角）も等しくなって平行が確定する** んだ。',
      },
      keyFocusPoints: [
        {
          title: '対角線 1 本で三角形 2 つに割る',
          explanation: '対角線 $AC$ を引くと $\\triangle ABC$ と $\\triangle CDA$ に分けられるよ。',
        },
        {
          title: '合同 → 残りの錯角が等しい → 平行',
          explanation:
            'もう1組の辺どうしにできる Z 型の角（錯角）が等しくなれば、平行の定義そのものにたどり着くんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '同じ長さ・同じ傾きのレール2本を置く',
          body: '平行で長さもまったく同じ2本の棒を上下に置いて端どうしを結べば、左右の棒は勝手に同じ傾きで平行にならざるを得ないよね。',
        },
        visual: {
          title: '証明の流れを3ステップで確認',
          body: '1組の条件からもう1組の平行を引き出す手順だよ。',
          diagram: {
            kind: 'step_flow',
            caption: '「1組が平行かつ等しい」から平行四辺形へ',
            steps: [
              { title: '1. 対角線を引く', detail: '2つの三角形に分け、平行から錯角が等しいと確認' },
              { title: '2. 合同を示す', detail: '2組の辺とその間の角がそれぞれ等しいので合同' },
              { title: '3. もう1組も平行', detail: '対応する錯角が等しいので 2組目が平行に確定' },
            ],
          },
        },
        textbook: {
          title: '平行四辺形になるための条件',
          body: '1組の対辺が平行でその長さが等しい四角形は、対角線を引くことで合同な2つの三角形に分割され、他方の対辺の錯角も等しくなって平行になる。',
          formulaTex: 'AD \\parallel BC,\\; AD = BC \\implies \\text{平行四辺形}',
        },
      },
      nextStepHint: {
        firstAction:
          '四角形に対角線 $AC$ を1本引いて、平行だから等しくなる錯角のペアを探してみよう。',
        checkQuestion:
          '三角形が合同だとわかったら、残りの辺 $AB$ と $DC$ が平行だと言える角度ペアはどれかな？',
      },
      miniTeacherPromptHint: '例：「対角線で分けると2つの三角形が合同になって…」と書いてみよう',
      answerPath: {
        steps: [
          '対角線 $AC$ を引き、$AD=BC$、$AC$ 共通、$AD \\parallel BC$ の錯角で $\\angle DAC = \\angle BCA$ より 2組の辺とその間の角がそれぞれ等しく $\\triangle ABC \\equiv \\triangle CDA$',
          '合同な図形の対応する角は等しいので $\\angle BAC = \\angle DCA$。錯角が等しいので $AB \\parallel DC$ も成立し平行四辺形',
        ],
        finalAnswerTex: '\\triangle ABC \\equiv \\triangle CDA \\text{ より } AB \\parallel DC',
      },
    },
  },
  {
    id: 'sample_j3_quadratic_formula',
    subjectId: 'math',
    unitId: 'j3_quadratic_formula',
    title: '二次方程式、因数分解と解の公式の使い分けは？',
    badge: '中3・比較表図解',
    problemText:
      '二次方程式 $x^2 + 3x + 1 = 0$ を解くとき、どの方法を選べばよいか判断して解きなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '因数分解できるペアをずっと探して時間を無駄にしてしまった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_quadratic_formula',
      misconceptionDiagnosis: {
        empathyMessage:
          'まず因数分解から試した順番は100点！あとは「切り替える見切りライン」を持つだけだよ。',
        gapSummary:
          '定数項が $1$ で真ん中が $3$ のように **整数のペアがすぐ浮かばない式** は、数秒で解の公式に切り替えるのがテストで速く正確に解くコツなんだ。',
      },
      keyFocusPoints: [
        {
          title: '整数ペアは「3秒チェック」で切り替え',
          explanation: 'かけて定数項、たして真ん中になる整数ペアを1回書き出して無理なら即公式へ！',
        },
        {
          title: 'a, b, c を符号ごと抜き出してから代入',
          explanation:
            '係数が見えない文字には $1$ が隠れているので、$a, b, c$ をメモしてから入れるとミスしないよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '手回しのネジと電動ドライバー',
          body: 'ゆるいネジ（因数分解できる式）は手でキュッと回すのが最速。でも固いネジ（整数で割れない式）は粘らずすぐ電動ドライバー（解の公式）に持ち替えるのがスマートだよ。',
        },
        visual: {
          title: '二次方程式の解き方の使い分け',
          body: '式の形を見て最短ルートを選ぼう。',
          diagram: {
            kind: 'compare_table',
            caption: '二次方程式の解法の選択基準',
            columns: ['向いている式の形', 'スピード・特徴'],
            rows: [
              { label: '因数分解', values: ['和と積の整数ペアがある', '最速・計算ミス少ない'] },
              { label: '解の公式', values: ['ペアがない／ルートが残る', 'どんな式でも必ず解ける'] },
            ],
          },
        },
        textbook: {
          title: '二次方程式の解の公式',
          body: '$ax^2 + bx + c = 0$（$a \\neq 0$）は常に解の公式を用いて解ける。因数分解できない場合は迷わず公式へ切り替える。',
          formulaTex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        },
      },
      nextStepHint: {
        firstAction: '式 $x^2 + 3x + 1 = 0$ の係数 $a, b, c$ の値を符号も含めて書き出してみよう。',
        checkQuestion: 'ルートの中身 $b^2 - 4ac$ を計算すると、いくつになりそうかな？',
      },
      miniTeacherPromptHint: '例：「整数ペアがすぐ見つからないときは粘らず…」と書いてみよう',
      answerPath: {
        steps: [
          'かけて $1$、たして $3$ の整数ペアはないので解の公式を使う（$a=1, b=3, c=1$）',
          '$x = \\frac{-3 \\pm \\sqrt{3^2 - 4 \\cdot 1 \\cdot 1}}{2 \\cdot 1} = \\frac{-3 \\pm \\sqrt{5}}{2}$',
        ],
        finalAnswerTex: 'x = \\frac{-3 \\pm \\sqrt{5}}{2}',
      },
    },
  },
  {
    id: 'sample_j3_pythagorean_space',
    subjectId: 'math',
    unitId: 'j3_pythagorean_space',
    title: '直方体の対角線が √(a²+b²+c²) になる理由',
    badge: '中3・ステップ図解',
    problemText: '縦 $3$ cm、横 $4$ cm、高さ $12$ cm の直方体の対角線の長さを求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '立体の中を斜めに通る線なのに、どうやって直角三角形を作るのかわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_pythagorean_space',
      misconceptionDiagnosis: {
        empathyMessage:
          '空間の線を頭の中だけで描くのは難しいよね！**平面の直角三角形2枚にばらす** と一気に簡単になるよ。',
        gapSummary:
          '1回目は「床（底面）の対角線」、2回目は「床の対角線＋高さ」で **2回だけ三平方の定理をつなげる** 仕組みなんだ。',
      },
      keyFocusPoints: [
        {
          title: 'まずは床（底面）に影を落とす',
          explanation: '縦 $a$、横 $b$ の長方形の対角線を $l$ とすると、$l^2 = a^2 + b^2$ だよ。',
        },
        {
          title: '床の線と高さは必ず直角（90°）',
          explanation:
            '2回目は $l$ と高さ $c$ で直角三角形ができるから、$d^2 = l^2 + c^2 = a^2 + b^2 + c^2$ になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '部屋の隅から対角の天井へレーザーを打つ',
          body: 'いきなり宙を飛ぶ長さを測る代わりに、①まず床を斜めに歩く距離を出して、②そこから壁沿いに真上へ登る高さと組むと、直角の三角形が2つ見えてくるよ。',
        },
        visual: {
          title: '2回の三平方をつなぐ手順',
          body: '途中の $l$ は無理にルートを外さず、$l^2$ のまま渡すと計算が楽だよ。',
          diagram: {
            kind: 'step_flow',
            caption: '直方体の対角線を求める2ステップ',
            steps: [
              { title: '1. 底面の対角線²', detail: '縦² ＋ 横² で底面の対角線の2乗を出す' },
              { title: '2. 高さと組む', detail: 'そこに高さ²を足して最後に √ を取る' },
            ],
          },
        },
        textbook: {
          title: '直方体の対角線',
          body: '3辺が $a, b, c$ の直方体の対角線の長さ $d$ は、三平方の定理を2回適用して $d = \\sqrt{a^2 + b^2 + c^2}$ で求められる。',
          formulaTex: 'd = \\sqrt{a^2 + b^2 + c^2}',
        },
      },
      nextStepHint: {
        firstAction: 'まず底面の縦 $3$ と横 $4$ を使って、$3^2 + 4^2$ を計算してみよう。',
        checkQuestion: '出た値に高さ $12^2$ を足してルートを取ると、整数になりそうかな？',
      },
      miniTeacherPromptHint: '例：「床の対角線をまず出して、高さと直角に…」で説明してみよう',
      answerPath: {
        steps: [
          '底面の対角線の2乗：$3^2 + 4^2 = 9 + 16 = 25$',
          '空間対角線：$d^2 = 25 + 12^2 = 25 + 144 = 169$',
          '$d > 0$ より $d = 13$（cm）',
        ],
        finalAnswerTex: '13\\text{ cm}',
      },
    },
  },

  // ===== English (5) =====
  {
    id: 'sample_eng_j1_pronouns_plural',
    subjectId: 'english',
    unitId: 'eng_j1_pronouns_plural',
    title: 'I / my / me / mine はどこで使い分ける？',
    badge: '中1・比較表図解',
    problemText: '次の文の（　）に合う形を I / my / me / mine から選びなさい。\nShe knows (   ).',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「私」だから I でも me でも良さそうで迷った。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j1_pronouns_plural',
      misconceptionDiagnosis: {
        empathyMessage:
          '日本語だと全部「私」で通じるから迷うよね！英語は **「座る席」** で形が決まるんだ。',
        gapSummary:
          '動詞の前（主語の席）・名詞の前（持ち主の席）・動詞や前置詞の後ろ（目的語の席）を見分けるだけで迷わなくなるよ。',
      },
      keyFocusPoints: [
        {
          title: '動詞の「前」か「後ろ」かをチェック',
          explanation:
            '「〜する人（主語）」の席なら主格、「〜される相手（目的語）」の席なら目的格を使うよ。',
        },
        {
          title: '名詞を後ろに置きたいなら所有格',
          explanation: '「私のペン」のようにすぐ後ろに名詞がくるときだけ my/his/her を選ぶんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'スポーツのポジションで着るユニフォームが変わる',
          body: '同じ「私」でも、ピッチャー（主語）、バッター（目的語）で役割と場所が違うから、英語では一目で分かるように見た目を変えているイメージだよ。',
        },
        visual: {
          title: '人称代名詞の4つの席くらべ',
          body: '空欄がどの位置にあるか表で確かめよう。',
          diagram: {
            kind: 'compare_table',
            caption: '代名詞（I の変化）の4つのポジション',
            columns: ['位置・役割', '形'],
            rows: [
              { label: '主語（〜は）', values: ['動詞の前', 'I / he / she'] },
              { label: '所有格（〜の）', values: ['名詞の前', 'my / his / her'] },
              { label: '目的格（〜を/に）', values: ['動詞・前置詞の後ろ', 'me / him / her'] },
              {
                label: '所有代名詞（〜のもの）',
                values: ['単独で名詞の代わり', 'mine / his / hers'],
              },
            ],
          },
        },
        textbook: {
          title: '人称代名詞の格変化',
          body: '代名詞は文中の役割によって主格・所有格・目的格・所有代名詞の4つの形を使い分ける。一般動詞の直後は目的格を置く。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '空欄のすぐ前にある単語 knows が「動詞」かどうか確認しよう。',
        checkQuestion: '動詞の後ろにある「相手（目的語）」の席には4つのうちどれが入るかな？',
      },
      miniTeacherPromptHint: '例：「動詞の後ろに置くときは、主語のIじゃなくて…」で書いてみよう',
      answerPath: {
        steps: ['一般動詞 knows の目的語の位置なので目的格 me を選ぶ', 'She knows me.'],
        finalAnswerTex: '\\text{me}',
      },
    },
  },
  {
    id: 'sample_eng_j1_wh_questions',
    subjectId: 'english',
    unitId: 'eng_j1_wh_questions',
    title: '疑問詞の文の語順が迷子にならないコツ',
    badge: '中1・ステップ図解',
    problemText: '「あなたはどこに住んでいますか？」を英語の語順に並べる手順を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'Where you live? のように do を抜かしやすくなる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j1_wh_questions',
      misconceptionDiagnosis: {
        empathyMessage: 'Where を置いた瞬間に安心しちゃうの、すごくよくあるミスだよ！',
        gapSummary:
          '疑問詞の文は **「① 先頭に疑問詞 ＋ ② 後ろは普通の疑問文」** の合体パーツで作るんだ。',
      },
      keyFocusPoints: [
        {
          title: '先に「あなたは住んでいますか？」を作る',
          explanation: '一般動詞の疑問文は先頭に Do / Does が必要になるのを忘れずに！',
        },
        {
          title: 'いちばん聞きたい疑問詞だけ先頭に足す',
          explanation: '元の疑問文の前に where / what / when をポンッと置くだけで完成するよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '「質問マーク」を頭に付けてから普通の質問をする',
          body: '「どこ？（Where）」とテーマを先に叫んでから、後ろにちゃんとした疑問文のセット（Do you 〜?）をくっつけるイメージで組み立てよう。',
        },
        visual: {
          title: '疑問詞の疑問文を作る2ステップ',
          body: '2つのブロックに分けると絶対に do を落とさないよ。',
          diagram: {
            kind: 'step_flow',
            caption: '疑問詞＋疑問文の語順',
            steps: [
              { title: '1. 普通の疑問文を作る', detail: '一般動詞なら Do / Does を前に出した形' },
              { title: '2. 疑問詞を先頭に追加', detail: 'Where / What / When などを頭に置く' },
            ],
          },
        },
        textbook: {
          title: '疑問詞を使った疑問文の語順',
          body: '原則「疑問詞＋be動詞（または do/does/did）＋主語＋〜？」の語順で作る（ただし疑問詞自体が主語の場合を除く）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: 'まず「どこ」を抜いて「あなたは住んでいますか？」だけの英文を作ってみよう。',
        checkQuestion: '作った疑問文の一番前に「どこ」を表す単語を足すと完成しそうかな？',
      },
      miniTeacherPromptHint:
        '例：「主語をたずねる文以外では、疑問詞の後ろに普通の疑問文を…」で書いてみよう',
      answerPath: {
        steps: ['疑問詞 Where ＋ 一般動詞の疑問文 do you live?', 'Where do you live?'],
        finalAnswerTex: '\\text{Where do you live?}',
      },
    },
  },
  {
    id: 'sample_eng_j2_modals',
    subjectId: 'english',
    unitId: 'eng_j2_modals',
    title: 'must not と don’t have to が真逆になる理由',
    badge: '中2・比較表図解',
    problemText:
      '「ここでは走ってはいけません」と「今日は急がなくてもいいよ」の否定表現（must と have to を使って）の使い分けを説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'must = have to なら、否定も同じ意味かと思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j2_modals',
      misconceptionDiagnosis: {
        empathyMessage:
          '肯定では似ているのに否定で意味がガラッと変わるから、テストで超狙われるポイントだよ！',
        gapSummary:
          '肯定では「〜しなければならない」に近い2つの表現でも、**否定の矢印が向かう先が違う** ため、意味が「禁止」と「不要」に大きく分かれるんだ。',
      },
      keyFocusPoints: [
        {
          title: '「〜しないことが絶対」→ 禁止',
          explanation: 'must（絶対）＋ not 〜（〜しないこと）の結びつきで、禁止ルールを表すよ。',
        },
        {
          title: '「義務が必要ない」→ 不要',
          explanation:
            'have to（義務）そのものを don’t で打ち消すから、「やる必要はゼロ」になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '「絶対食べるな！」vs「食べなくてもいいよ」',
          body: 'アレルギー注意の看板は強い禁止。バイキングで「全部食べなくてもいいよ」は自由（不要）だよね。同じ「〜ない」でも強さと方向がまったく違うんだ。',
        },
        visual: {
          title: '2つの否定表現を並べて比較',
          body: '否定の矢印がどこに向いているか確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: 'must と have to の否定の仕組み',
            columns: ['否定のかかり方', '日本語のニュアンス'],
            rows: [
              { label: 'must の否定', values: ['（〜しないこと）が必須', 'ルール違反・強い禁止'] },
              { label: 'have to の否定', values: ['（〜する義務）がない', 'してもしなくても自由'] },
            ],
          },
        },
        textbook: {
          title: '助動詞 must と have to の否定',
          body: '肯定文では近い意味だが、否定では must not は禁止、don’t/doesn’t have to は不必要を表す（後ろはどちらも原形）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '2つの文のうち「ルール違反になる方」と「してもしなくても自由な方」を分けよう。',
        checkQuestion: '強い禁止のニュアンスに当てはまるのはどちらの形かな？',
      },
      miniTeacherPromptHint:
        '例：「2つの否定は、否定が『動作』にかかるか『義務』にかかるかで…」で書いてみよう',
      answerPath: {
        steps: [
          '走ってはいけない（禁止）→ must not（You must not run here.）',
          '急がなくてもよい（不要）→ don’t have to（You don’t have to hurry today.）',
        ],
        finalAnswerTex: '\\text{禁止＝must not／不要＝don’t have to}',
      },
    },
  },
  {
    id: 'sample_eng_j2_conjunctions',
    subjectId: 'english',
    unitId: 'eng_j2_conjunctions',
    title: 'if の中では未来のことでも現在形な理由',
    badge: '中2・比較表図解',
    problemText:
      '次の文の（　）に合う形を選びなさい。\nIf it ( rains / will rain ) tomorrow, we will stay home.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'tomorrow があるから前半も will rain にしたくなった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j2_conjunctions',
      misconceptionDiagnosis: {
        empathyMessage: 'tomorrow を見て未来だと反応できたのはすごくいい着眼点だよ！',
        gapSummary:
          '英語では **時や条件を表す副詞節の「もし〜したら（if）」「〜するとき（when）」の中身は、もうそうなった前提で現在形にする** 特別ルールがあるんだ。',
      },
      keyFocusPoints: [
        {
          title: '主文と条件節で役割が違う',
          explanation: '後ろの「家にいる（結果）」には未来の will をしっかり使うよ。',
        },
        {
          title: '時・条件の副詞節（if / when）の中だけ現在形',
          explanation:
            '時・条件のかたまりの中では、未来でも will を置かずに現在形にするのが鉄則なんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'タイムトラベルして「雨の場面」を仮定',
          body: '「もし明日、雨が降っているとしたら」と一度その世界へワープして現在形で場面を描き、そこから「私たちは家にいることにするよ／家にいるだろう（will）」と未来の結果を言うイメージだよ。',
        },
        visual: {
          title: 'if 文の中と外の時制比較',
          body: 'かたまりの位置で will の要・不要を見分けよう。',
          diagram: {
            kind: 'compare_table',
            caption: '時・条件の副詞節（if / when）と主節の時制',
            columns: ['if / when の中', 'メインの文（結果）'],
            rows: [
              { label: '使う時制', values: ['現在形（will は使わない）', '未来表現（will など）'] },
              { label: '三単現の s', values: ['主語が he/she/it なら必要', '助動詞の後ろは原形'] },
            ],
          },
        },
        textbook: {
          title: '時・条件を表す副詞節の時制',
          body: 'when や if が導く時・条件の副詞節の中では、未来の内容であっても現在形を用いる（主節には will を用いる）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '空欄が if のかたまりの中にあるか、外側の結果の文にあるか確認しよう。',
        checkQuestion: '主語が it の現在形にするとき、動詞の語尾に何が付くか覚えてるかな？',
      },
      miniTeacherPromptHint: '例：「if や when の中だけは未来のことでも…」で書いてみよう',
      answerPath: {
        steps: ['if の中なので現在形を使い、主語 it（三人称単数）に合わせて rains'],
        finalAnswerTex: '\\text{rains}',
      },
    },
  },
  {
    id: 'sample_eng_j3_indirect_questions',
    subjectId: 'english',
    unitId: 'eng_j3_indirect_questions',
    title: '間接疑問文で語順が元に戻る理由は？',
    badge: '中3・比較表図解',
    problemText: '次の2文を1つの文にしなさい。\nI don’t know + Where does he live?',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '元の疑問文をそのまま後ろに貼り付けたくなる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j3_indirect_questions',
      misconceptionDiagnosis: {
        empathyMessage: '疑問文のまま並べたくなるの、めちゃくちゃ自然な感覚だよ！',
        gapSummary:
          'I don’t know 〜 は「質問」ではなく「知らないという**報告**」なので、**文の中に埋め込まれた部分は普通の語順（主語→動詞）に戻す** んだ。',
      },
      keyFocusPoints: [
        {
          title: '全体のゴールは「ふつうの文」',
          explanation: '最後にピリオド（.）が付く文だから、中に疑問の語順を二重に残さないよ。',
        },
        {
          title: '助動詞 does が消えたあとの動詞の形に注意',
          explanation: '普通の文の語順へ戻すとき、主語に合わせた三単現の s を忘れずに戻そう！',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '引用するときは落ち着いた報告モードにする',
          body: '「彼はどこに住んでるの？」という質問カードを「私が知らないこと」の箱へしまうときに、「彼がどこに住んでいるか」と平らな語順に整えるイメージだよ。',
        },
        visual: {
          title: '直接疑問文と間接疑問文の語順比較',
          body: '疑問詞の後ろの並び順を見比べよう。',
          diagram: {
            kind: 'compare_table',
            caption: '直接疑問文と間接疑問文の語順の違い',
            columns: ['直接疑問文（？）', '間接疑問文（文の中）'],
            rows: [
              { label: '語順', values: ['疑問詞＋疑問文の語順', '疑問詞＋主語＋動詞'] },
              { label: 'does の扱い', values: ['疑問文のため必要', '外して s を動詞に戻す'] },
            ],
          },
        },
        textbook: {
          title: '間接疑問文',
          body: '疑問詞節を他の文の目的語などとして組み込む場合、疑問詞の直後は平叙文の語順（主語＋動詞）にする。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '元の疑問文から does を外して、主語 he の後ろの動詞の形を直してみよう。',
        checkQuestion: '疑問詞 where のすぐ後ろを「主語＋動詞」の順に並べるとどうなるかな？',
      },
      miniTeacherPromptHint: '例：「文の中に入った疑問詞の後ろは、ふつうの…」で書いてみよう',
      answerPath: {
        steps: [
          'Where does he live? を平叙文の語順 where he lives に直す',
          'I don’t know where he lives.',
        ],
        finalAnswerTex: '\\text{I don’t know where he lives.}',
      },
    },
  },
];
