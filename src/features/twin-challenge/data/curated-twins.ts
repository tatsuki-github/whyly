import { LIBRARY_EXTRA_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins';
import { LIBRARY_BATCH2_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-batch2';
import { LIBRARY_BATCH3_ENGLISH_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-batch3-english';
import { LIBRARY_BATCH3_JAPANESE_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-batch3-japanese';
import { LIBRARY_BATCH3_SCIENCE_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-batch3-science';
import { LIBRARY_BATCH3_SOCIAL_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-batch3-social';
import { LIBRARY_ENGLISH_ASPECTS_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-english-aspects';
import { LIBRARY_JAPANESE_ASPECTS_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-japanese-aspects';
import { LIBRARY_MATH_ASPECTS_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-math-aspects';
import { LIBRARY_MEXT2021_GAP_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-mext2021';
import { LIBRARY_SCIENCE_ASPECTS_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-science-aspects';
import { LIBRARY_SOCIAL_ASPECTS_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/library-twins-social-aspects';
import { OTHER_SUBJECTS_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/other-subjects-twins';
import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin problems matched 1:1 to all 504 sampleProblemIds across 5 subjects.
 * Served directly from app memory into D1 with ~10ms latency and ¥0 LLM cost.
 */
const MATH_TWINS_BY_SAMPLE_ID: Readonly<Record<string, TwinChallengeGenerated>> = {
  // 中1 (6)
  sample_j1_signed_sub: {
    problemText: '次の計算をしなさい。\n$4 - (-7)$',
    hintText: '「$-(-7)$」を、符号を変えたたし算に書き換えてみよう！',
    answerPath: {
      steps: ['負の数をひくので符号を変えてたし算にする：$4 + 7$', '計算する：$4 + 7 = 11$'],
      finalAnswerTex: '11',
    },
  },
  sample_j1_linear_eq: {
    problemText: '次の方程式を解きなさい。\n$3x - 4 = 11$',
    hintText: '天秤の左右に同じ数を足して、左辺を $3x$ だけにしてみよう。',
    answerPath: {
      steps: [
        '両辺に $4$ を足す：$3x = 11 + 4$',
        '右辺を整理する：$3x = 15$',
        '両辺を $3$ で割る：$x = 5$',
      ],
      finalAnswerTex: 'x = 5',
    },
  },
  sample_j1_algebraic_expr: {
    problemText: '次の式を簡単にしなさい。\n$5x - (3x - 4)$',
    hintText: '隠れた $-1$ をかっこ内の2つの項それぞれに配って符号を確かめよう。',
    answerPath: {
      steps: ['$-1$ を分配してかっこを外す：$5x - 3x + 4$', '文字が同じ項をまとめる：$2x + 4$'],
      finalAnswerTex: '2x + 4',
    },
  },
  sample_j1_eq_word: {
    problemText: 'ある定価の本を $30\\%$ 引きで買ったら $1,400$ 円でした。定価を求めなさい。',
    hintText: '定価を $x$ 円として、「残りの $70\\%$ ぶん」を小数で表して方程式を立てよう。',
    answerPath: {
      steps: [
        '定価を $x$ 円とすると $0.7x = 1400$',
        '両辺を $10$ 倍する：$7x = 14000$',
        '両辺を $7$ で割る：$x = 2000$',
      ],
      finalAnswerTex: '2000\\text{円}',
    },
  },
  sample_j1_proportion: {
    problemText: '比例 $y = 3x$ のグラフが通る点を2つ答え、右上がりか右下がりか答えなさい。',
    hintText: '$x = 0$ と $x = 1$ を入れて $y$ を確かめ、右に進んだときの上下を見よう。',
    answerPath: {
      steps: [
        '$x = 0$ で $(0, 0)$、$x = 1$ で $(1, 3)$ を通る',
        '比例定数 $3 > 0$ なのでグラフは右上がりの直線',
      ],
      finalAnswerTex: '(0, 0),\\; (1, 3)\\; \\text{（右上がり）}',
    },
  },
  sample_j1_plane_geometry: {
    problemText: '半径 $9$ cm、中心角 $40^\\circ$ のおうぎ形の弧の長さを求めなさい。',
    hintText: 'まず円一周の長さ（直径 $\\times \\pi$）と、$40 \\div 360$ の割合を出してみよう。',
    answerPath: {
      steps: [
        '円一周の長さ：$2 \\times \\pi \\times 9 = 18\\pi$ cm',
        '中心角の割合：$\\frac{40}{360} = \\frac{1}{9}$',
        'かけ合わせる：$18\\pi \\times \\frac{1}{9} = 2\\pi$ cm',
      ],
      finalAnswerTex: '2\\pi\\text{ cm}',
    },
  },

  // 中2 (6)
  sample_j2_linear_func: {
    problemText:
      '一次関数 $y = -x + 4$ の切片と傾きを答え、$x = 2$ のときの $y$ の値を求めなさい。',
    hintText: '式を $y = ax + b$ の形と比べて、「後ろの数」と「$x$ の前の数」を分けて見よう。',
    answerPath: {
      steps: [
        '傾きは $-1$（右に1進むと下に1下がる）、切片は $4$',
        '$x = 2$ を代入：$y = -2 + 4 = 2$',
      ],
      finalAnswerTex: '\\text{傾き}-1,\\; \\text{切片}4,\\; y=2',
    },
  },
  sample_j2_simultaneous_eq: {
    problemText: '次の連立方程式を解きなさい。\n$x + y = 9$\n$x - y = 3$',
    hintText: '2つの式の左どうし・右どうしを足すと、どちらかの文字がきれいに消えるよ！',
    answerPath: {
      steps: [
        '2つの式を足す：$2x = 12 \\implies x = 6$',
        '上の式に代入：$6 + y = 9 \\implies y = 3$',
      ],
      finalAnswerTex: 'x = 6,\\; y = 3',
    },
  },
  sample_j2_literal_eq: {
    problemText: '次の等式を $a$ について解きなさい。\n$l = 2(a + b)$',
    hintText: 'まず左右を入れ替えて、両辺を $2$ で割ってから $b$ を移項してみよう。',
    answerPath: {
      steps: [
        '左右を入れ替える：$2(a + b) = l$',
        '両辺を $2$ で割る：$a + b = \\frac{l}{2}$',
        '$b$ を移項する：$a = \\frac{l}{2} - b$',
      ],
      finalAnswerTex: 'a = \\frac{l}{2} - b',
    },
  },
  sample_j2_parallel_angles: {
    problemText:
      '三角形 $ABC$ で $\\angle A = 45^\\circ$、$\\angle B = 75^\\circ$ のとき、頂点 $C$ の外角を求めなさい。',
    hintText: '「外角＝となり合わない2つの内角の和」を思い出してみよう！',
    answerPath: {
      steps: [
        '外角の性質より $\\angle C\\text{の外角} = \\angle A + \\angle B$',
        '$45^\\circ + 75^\\circ = 120^\\circ$',
      ],
      finalAnswerTex: '120^{\\circ}',
    },
  },
  sample_j2_congruence_proof: {
    problemText:
      '2つの三角形で「3組の角がそれぞれ等しい」だけでは合同と言えない理由を一言で説明しなさい。',
    hintText: '形は同じでも「拡大・縮小」した三角形を作れるか想像してみよう！',
    answerPath: {
      steps: [
        '3つの角が等しくても、辺の長さを変えて拡大・縮小（相似）した三角形がいくらでも作れる',
        '大きさが1通りに決まらないため合同条件にはならない',
      ],
      finalAnswerTex: '\\text{大きさ（辺の長さ）が決まらないため}',
    },
  },
  sample_j2_probability: {
    problemText: '大小2つのさいころを同時に投げるとき、目の和が $4$ になる確率を求めなさい。',
    hintText: '全部で $36$ 通りのうち、（大, 小）の組で和が $4$ になるものを順番に書き出そう。',
    answerPath: {
      steps: [
        '全体の出方は $6 \\times 6 = 36$ 通り',
        '和が $4$ になる組は $(1, 3), (2, 2), (3, 1)$ の $3$ 通り',
        '約分する：$\\frac{3}{36} = \\frac{1}{12}$',
      ],
      finalAnswerTex: '\\frac{1}{12}',
    },
  },

  // 中3 (6)
  sample_j3_quadratic_eq: {
    problemText: '次の二次方程式を解きなさい。\n$x^2 - 7x + 12 = 0$',
    hintText: 'かけて $+12$、たして $-7$ になる2つの整数のペアを探してみよう！',
    answerPath: {
      steps: [
        'かけて $+12$、たして $-7$ になる数は $-3$ と $-4$',
        '因数分解：$(x - 3)(x - 4) = 0$',
        '$x = 3, 4$',
      ],
      finalAnswerTex: 'x = 3, 4',
    },
  },
  sample_j3_square_roots: {
    problemText: '次の式を簡単にしなさい。\n$3\\sqrt{2} + 5\\sqrt{2} - 2\\sqrt{2}$',
    hintText: '同じルートどうしは、文字式の同類項（$3a + 5a - 2a$）と同じ感覚でまとめられるよ！',
    answerPath: {
      steps: ['係数をまとめる：$(3 + 5 - 2)\\sqrt{2}$', '計算する：$6\\sqrt{2}$'],
      finalAnswerTex: '6\\sqrt{2}',
    },
  },
  sample_j3_factorization: {
    problemText: '次の式を因数分解しなさい。\n$3x^2 - 27$',
    hintText: 'まず「共通因数」でくくり出してから、かっこ内が「2乗−2乗」になっていないか見よう。',
    answerPath: {
      steps: ['共通因数 $3$ でくくる：$3(x^2 - 9)$', '和と差の公式：$3(x + 3)(x - 3)$'],
      finalAnswerTex: '3(x + 3)(x - 3)',
    },
  },
  sample_j3_quadratic_func: {
    problemText:
      '関数 $y = 2x^2$ について、$x$ が $1$ から $2$ まで増加するときの変化の割合を求めなさい。',
    hintText: 'まず $x = 1$ と $x = 2$ のときの $y$ の値をそれぞれ出してから、増加量を比べよう！',
    answerPath: {
      steps: [
        '$x = 1$ のとき $y = 2$、$x = 2$ のとき $y = 8$',
        '$x$ の増加量：$2 - 1 = 1$、$y$ の増加量：$8 - 2 = 6$',
        '変化の割合：$\\frac{6}{1} = 6$',
      ],
      finalAnswerTex: '6',
    },
  },
  sample_j3_circle_angles: {
    problemText:
      '同じ弧 $AB$ に対する円周角 $\\angle APB$ が $35^\\circ$ のとき、中心角 $\\angle AOB$ の大きさを求めなさい。',
    hintText: '今回は「円周角」がわかっていて、求めたいのは「中心角」だよ（どっちが2倍かな？）。',
    answerPath: {
      steps: ['中心角は同じ弧の円周角の $2$ 倍', '$\\angle AOB = 35^\\circ \\times 2 = 70^\\circ$'],
      finalAnswerTex: '70^{\\circ}',
    },
  },
  sample_j3_pythagorean: {
    problemText: '直角をはさむ2辺の長さが $6$ cm と $8$ cm の直角三角形の斜辺の長さを求めなさい。',
    hintText: '斜辺を $c$ cm として、$6^2$ と $8^2$ を足した面積を計算してみよう！',
    answerPath: {
      steps: ['$6^2 + 8^2 = c^2 \\implies 36 + 64 = c^2$', '$c^2 = 100$', '$c > 0$ より $c = 10$'],
      finalAnswerTex: '10\\text{ cm}',
    },
  },
};

export const CURATED_TWINS_BY_SAMPLE_ID: Readonly<Record<string, TwinChallengeGenerated>> = {
  ...MATH_TWINS_BY_SAMPLE_ID,
  ...OTHER_SUBJECTS_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_EXTRA_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_BATCH2_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_MATH_ASPECTS_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_ENGLISH_ASPECTS_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_SCIENCE_ASPECTS_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_SOCIAL_ASPECTS_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_JAPANESE_ASPECTS_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_BATCH3_ENGLISH_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_BATCH3_SCIENCE_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_BATCH3_SOCIAL_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_BATCH3_JAPANESE_TWINS_BY_SAMPLE_ID,
  ...LIBRARY_MEXT2021_GAP_TWINS_BY_SAMPLE_ID,
};
