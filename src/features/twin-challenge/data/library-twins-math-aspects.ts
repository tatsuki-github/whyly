import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 66 Math aspect problems
 * (bringing Math to 99/99 and total library to 167/167 curated twins).
 */
export const LIBRARY_MATH_ASPECTS_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  // ===== J1 (22) =====
  sample_j1_signed_add_sub_kb: {
    problemText: '次の計算をしなさい。\n$(+4) + (-9)$',
    hintText: '絶対値の大きい方の符号を付けて、大きい方から小さい方を引こう！',
    answerPath: { steps: ['符号は負、差は $9 - 4 = 5$'], finalAnswerTex: '-5' },
  },
  sample_j1_signed_add_sub_ta: {
    problemText: '基準 $80$ 点との差が $+3, -5, +2$ の3人の平均点は何点ですか？',
    hintText: 'まず3つの差の合計を出し、$3$ で割ってから基準の $80$ に戻そう。',
    answerPath: {
      steps: ['差の合計 $0$、平均 $0$', '$80 + 0 = 80$'],
      finalAnswerTex: '80\\text{点}',
    },
  },
  sample_j1_signed_mul_div_kb: {
    problemText: '次の計算をしなさい。\n$(-15) \\div \\left(-\\frac{5}{2}\\right)$',
    hintText: 'まず同符号だから＋を確定し、割る数を逆数にして約分しよう！',
    answerPath: { steps: ['$15 \\times \\frac{2}{5} = 3 \\times 2 = 6$'], finalAnswerTex: '6' },
  },
  sample_j1_signed_mul_div_ta: {
    problemText: '次の計算をしなさい。\n$-3^2 + (-3)^2$',
    hintText: 'かっこなしはマイナス1回、かっこ付きはマイナスごと2回だよ！',
    answerPath: { steps: ['$-9 + 9 = 0$'], finalAnswerTex: '0' },
  },
  sample_j1_algebraic_expr_kb: {
    problemText: '次の式を文字式のルールで書きなさい。\n$b \\times (-1) \\times a + 5 \\div x$',
    hintText: 'かけ算の $1$ は消してアルファベット順、わり算は分数にしよう！',
    answerPath: { steps: ['$-ab + \\frac{5}{x}$'], finalAnswerTex: '-ab + \\frac{5}{x}' },
  },
  sample_j1_algebraic_expr_ta: {
    problemText: '次の式を1つの分数で簡単にしなさい。\n$\\frac{x + 1}{2} - \\frac{x - 3}{4}$',
    hintText: '分母を $4$ に通分し、後ろの分子にはかっこを付けて符号を配ろう！',
    answerPath: {
      steps: ['$\\frac{2(x+1) - (x-3)}{4} = \\frac{2x+2-x+3}{4}$'],
      finalAnswerTex: '\\frac{x + 5}{4}',
    },
  },
  sample_j1_linear_eq_kb: {
    problemText: '次の方程式を解きなさい。\n$0.3x - 0.6 = 0.9$',
    hintText: '両辺のすべての項を $10$ 倍して整数の式にしてから解こう！',
    answerPath: { steps: ['$3x - 6 = 9 \\implies 3x = 15$'], finalAnswerTex: 'x = 5' },
  },
  sample_j1_linear_eq_ta: {
    problemText: '次の方程式を解きなさい。\n$\\frac{x}{2} + 1 = \\frac{x + 4}{3}$',
    hintText: '真ん中の整数 $+1$ も忘れずに全項を $6$ 倍しよう！',
    answerPath: { steps: ['$3x + 6 = 2x + 8$'], finalAnswerTex: 'x = 2' },
  },
  sample_j1_eq_word_kb: {
    problemText:
      '1本 $50$ 円のえんぴつと $100$ 円のペンを合わせて $7$ 本買って $500$ 円でした。えんぴつは何本？',
    hintText: 'えんぴつ $x$ 本、ペン $(7 - x)$ 本で合計金額の式を立てよう！',
    answerPath: {
      steps: ['$50x + 100(7 - x) = 500 \\implies 50x = 200$'],
      finalAnswerTex: '4\\text{本}',
    },
  },
  sample_j1_eq_word_ta: {
    problemText:
      '妹が分速 $50$ m で出発して $4$ 分後に、姉が分速 $90$ m で追いかけると、姉は何分後に追いつきますか？',
    hintText: '妹の時間 $(x + 4)$、姉の時間 $x$ で「進んだ道のり＝道のり」を作ろう！',
    answerPath: {
      steps: ['$50(x + 4) = 90x \\implies 40x = 200$'],
      finalAnswerTex: '5\\text{分後}',
    },
  },
  sample_j1_proportion_kb: {
    problemText:
      '$y$ は $x$ に比例し、$x = 2$ のとき $y = -10$ です。$y$ を $x$ の式で表しなさい。',
    hintText: '$y = ax$ に $x = 2, y = -10$ を代入して比例定数を出そう！',
    answerPath: { steps: ['$-10 = 2a \\implies a = -5$'], finalAnswerTex: 'y = -5x' },
  },
  sample_j1_proportion_ta: {
    problemText: '点 $(3, -6)$ は比例 $y = -2x$ のグラフ上にありますか？',
    hintText: '右辺の $x$ に $3$ を入れて、左辺の $y$ と合うか確かめよう！',
    answerPath: { steps: ['$-2 \\times 3 = -6$ で一致'], finalAnswerTex: '\\text{ある}' },
  },
  sample_j1_inverse_prop_kb: {
    problemText:
      '$y$ は $x$ に反比例し、$x = 5$ のとき $y = -2$ です。$y$ を $x$ の式で表しなさい。',
    hintText: '反比例は $a = xy$ の掛け算で比例定数が出るよ！',
    answerPath: { steps: ['$a = 5 \\times (-2) = -10$'], finalAnswerTex: 'y = -\\frac{10}{x}' },
  },
  sample_j1_inverse_prop_ta: {
    problemText:
      '反比例 $y = \\frac{4}{x}$ のグラフ上で、$x, y$ がともに整数になる点は何個ありますか？',
    hintText: '$4$ の正の約数だけじゃなく、負の約数も忘れずに数えよう！',
    answerPath: { steps: ['正の約数3個＋負の約数3個'], finalAnswerTex: '6\\text{個}' },
  },
  sample_j1_plane_geometry_kb: {
    problemText: '半径 $6$ cm、中心角 $90^\\circ$ のおうぎ形の面積を求めなさい。',
    hintText: '円の面積に $\\frac{90}{360}$ を掛けて計算しよう！',
    answerPath: {
      steps: ['$36\\pi \\times \\frac{1}{4} = 9\\pi$'],
      finalAnswerTex: '9\\pi\\text{ cm}^2',
    },
  },
  sample_j1_plane_geometry_ta: {
    problemText:
      '半径 $10$ cm、弧の長さ $4\\pi$ cm のおうぎ形の面積を $S = \\frac{1}{2}lr$ で求めなさい。',
    hintText: '弧の長さ $l$ と半径 $r$ を掛けて $2$ で割ろう！',
    answerPath: {
      steps: ['$\\frac{1}{2} \\times 4\\pi \\times 10 = 20\\pi$'],
      finalAnswerTex: '20\\pi\\text{ cm}^2',
    },
  },
  sample_j1_solid_geometry_kb: {
    problemText: '底面の半径 $2$ cm、高さ $9$ cm の円すいの体積を求めなさい。',
    hintText: '$\\frac{1}{3} \\times \\text{底面積} \\times \\text{高さ}$ の順で計算しよう！',
    answerPath: {
      steps: ['$\\frac{1}{3} \\times 4\\pi \\times 9 = 12\\pi$'],
      finalAnswerTex: '12\\pi\\text{ cm}^3',
    },
  },
  sample_j1_solid_geometry_ta: {
    problemText: '母線 $8$ cm、底面の半径 $3$ cm の円すいの側面積を求めなさい。',
    hintText: '中心角なしで $\\pi \\times \\text{母線} \\times \\text{底面半径}$ が使えるよ！',
    answerPath: {
      steps: ['$\\pi \\times 8 \\times 3 = 24\\pi$'],
      finalAnswerTex: '24\\pi\\text{ cm}^2',
    },
  },
  sample_j1_data_basic_kb: {
    problemText: '次の 4 個のデータの中央値を求めなさい。\n$9,\\; 2,\\; 6,\\; 5$',
    hintText: '小さい順に並べてから、真ん中の 2 つの平均を取ろう！',
    answerPath: {
      steps: ['並べ替え：$2, 5, 6, 9$', '$(5 + 6) \\div 2 = 5.5$'],
      finalAnswerTex: '5.5',
    },
  },
  sample_j1_data_basic_ta: {
    problemText:
      'C組（$20$ 人中 $6$ 人）とD組（$50$ 人中 $10$ 人）で、相対度数が大きいのはどちら？',
    hintText: '人数ではなく「人数 ÷ 全体」の小数に直して比べよう！',
    answerPath: { steps: ['C組 $0.30$、D組 $0.20$'], finalAnswerTex: '\\text{C組}' },
  },
  sample_j1_prime_factors_kb: {
    problemText: '$48$ を素因数分解しなさい。',
    hintText: '小さい素数 $2$ で割れなくなるまで順に割っていこう！',
    answerPath: { steps: ['$48 = 16 \\times 3 = 2^4 \\times 3$'], finalAnswerTex: '2^4 \\times 3' },
  },
  sample_j1_prime_factors_ta: {
    problemText:
      '$12$ にできるだけ小さい自然数 $a$ を掛けて整数の $2$ 乗にするには、$a$ をいくつにすればよい？',
    hintText: '$12$ を素因数分解して、ペアになっていない素数を見つけよう！',
    answerPath: { steps: ['$12 = 2^2 \\times 3$ より足りないのは $3$'], finalAnswerTex: '3' },
  },

  // ===== J2 (22) =====
  sample_j2_polynomial_ops_kb: {
    problemText: '次の計算をしなさい。\n$8x^2 y \\div 4x \\times 3y$',
    hintText: '÷の後ろ $4x$ だけ分母に置き、残りは分子にまとめて約分しよう！',
    answerPath: { steps: ['$\\frac{8x^2 y \\times 3y}{4x} = 6xy^2$'], finalAnswerTex: '6xy^2' },
  },
  sample_j2_polynomial_ops_ta: {
    problemText:
      '「奇数と奇数の和が偶数になる」ことを示すとき、2つの奇数を異なる整数 $m, n$ でどう置きますか？',
    hintText: '偶数が $2m$ なら、奇数はそこから $1$ 足す（または引く）形だよ！',
    answerPath: { steps: ['$2m+1$ と $2n+1$ の和は $2(m+n+1)$'], finalAnswerTex: '2m+1,\\; 2n+1' },
  },
  sample_j2_literal_eq_kb: {
    problemText: '次の等式を $a$ について解きなさい。\n$V = \\frac{1}{3}ah$',
    hintText: 'まず両辺を $3$ 倍して分数を消してから、$h$ で割ろう！',
    answerPath: {
      steps: ['$ah = 3V \\implies a = \\frac{3V}{h}$'],
      finalAnswerTex: 'a = \\frac{3V}{h}',
    },
  },
  sample_j2_literal_eq_ta: {
    problemText: '次の等式を $y$ について解きなさい。\n$4x + 2y = 10$',
    hintText: '$4x$ を移項してから、右辺の全部の項を $2$ で割ろう！',
    answerPath: { steps: ['$2y = -4x + 10 \\implies y = -2x + 5$'], finalAnswerTex: 'y = -2x + 5' },
  },
  sample_j2_simultaneous_eq_kb: {
    problemText: '次の連立方程式を解きなさい。\n$y = 3x - 2$\n$x + y = 6$',
    hintText: '下の式の $y$ を $(3x - 2)$ に入れ替えて解こう！',
    answerPath: {
      steps: ['$4x - 2 = 6 \\implies x = 2$', '$y = 4$'],
      finalAnswerTex: 'x = 2,\\; y = 4',
    },
  },
  sample_j2_simultaneous_eq_ta: {
    problemText: '次の連立方程式を解きなさい。\n$x + 2y = 8$\n$x - y = 2$',
    hintText: '下の式を $2$ 倍して足し算で $y$ を消すと符号ミスを防げるよ！',
    answerPath: {
      steps: ['足すと $3x = 12 \\implies x = 4$', '$y = 2$'],
      finalAnswerTex: 'x = 4,\\; y = 2',
    },
  },
  sample_j2_simultaneous_word_kb: {
    problemText:
      '1個 $60$ 円のアメと $100$ 円のガムを合わせて $9$ 個買って $700$ 円でした。アメは何個？',
    hintText: '個数の式と金額の式を2本立てて、$20$ で割って簡単にしよう！',
    answerPath: {
      steps: ['$x + y = 9$, $3x + 5y = 35$', '$y = 4, x = 5$'],
      finalAnswerTex: '5\\text{個}',
    },
  },
  sample_j2_simultaneous_word_ta: {
    problemText:
      '去年合わせて $40$ 人。今年は男子が $10\\%$ 増え、女子が $10\\%$ 減って全体は $42$ 人でした。去年の男子は何人？',
    hintText: '増減式 $0.1x - 0.1y = 2$ を $10$ 倍して足し算しよう！',
    answerPath: {
      steps: ['$x + y = 40$ と $x - y = 20$', '$2x = 60 \\implies x = 30$'],
      finalAnswerTex: '30\\text{人}',
    },
  },
  sample_j2_linear_func_kb: {
    problemText:
      '一次関数 $y = -2x + 7$ で、$x$ の変域が $1 \\leqq x \\leqq 3$ のときの $y$ の変域を求めなさい。',
    hintText: '傾きがマイナスで右下がりだから、出た2つの値を小さい順に並べよう！',
    answerPath: { steps: ['$x=1$ で $5$、$x=3$ で $1$'], finalAnswerTex: '1 \\leqq y \\leqq 5' },
  },
  sample_j2_linear_func_ta: {
    problemText: '水 $30$ L の水槽から毎分 $5$ L ずつ抜くとき、空になるのは何分後ですか？',
    hintText: '$y = -5x + 30$ に「空＝$y = 0$」を入れよう！',
    answerPath: { steps: ['$5x = 30 \\implies x = 6$'], finalAnswerTex: '6\\text{分後}' },
  },
  sample_j2_linear_func_eq_kb: {
    problemText: '傾きが $-1$ で、点 $(2, 5)$ を通る直線の式を求めなさい。',
    hintText: '$y = -x + b$ に $(2, 5)$ を入れて切片 $b$ を出そう！',
    answerPath: { steps: ['$5 = -2 + b \\implies b = 7$'], finalAnswerTex: 'y = -x + 7' },
  },
  sample_j2_linear_func_eq_ta: {
    problemText: '2点 $(2, 5)$ と $(4, 11)$ を通る直線の式を求めなさい。',
    hintText: '傾き $a = \\frac{y_2 - y_1}{x_2 - x_1}$ を出してから $(2, 5)$ を代入しよう！',
    answerPath: {
      steps: ['$a = 3$', '$5 = 6 + b \\implies b = -1$'],
      finalAnswerTex: 'y = 3x - 1',
    },
  },
  sample_j2_parallel_angles_kb: {
    problemText: '六角形の内角の和を求めなさい。',
    hintText: '六角形は1つの頂点から対角線を引くと、三角形がいくつに分かれるかな？',
    answerPath: {
      steps: ['$180^\\circ \\times (6 - 2) = 720^\\circ$'],
      finalAnswerTex: '720^{\\circ}',
    },
  },
  sample_j2_parallel_angles_ta: {
    problemText:
      '平行線の間で、折れ角 $\\angle x$ が上側の錯角 $28^\\circ$ と下側の錯角 $52^\\circ$ に分かれるとき、$\\angle x$ は何度？',
    hintText: '折れ目に平行な補助線を引いて上下の錯角を足し合わせよう！',
    answerPath: { steps: ['$28^\\circ + 52^\\circ = 80^\\circ$'], finalAnswerTex: '80^{\\circ}' },
  },
  sample_j2_congruence_proof_kb: {
    problemText:
      '$\\triangle ABC$ と $\\triangle DEF$ で $BC = EF,\\; \\angle B = \\angle E,\\; \\angle C = \\angle F$ が分かっているときの合同条件は？',
    hintText: '辺がいくつ、角がいくつ与えられているか見てみよう！',
    answerPath: {
      steps: ['1組の辺とその両端の角がそれぞれ等しい'],
      finalAnswerTex: '\\text{1組の辺とその両端の角がそれぞれ等しい}',
    },
  },
  sample_j2_congruence_proof_ta: {
    problemText:
      '$\\triangle PQR \\equiv \\triangle XYZ$ のとき、辺 $PR$ と必ず等しい辺はどれですか？',
    hintText: '1番目と3番目の文字の並びをそのまま写そう！',
    answerPath: { steps: ['1番目 $X$ と3番目 $Z$ を結ぶ辺 $XZ$'], finalAnswerTex: 'XZ' },
  },
  sample_j2_triangles_quads_kb: {
    problemText: '二等辺三角形の底角が $70^\\circ$ のとき、頂角は何度ですか？',
    hintText: '底角が2つとも同じ大きさなので、$180^\\circ$ から2つ分を引こう！',
    answerPath: {
      steps: ['$180^\\circ - 70^\\circ \\times 2 = 40^\\circ$'],
      finalAnswerTex: '40^{\\circ}',
    },
  },
  sample_j2_triangles_quads_ta: {
    problemText:
      '「対角線が垂直に交わる（ただし長さは等しくない）平行四辺形」は何という四角形ですか？',
    hintText: '長方形ではなく、4辺の長さが等しい方の特別な四角形だよ！',
    answerPath: { steps: ['ひし形'], finalAnswerTex: '\\text{ひし形}' },
  },
  sample_j2_probability_kb: {
    problemText: '硬貨2枚を同時に投げるとき、2枚とも表になる確率を求めなさい。',
    hintText: '2枚を区別して全4通りのうち、何通り当たるか数えよう！',
    answerPath: { steps: ['4通り中の1通り'], finalAnswerTex: '\\frac{1}{4}' },
  },
  sample_j2_probability_ta: {
    problemText: '硬貨を2枚同時に投げるとき、少なくとも1枚は表が出る確率を求めなさい。',
    hintText: '反対の「全部裏（1通り）」の確率を全体 $1$ から引こう！',
    answerPath: { steps: ['$1 - \\frac{1}{4} = \\frac{3}{4}$'], finalAnswerTex: '\\frac{3}{4}' },
  },
  sample_j2_parallelogram_cond_kb: {
    problemText:
      '四角形 $ABCD$ で $OA=OC=OB=OD$ が成り立つとき、平行四辺形の中でもさらに何という四角形ですか？',
    hintText: '中点で交わるだけでなく、2本の対角線の「全体の長さ」も等しいよ！',
    answerPath: {
      steps: ['対角線が等しく中点で交わるので長方形'],
      finalAnswerTex: '\\text{長方形}',
    },
  },
  sample_j2_parallelogram_cond_ta: {
    problemText:
      '「2組の向かい合う辺がそれぞれ等しい四角形」は平行四辺形と言えますか？（言える／言えない）',
    hintText: '5つの条件に入っているかどうか思い出してみよう！',
    answerPath: {
      steps: ['平行四辺形になる5条件の1つなので言える'],
      finalAnswerTex: '\\text{言える}',
    },
  },

  // ===== J3 (22) =====
  sample_j3_expand_poly_kb: {
    problemText: '次の式を展開しなさい。\n$(x + 7)(x - 7)$',
    hintText: '真ん中が消える和と差の公式「前² − 後²」を使おう！',
    answerPath: { steps: ['$x^2 - 49$'], finalAnswerTex: 'x^2 - 49' },
  },
  sample_j3_expand_poly_ta: {
    problemText: '次の式を展開しなさい。\n$(x - 4)^2$',
    hintText: '真ん中の $-2ab$ を落とさず、末尾の符号に気をつけよう！',
    answerPath: { steps: ['$x^2 - 8x + 16$'], finalAnswerTex: 'x^2 - 8x + 16' },
  },
  sample_j3_factorization_kb: {
    problemText: '次の式を因数分解しなさい。\n$x^2 + 6x + 8$',
    hintText: 'かけて $8$、たして $6$ のペアを先にかけ算から探そう！',
    answerPath: { steps: ['2 と 4'], finalAnswerTex: '(x + 2)(x + 4)' },
  },
  sample_j3_factorization_ta: {
    problemText: '次の式を因数分解しなさい。\n$x^2 - x - 12$',
    hintText: '積が負だから異符号！差が $1$ で大きい方にマイナスが付くよ。',
    answerPath: { steps: ['$-4$ と $+3$'], finalAnswerTex: '(x - 4)(x + 3)' },
  },
  sample_j3_square_roots_kb: {
    problemText: '次の式の分母を有理化しなさい。\n$\\frac{10}{\\sqrt{5}}$',
    hintText: '分母と分子の両方に $\\sqrt{5}$ を掛けて最後に約分しよう！',
    answerPath: { steps: ['$\\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$'], finalAnswerTex: '2\\sqrt{5}' },
  },
  sample_j3_square_roots_ta: {
    problemText: '次の式を簡単にしなさい。\n$\\sqrt{27} - \\sqrt{12}$',
    hintText: 'どちらも $a\\sqrt{b}$ の形に直して、同じルートどうしにそろえてから引き算しよう！',
    answerPath: { steps: ['$3\\sqrt{3} - 2\\sqrt{3} = \\sqrt{3}$'], finalAnswerTex: '\\sqrt{3}' },
  },
  sample_j3_quadratic_eq_kb: {
    problemText: '次の二次方程式を解きなさい。\n$(x + 2)^2 = 16$',
    hintText: 'まず右辺に $\\pm$ を付けて平方根を取り、2つの道に分けよう！',
    answerPath: {
      steps: ['$x + 2 = \\pm 4 \\implies x = -2 \\pm 4$'],
      finalAnswerTex: 'x = 2, -6',
    },
  },
  sample_j3_quadratic_eq_ta: {
    problemText: '次の二次方程式を解きなさい。\n$x^2 = 7x$',
    hintText: '両辺を $x$ で割らず、左辺へ移項して $x$ でくくろう！',
    answerPath: { steps: ['$x(x - 7) = 0$'], finalAnswerTex: 'x = 0, 7' },
  },
  sample_j3_quadratic_formula_kb: {
    problemText: '解の公式を使って次の二次方程式を解きなさい。\n$x^2 - 2x - 2 = 0$',
    hintText: '$a = 1, b = -2, c = -2$ をかっこ付きで公式に入れて最後に約分しよう！',
    answerPath: {
      steps: ['$x = \\frac{2 \\pm \\sqrt{12}}{2} = 1 \\pm \\sqrt{3}$'],
      finalAnswerTex: 'x = 1 \\pm \\sqrt{3}',
    },
  },
  sample_j3_quadratic_formula_ta: {
    problemText: '次の式を正しく約分しなさい。\n$\\frac{8 \\pm 4\\sqrt{3}}{4}$',
    hintText: '分子の両方の項を分母の $4$ で割ろう！',
    answerPath: {
      steps: ['$\\frac{8}{4} \\pm \\frac{4\\sqrt{3}}{4}$'],
      finalAnswerTex: '2 \\pm \\sqrt{3}',
    },
  },
  sample_j3_quadratic_func_kb: {
    problemText:
      '関数 $y = x^2$ で、$x$ の変域が $-3 \\leqq x \\leqq 2$ のときの $y$ の変域を求めなさい。',
    hintText: '変域に $0$ が入っているので、最小値と「0から遠い端」を確認しよう！',
    answerPath: {
      steps: ['最小値 $0$、最大値は $x=-3$ で $9$'],
      finalAnswerTex: '0 \\leqq y \\leqq 9',
    },
  },
  sample_j3_quadratic_func_ta: {
    problemText:
      '関数 $y = 3x^2$ で、$x$ が $-2$ から $4$ まで増加するときの変化の割合を求めなさい。',
    hintText: '定義どおり、または $a(p + q)$ で検算しよう！',
    answerPath: { steps: ['$3 \\times (-2 + 4) = 6$'], finalAnswerTex: '6' },
  },
  sample_j3_similarity_kb: {
    problemText:
      '相似比が $3 : 4$ の相似な図形で、小さい方の辺が $9$ cm のとき、対応する大きい方の辺は何 cm ですか？',
    hintText: '$3 : 4 = 9 : x$ の比例式を立てて解こう！',
    answerPath: { steps: ['$3x = 36 \\implies x = 12$'], finalAnswerTex: '12\\text{ cm}' },
  },
  sample_j3_similarity_ta: {
    problemText: '相似比が $1 : 2$ の立体のとき、表面積比と体積比をそれぞれ答えなさい。',
    hintText: '面積は2乗、体積は3乗だよ！',
    answerPath: { steps: ['面積比 $1^2:2^2$、体積比 $1^3:2^3$'], finalAnswerTex: '1:4,\\; 1:8' },
  },
  sample_j3_circle_angles_kb: {
    problemText:
      '直径 $AB$ に対する円周角 $\\angle APB$ のある直角三角形で、$\\angle PAB = 40^\\circ$ のとき $\\angle PBA$ は何度？',
    hintText: '直径の円周角は $90^\\circ$ だから残りの角は引き算1回だよ！',
    answerPath: { steps: ['$90^\\circ - 40^\\circ = 50^\\circ$'], finalAnswerTex: '50^{\\circ}' },
  },
  sample_j3_circle_angles_ta: {
    problemText:
      '円に内接する四角形 $ABCD$ で $\\angle B = 105^\\circ$ のとき、対角 $\\angle D$ は何度ですか？',
    hintText: '円に内接する四角形の向かい合う角を足すといつでも $180^\\circ$！',
    answerPath: { steps: ['$180^\\circ - 105^\\circ = 75^\\circ$'], finalAnswerTex: '75^{\\circ}' },
  },
  sample_j3_pythagorean_kb: {
    problemText: '斜辺が $10$ cm、1辺が $6$ cm の直角三角形の残りの辺の長さを求めなさい。',
    hintText: '$x^2 = 10^2 - 6^2$ で引き算しよう！',
    answerPath: { steps: ['$x^2 = 64 \\implies x = 8$'], finalAnswerTex: '8\\text{ cm}' },
  },
  sample_j3_pythagorean_ta: {
    problemText: '1辺が $4$ cm の正三角形の高さを求めなさい。',
    hintText: '半分に割った直角三角形の比 $1 : \\sqrt{3} : 2$ を使おう！',
    answerPath: {
      steps: ['底辺半分 $2$ cm、高さ $2\\sqrt{3}$ cm'],
      finalAnswerTex: '2\\sqrt{3}\\text{ cm}',
    },
  },
  sample_j3_pythagorean_space_kb: {
    problemText: '母線が $5$ cm、底面の半径が $3$ cm の円すいの高さを求めなさい。',
    hintText: '断面で母線が斜辺になるので $h^2 = 5^2 - 3^2$ だよ！',
    answerPath: { steps: ['$h^2 = 16 \\implies h = 4$'], finalAnswerTex: '4\\text{ cm}' },
  },
  sample_j3_pythagorean_space_ta: {
    problemText:
      '展開図で縦 $3$ cm、横 $4$ cm の直角三角形ができたとき、斜めに張ったひもの最短の長さは何 cm ですか？',
    hintText: '直角を挟む2辺から三平方の定理で斜辺を出そう！',
    answerPath: { steps: ['$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$'], finalAnswerTex: '5\\text{ cm}' },
  },
  sample_j3_sampling_kb: {
    problemText:
      '印つき $50$ 個を戻した箱から $30$ 個取ると $6$ 個に印がありました。全体はおよそ何個ですか？',
    hintText: '$x : 50 = 30 : 6$ の比例式を解こう！',
    answerPath: {
      steps: ['$6x = 1500 \\implies x = 250$'],
      finalAnswerTex: '\\text{およそ }250\\text{個}',
    },
  },
  sample_j3_sampling_ta: {
    problemText:
      'テレビ番組の「視聴率調査」と「選挙の投票開票」で、標本調査を使うのはどちらですか？',
    hintText: '全員を数えなければ成立しない方と、一部から推定する方を分けよう！',
    answerPath: {
      steps: ['視聴率調査は標本調査、開票は全数調査'],
      finalAnswerTex: '\\text{視聴率調査}',
    },
  },
};
