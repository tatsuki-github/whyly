import { BATCH2_MATH_ENGLISH_SEED } from '@/features/curriculum/data/library/batch2-math-english.seed';
import { BATCH2_SCI_SOC_JPN_SEED } from '@/features/curriculum/data/library/batch2-science-social-japanese.seed';
import { BATCH3_ENGLISH_SEED } from '@/features/curriculum/data/library/batch3-english.seed';
import { BATCH3_JAPANESE_SEED } from '@/features/curriculum/data/library/batch3-japanese.seed';
import { BATCH3_SCIENCE_SEED } from '@/features/curriculum/data/library/batch3-science.seed';
import { BATCH3_SOCIAL_SEED } from '@/features/curriculum/data/library/batch3-social.seed';
import { ENGLISH_ASPECTS_SEED } from '@/features/curriculum/data/library/english-aspects.seed';
import { ENGLISH_LIBRARY_EXTRA_SEED } from '@/features/curriculum/data/library/english-extra.seed';
import { JAPANESE_ASPECTS_SEED } from '@/features/curriculum/data/library/japanese-aspects.seed';
import { JAPANESE_LIBRARY_EXTRA_SEED } from '@/features/curriculum/data/library/japanese-extra.seed';
import { MATH_ASPECTS_J1_SEED } from '@/features/curriculum/data/library/math-aspects-j1.seed';
import { MATH_ASPECTS_J2_SEED } from '@/features/curriculum/data/library/math-aspects-j2.seed';
import { MATH_ASPECTS_J3_SEED } from '@/features/curriculum/data/library/math-aspects-j3.seed';
import { MATH_LIBRARY_EXTRA_SEED } from '@/features/curriculum/data/library/math-extra.seed';
import { MEXT2021_GAP_PROBLEMS_SEED } from '@/features/curriculum/data/library/mext2021-gaps.seed';
import { SCIENCE_ASPECTS_SEED } from '@/features/curriculum/data/library/science-aspects.seed';
import { SCIENCE_LIBRARY_EXTRA_SEED } from '@/features/curriculum/data/library/science-extra.seed';
import { SOCIAL_ASPECTS_SEED } from '@/features/curriculum/data/library/social-aspects.seed';
import { SOCIAL_LIBRARY_EXTRA_SEED } from '@/features/curriculum/data/library/social-extra.seed';
import { OTHER_SUBJECTS_PROBLEMS_SEED } from '@/features/curriculum/data/other-subjects-problems.seed';
import { EXTRA_PRACTICE_PROBLEMS_SEED } from '@/features/curriculum/data/practice-problems.seed';
import type { SubjectId } from '@/features/curriculum/domain/subjects';
import type { StuckType, WhylyExplanation } from '@/features/explanation/domain/schema';

export interface SampleProblemSeed {
  readonly id: string;
  readonly subjectId: SubjectId;
  readonly unitId: string;
  readonly title: string;
  readonly badge: string;
  readonly problemText: string;
  readonly defaultStuckType: StuckType;
  readonly sampleAttemptText: string | null;
  readonly mextAspect?: 'knowledge' | 'thinking';
  readonly difficulty?: 1 | 2 | 3;
  readonly explanation: WhylyExplanation;
}

export const PROMPT_VERSION = 'why-card-v1';

export const FEATURED_SAMPLES_SEED: readonly SampleProblemSeed[] = [
  {
    id: 'sample_j1_signed_sub',
    subjectId: 'math',
    unitId: 'j1_signed_add_sub',
    title: 'マイナスを引くと、なぜプラス？',
    badge: '中1・数直線図解',
    problemText: '次の計算をしなさい。\n3 − (−5)',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '3 − 5 = −2 だと思ったのに、解説にはたし算になると書いてあった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_signed_add_sub',
      misconceptionDiagnosis: {
        empathyMessage: 'そこ、中学生がいちばんモヤモヤする超いい疑問だよ！',
        gapSummary:
          '2つの「−」を1つに見ると迷いやすいよ。前の「−」は「反対にする」、後ろの「−5」は「左へ5（借金5）」と分けて読もう！',
      },
      keyFocusPoints: [
        {
          title: '2つのマイナスは役割が違う',
          explanation:
            '外側の「−」は反対向きに進む合図、かっこの中の「−5」は「左へ5」という向きつきのおもりだよ。',
        },
        {
          title: '反対の反対は「元の向き」',
          explanation:
            '「左へ5」を取り消す（反対にする）と、結果的に「右へ5進む」のと同じ効果になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ゲームの借金リセットで考えてみよう',
          body: '手持ちポイントが $3$ 点あって、「$5$ 点の借金（$-5$ 点）」をまるごと**消してもらえた**らどうなるかな？ 借金を1つ引くことは、実質 $+5$ 点もらえるのと同じくらいうれしいよね！ だから「マイナスを引く」は「プラスを足す」と同じなんだ。',
        },
        visual: {
          title: '数直線で「反対の反対」を見る',
          body: 'まず基準の $0$ から見たとき、「左へ5（−5）」の**逆向き**が右向きの「+5」になることを確認しよう。矢印が右向きにひっくり返るのがポイントだよ。',
          diagram: {
            kind: 'number_line',
            caption: '「−5」の逆向き（右へ5）に動くイメージ',
            min: -6,
            max: 7,
            points: [
              { value: 0, label: '0' },
              { value: 3, label: 'スタート(3)' },
            ],
            arrows: [
              { from: 0, to: -5, label: '−5（左へ5）' },
              { from: 0, to: 5, label: '−(−5)は右向き！' },
            ],
          },
        },
        textbook: {
          title: '正負の数の減法（ひき算）のきまり',
          body: '負の数をひく計算は、ひく数の符号を変えた数を加える（たし算に直す）計算と同じになる。つまり $a - (-b) = a + b$ がいつでも成り立つよ。',
          formulaTex: 'a - (-b) = a + (+b) = a + b',
        },
      },
      nextStepHint: {
        firstAction: '式の中の「− (−5)」を、符号を変えた「+ 5」に書き換えてみよう！',
        checkQuestion: '「3」と「+5」を同じ向きに合わせると、数直線のどこに着くかな？',
      },
      miniTeacherPromptHint: '例：「借金が消えると、その分だけ…」のように一言で説明してみよう',
      answerPath: {
        steps: [
          '「−5をひく」を「+5をたす」に直す：$3 + 5$',
          '同じ向きどうしを合わせる：$3 + 5 = 8$',
        ],
        finalAnswerTex: '8',
      },
    },
  },
  {
    id: 'sample_j1_linear_eq',
    subjectId: 'math',
    unitId: 'j1_linear_equations',
    title: '移項すると、なぜ符号が逆？',
    badge: '中1・天秤図解',
    problemText: '次の方程式を解きなさい。\n2x + 3 = 11',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '2x = 11 + 3 にしてしまい、割り切れなくなった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j1_linear_equations',
      misconceptionDiagnosis: {
        empathyMessage: '左辺に $2x$ だけ残そうとした狙いはバッチリだよ！',
        gapSummary:
          '項を反対側へ動かすときの符号の変化が「そのまま」になってしまっているのが惜しいポイント。',
      },
      keyFocusPoints: [
        {
          title: '「＝」は左右がつり合う天秤',
          explanation:
            '数字がワープしているのではなく、両辺にまったく同じ操作をしているだけなんだ。',
        },
        {
          title: '消したい項を両方から引く（反対の数を足す）',
          explanation: '左辺の $+3$ を消すには、左からも右からも同じ $3$ を取る必要があるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '同じ重さのお皿から同時に取る',
          body: '左右ぴったり同じ重さのお皿に、左だけ「飴 $3$ 個」が余分に乗っていると考えてみよう。つり合いを保ったまま左の飴 $3$ 個をどかすには、**右のお皿からも飴 $3$ 個を取る**しかないよね。これが移項の正体だよ。',
        },
        visual: {
          title: '天秤のつり合いで見る移項',
          body: '左辺から $+3$ を消すために、左右どちらのお皿からも $3$ を引くイメージを見てみよう。',
          diagram: {
            kind: 'balance_scale',
            caption: '両辺から同じ「3」を引くとつり合ったまま',
            leftSideTex: '2x + 3',
            rightSideTex: '11',
            operationNote: '左辺からも右辺からも 3 を引く',
          },
        },
        textbook: {
          title: '等式の性質（両辺から同じ数を引く）',
          body: '等式 $A = B$ のとき、同じ数 $c$ について $A - c = B - c$ が成り立つ。$+3$ を消す操作をまとめたのが「符号を変えて移項する」というルールだよ。',
          formulaTex: 'A + c = B \\iff A = B - c',
        },
      },
      nextStepHint: {
        firstAction: 'まず両辺から $3$ を引いて、$2x = \\text{（右辺）}$ の形に書き直してみよう。',
        checkQuestion: '最後に $x$ を1個ぶんにするには、両辺をいくつで割ればいいかな？',
      },
      miniTeacherPromptHint: '例：「天秤で片方から3を取ったら、もう片方も…」で書いてみよう',
      answerPath: {
        steps: [
          '両辺から 3 を引く：$2x = 11 - 3$',
          '右辺を整理する：$2x = 8$',
          '両辺を 2 で割る：$x = 4$',
        ],
        finalAnswerTex: 'x = 4',
      },
    },
  },
  {
    id: 'sample_j2_linear_func',
    subjectId: 'math',
    unitId: 'j2_linear_function',
    title: '傾きと切片、どっちがどっち？',
    badge: '中2・グラフ図解',
    problemText:
      '一次関数 y = 2x − 3 のグラフの特徴を説明し、x = 0 のときと x = 2 のときの y の値を求めなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: null,
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j2_linear_function',
      misconceptionDiagnosis: {
        empathyMessage:
          '式の2つの数字（$2$ と $-3$）の役割さえ分かれば、グラフはすごくシンプルになるよ！',
        gapSummary:
          '「スタートの高さ（切片）」と「進み方の急さ（傾き）」がまだ頭の中で結びついていない状態だよ。',
      },
      keyFocusPoints: [
        {
          title: '後ろの数字は「スタート地点」',
          explanation:
            '$x = 0$ を入れたときに残る数（定数項 $b$ の部分）が、$y$ 軸上の出発点（切片）になるよ。',
        },
        {
          title: '$x$ の前の数字は「1歩あたりの変化」',
          explanation:
            '傾き $a$ は「右に $1$ 進むごとに、上（マイナスなら下）にどれだけ動くか」の階段の段差だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '階段のスタート階と1歩の段差',
          body: 'たとえば**地下1階（$-1$）からスタート**して、右に1歩あるくたびに**上に3階ずつ**のぼっていくエスカレーターを想像してみよう！ 最初に立っている場所が「切片」、1歩で何階あがるかが「傾き」だよ。',
        },
        visual: {
          title: '座標平面でスタートと坂道を確認',
          body: '例として $y = 3x - 1$ を見てみよう。まず $x = 0$ の点 $(0, -1)$ を打って、そこから「右に1・上に3」のリズムで直線をたどるよ。',
          diagram: {
            kind: 'coordinate_plane',
            caption: '例：切片(0, -1)から「右1・上3」で伸びる直線',
            slope: 3,
            intercept: -1,
            highlightPoints: [
              { x: 0, y: -1, label: '切片(0, -1)' },
              { x: 1, y: 2, label: '右1・上3' },
            ],
          },
        },
        textbook: {
          title: '一次関数 $y = ax + b$ の構造',
          body: '一次関数は比例 $y = ax$ のグラフを $y$ 軸の方向に $b$ だけ平行移動した直線。$a$ を傾き（変化の割合）、$b$ を切片（$y$ 軸との交点の $y$ 座標）と呼ぶよ。',
          formulaTex: 'y = ax + b \\quad (a:\\text{傾き},\\; b:\\text{切片})',
        },
      },
      nextStepHint: {
        firstAction:
          '式の $x$ に $0$ を入れたとき、かけ算の部分 $2x$ がいくつになるか確かめてみよう。',
        checkQuestion: '次に $x$ に $2$ を入れて、$2x$ の値から $3$ を引くとどうなるかな？',
      },
      miniTeacherPromptHint: '例：「切片はスタート地点で、傾きは…」のように友達に伝えてみよう',
      answerPath: {
        steps: [
          '傾きは $2$（右に1進むと上に2増える）、切片は $-3$（$y$ 軸との交点は $(0, -3)$）',
          '$x = 0$ を代入：$y = 2 \\times 0 - 3 = -3$',
          '$x = 2$ を代入：$y = 2 \\times 2 - 3 = 1$',
        ],
        finalAnswerTex: 'x=0: -3,\\; x=2: 1',
      },
    },
  },
  {
    id: 'sample_j3_quadratic_eq',
    subjectId: 'math',
    unitId: 'j3_quadratic_eq',
    title: '二次方程式、なぜ右辺を0に？',
    badge: '中3・ステップ図解',
    problemText: '次の二次方程式を解きなさい。\nx² − 5x + 6 = 0',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'なぜわざわざ (x − 2)(x − 3) = 0 の形に直すのかイメージがわかない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'j3_quadratic_eq',
      misconceptionDiagnosis: {
        empathyMessage: 'ただ公式を丸暗記せず「なぜ0にするの？」と考えたのが最高だよ！',
        gapSummary:
          'かけ算の答えが「0」のときだけ使える最強ルールと、因数分解のつながりがまだ霧の中なんだね。',
      },
      keyFocusPoints: [
        {
          title: '「かけて6」は無数にあるけど「かけて0」は特別',
          explanation:
            'もし $A \\times B = 6$ なら候補は無限にあるけど、$A \\times B = 0$ なら「少なくとも片方が $0$」と確定するよ！',
        },
        {
          title: '因数分解は「たし算の式→かけ算の式」への変身',
          explanation: '2次式を $(x + p)(x + q)$ のかけ算に直すと、1次式2つに分解して解けるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '暗証番号の「0」の魔法',
          body: '2つの数のかけ算が $6$ になる組み合わせは $(1, 6)$ や $(0.5, 12)$ など山ほどあって絞れないよね。でもかけ算の結果が **$0$** なら、**絶対に「どっちかの数が $0$」**。だから先に「左辺をかっこのかけ算、右辺を $0$」の形にすると、一気に2つのヒントが手に入るんだ！',
        },
        visual: {
          title: '3ステップで「2つの世界」に分ける',
          body: '右辺を $0$ にしたあと、かけ算に直してそれぞれの「$0$ になる瞬間」を見つけよう。',
          diagram: {
            kind: 'step_flow',
            caption: '因数分解で二次方程式を解く3ステップ',
            steps: [
              { title: '1. 右辺を 0 にする', detail: 'AB = 0 の最強ルールを使う準備' },
              { title: '2. かっこ2つに分解', detail: '足して −5、かけて +6 のペア探し' },
              { title: '3. 片方ずつ = 0', detail: 'それぞれの x を別々に見つける' },
            ],
          },
        },
        textbook: {
          title: '実数の積の性質（$AB = 0$）',
          body: '2つの数 $A, B$ について $AB = 0 \\iff A = 0 \\text{ または } B = 0$ が成り立つ。$(x + a)(x + b) = 0$ の形に因数分解できれば、1次方程式を2つ解くのと同じになるよ。',
          formulaTex: 'A \\cdot B = 0 \\iff A = 0 \\text{ または } B = 0',
        },
      },
      nextStepHint: {
        firstAction:
          'かけて $+6$、たして $-5$ になる2つの整数のペアを探してみよう（符号に注意！）。',
        checkQuestion: 'かっこが2つ見つけられたら、それぞれの中身を $0$ にする $x$ はいくつかな？',
      },
      miniTeacherPromptHint:
        '例：「かけて0になるのは、どっちかが0のときだけだから…」で書いてみよう',
      answerPath: {
        steps: [
          'かけて $+6$、たして $-5$ になる数は $-2$ と $-3$',
          '因数分解する：$(x - 2)(x - 3) = 0$',
          '$x - 2 = 0$ または $x - 3 = 0$ より、$x = 2, 3$',
        ],
        finalAnswerTex: 'x = 2, 3',
      },
    },
  },
];

export const SAMPLE_PROBLEMS_SEED: readonly SampleProblemSeed[] = [
  ...FEATURED_SAMPLES_SEED,
  ...EXTRA_PRACTICE_PROBLEMS_SEED,
  ...OTHER_SUBJECTS_PROBLEMS_SEED,
  ...MATH_LIBRARY_EXTRA_SEED,
  ...ENGLISH_LIBRARY_EXTRA_SEED,
  ...SCIENCE_LIBRARY_EXTRA_SEED,
  ...SOCIAL_LIBRARY_EXTRA_SEED,
  ...JAPANESE_LIBRARY_EXTRA_SEED,
  ...BATCH2_MATH_ENGLISH_SEED,
  ...BATCH2_SCI_SOC_JPN_SEED,
  ...MATH_ASPECTS_J1_SEED,
  ...MATH_ASPECTS_J2_SEED,
  ...MATH_ASPECTS_J3_SEED,
  ...ENGLISH_ASPECTS_SEED,
  ...SCIENCE_ASPECTS_SEED,
  ...SOCIAL_ASPECTS_SEED,
  ...JAPANESE_ASPECTS_SEED,
  ...BATCH3_ENGLISH_SEED,
  ...BATCH3_SCIENCE_SEED,
  ...BATCH3_SOCIAL_SEED,
  ...BATCH3_JAPANESE_SEED,
  ...MEXT2021_GAP_PROBLEMS_SEED,
];
