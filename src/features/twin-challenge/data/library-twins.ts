import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin problems matched 1:1 to all 47 newly added library problems
 * across all 5 junior-high subjects (bringing curated twins to 77/77 = 100%).
 */
export const LIBRARY_EXTRA_TWINS_BY_SAMPLE_ID: Readonly<Record<string, TwinChallengeGenerated>> = {
  // Math (11)
  sample_j1_signed_mul_div: {
    problemText: '次の2つの計算をしなさい。\n$(-2)^3$ と $-2^3$、および $(-4)^2$ と $-4^2$',
    hintText: 'かっこがあるときとないときで、「マイナス記号が何回かけられるか」数えよう！',
    answerPath: {
      steps: [
        '$(-2)^3 = -8$, $-2^3 = -8$（奇数乗ではどちらも負）',
        '$(-4)^2 = 16$, $-4^2 = -16$（偶数乗ではかっこ有無で符号が逆になる）',
      ],
      finalAnswerTex: '-8,\\; -8,\\; 16,\\; -16',
    },
  },
  sample_j1_inverse_prop: {
    problemText:
      '反比例 $y = \\frac{18}{x}$ で $x = 3$ のときの $y$ と、$x = -6$ のときの $y$ を求めなさい。',
    hintText: 'かけ算の形 $xy = 18$ にして、$x$ と掛けて $18$ になるペアを探してみよう。',
    answerPath: {
      steps: ['$x = 3$ のとき $y = 18 \\div 3 = 6$', '$x = -6$ のとき $y = 18 \\div (-6) = -3$'],
      finalAnswerTex: 'y = 6,\\; y = -3',
    },
  },
  sample_j1_solid_geometry: {
    problemText: '底面積が $24\\text{ cm}^2$、高さが $7\\text{ cm}$ の三角すいの体積を求めなさい。',
    hintText: 'まず「柱」の体積に $\\frac{1}{3}$ をかけ、$24$ と $3$ を先に約分しよう！',
    answerPath: {
      steps: ['$V = \\frac{1}{3} \\times 24 \\times 7 = 8 \\times 7 = 56$'],
      finalAnswerTex: '56\\text{ cm}^3',
    },
  },
  sample_j1_data_basic: {
    problemText: '次の5つの記録の中央値と平均値を求めなさい。\n$10,\\; 12,\\; 14,\\; 14,\\; 50$',
    hintText: 'すでに小さい順に並んでいるので、真ん中（3番目）と合計÷5を比べよう。',
    answerPath: {
      steps: [
        '中央値：3番目の値で $14$',
        '平均値：$(10 + 12 + 14 + 14 + 50) \\div 5 = 100 \\div 5 = 20$',
      ],
      finalAnswerTex: '\\text{中央値 } 14\\text{，平均値 } 20',
    },
  },
  sample_j2_polynomial_ops: {
    problemText: '次の計算をしなさい。\n$(6a - 3b) - (2a - 7b)$',
    hintText: '後ろのかっこの前のマイナスを、$2a$ だけでなく $-7b$ にも配ろう！',
    answerPath: {
      steps: ['かっこを外す：$6a - 3b - 2a + 7b$', '同類項をまとめる：$4a + 4b$'],
      finalAnswerTex: '4a + 4b',
    },
  },
  sample_j2_simultaneous_word: {
    problemText:
      '1本 100 円の鉛筆と 1個 60 円の消しゴムを合わせて 8 個買って 640 円でした。鉛筆は何本ですか？',
    hintText: '鉛筆 $x$ 本、消しゴム $y$ 個として「個数の式」と「金額の式」の2本を立てよう。',
    answerPath: {
      steps: [
        '$x + y = 8$、$100x + 60y = 640$',
        '$10x + 6y = 64$ から $6x + 6y = 48$ を引くと $4x = 16$ より $x = 4$',
      ],
      finalAnswerTex: '4\\text{本}',
    },
  },
  sample_j2_linear_func_eq: {
    problemText: '2直線 $y = 3x - 2$ と $y = x + 4$ の交点の座標を求めなさい。',
    hintText: '同じ $y$ の値で交わるので、右辺どうしを「$=$」で結んでみよう。',
    answerPath: {
      steps: ['$3x - 2 = x + 4 \\implies 2x = 6 \\implies x = 3$', '$y = 3 + 4 = 7$'],
      finalAnswerTex: '(3, 7)',
    },
  },
  sample_j2_triangles_quads: {
    problemText: '頂角が $50^\\circ$ の二等辺三角形で、1つの底角の大きさは何度ですか？',
    hintText: '三角形の内角の和 $180^\\circ$ から頂角を引き、残りを等しい2つの角で分けよう。',
    answerPath: {
      steps: [
        '底角2つの和：$180^\\circ - 50^\\circ = 130^\\circ$',
        '1つの底角：$130^\\circ \\div 2 = 65^\\circ$',
      ],
      finalAnswerTex: '65^{\\circ}',
    },
  },
  sample_j3_expand_poly: {
    problemText: '次の式を展開しなさい。\n$(x - 4)(x + 7)$',
    hintText: '「$-4$ と $+7$ の和」が真ん中、「積」が最後にくるよ（符号に注意！）。',
    answerPath: {
      steps: ['和は $-4 + 7 = +3$、積は $(-4) \\times 7 = -28$', '$x^2 + 3x - 28$'],
      finalAnswerTex: 'x^2 + 3x - 28',
    },
  },
  sample_j3_similarity: {
    problemText:
      '相似比が $2 : 3$ の2つの三角形があります。小さい方の面積が $12\\text{ cm}^2$ のとき、大きい方の面積を求めなさい。',
    hintText: 'まず相似比をそれぞれ2乗して面積比を出してから比例式を立てよう！',
    answerPath: {
      steps: ['面積比は $2^2 : 3^2 = 4 : 9$', '$4 : 9 = 12 : x$ より $4x = 108 \\implies x = 27$'],
      finalAnswerTex: '27\\text{ cm}^2',
    },
  },
  sample_j3_sampling: {
    problemText:
      '袋の中の白いビー玉を推定するため、印つきビー玉 $30$ 個をよく混ぜて $50$ 個取り出したら印つきが $3$ 個でした。袋にはもともと約何個のビー玉がありましたか？',
    hintText: '全体の数を $x$ 個とすると、全体と標本の割合がそろう比例式が立てられるよ。',
    answerPath: {
      steps: [
        '$x : 30 = 50 : 3$ より $3x = 1500 \\implies x = 500$（印つきを含むと約500個、元は約470個）',
      ],
      finalAnswerTex: '\\text{約 } 470\\text{個（印つき含め約500個）}',
    },
  },

  // English (9)
  sample_eng_j1_be_vs_do: {
    problemText: '次の文の誤りを直しなさい。\nHe is likes music.',
    hintText: '「好き（likes）」という一般動詞がもうあるとき、be動詞はどうするかな？',
    answerPath: {
      steps: ['likes が一般動詞なので is を外す', 'He likes music.'],
      finalAnswerTex: '\\text{He likes music.}',
    },
  },
  sample_eng_j1_progressive: {
    problemText: '「私たちは今、昼ごはんを食べています」を英語にしなさい（eat を使う）。',
    hintText: 'We に対応する be動詞＋eat の ing 形を組み合わせよう！',
    answerPath: {
      steps: ['We に合う be動詞は are', 'We are eating lunch now.'],
      finalAnswerTex: '\\text{We are eating lunch now.}',
    },
  },
  sample_eng_j1_past_tense: {
    problemText:
      '次の文の（　）から正しい形を選びなさい。\nShe didn’t ( watch / watched ) TV last night.',
    hintText: 'didn’t がもう過去のサインを持っているよ！',
    answerPath: {
      steps: ['didn’t が過去を表しているため後ろは原形', 'watch'],
      finalAnswerTex: '\\text{watch}',
    },
  },
  sample_eng_j2_future: {
    problemText:
      'ドアホンが鳴って「あ、私が出るよ！」と今その場で決めたとき、will と be going to のどちらが自然ですか？',
    hintText: '前から予定していたことか、その瞬間に決めた意志か比べよう。',
    answerPath: {
      steps: ["その場の意志・決断なので will が自然（I'll get it!）"],
      finalAnswerTex: '\\text{will}',
    },
  },
  sample_eng_j2_infinitive: {
    problemText: '次の英文の to study はどの用法ですか？\nHe went to the library to study history.',
    hintText: '「歴史を勉強する〇〇に」と、行った目的を説明しているよ。',
    answerPath: {
      steps: ['動詞 went の目的（〜するために）を表しているので副詞的用法'],
      finalAnswerTex: '\\text{副詞的用法（〜するために）}',
    },
  },
  sample_eng_j2_comparison: {
    problemText: '次の2語の比較級を作りなさい。\nfast / useful',
    hintText: '声に出してひと息で言いやすい短い語と、そうでない語に分けよう！',
    answerPath: {
      steps: ['fast は短いので faster', 'useful は -ful 型の語なので more useful'],
      finalAnswerTex: '\\text{faster / more useful}',
    },
  },
  sample_eng_j3_passive: {
    problemText:
      '「この歌は多くの人に愛されています（現在）」を英語にするとき、is / was のどちらを選びますか？',
    hintText: '受け身の「時間」を決めるのは be動詞。今回は現在の話だよ。',
    answerPath: {
      steps: ['主語 this song（単数）かつ現在なので is（This song is loved by many people.）'],
      finalAnswerTex: '\\text{is}',
    },
  },
  sample_eng_j3_participle: {
    problemText:
      '「公園で走っている少年」で、running と run のどちらを使って名詞を後ろから説明しますか？',
    hintText: '少年は「自分で走っている」側かな、それとも「走らされた」側かな？',
    answerPath: {
      steps: ['能動（〜している）なので現在分詞 running（a boy running in the park）'],
      finalAnswerTex: '\\text{running}',
    },
  },
  sample_eng_j3_relative_pronoun: {
    problemText:
      '次の2文を1文につなぐとき、who と which（または that）のどれを使いますか？\nI know the girl. / She plays the piano well.',
    hintText: '2文目の She が指している「the girl」は人かな、モノかな？',
    answerPath: {
      steps: [
        '先行詞が人（the girl）なので who（または that）',
        'I know the girl who plays the piano well.',
      ],
      finalAnswerTex: '\\text{who (or that)}',
    },
  },

  // Science (9)
  sample_sci_j1_plants: {
    problemText:
      '暗い部屋に置いた植物が出す気体は、酸素と二酸化炭素のどちらが多いですか？理由も一言で答えよう。',
    hintText: '光がないとき、光合成と呼吸のどちらだけが動いているかな？',
    answerPath: {
      steps: ['光がないと光合成は止まるが呼吸は続くため、酸素を吸って二酸化炭素を出す'],
      finalAnswerTex: '\\text{二酸化炭素（呼吸だけ行うため）}',
    },
  },
  sample_sci_j1_light_sound: {
    problemText: '同じ高さのまま音を大きくしたとき、オシロスコープの波形はどう変化しますか？',
    hintText: '縦の幅（振幅）と横の数（振動数）のどちらだけが変わるか考えよう！',
    answerPath: {
      steps: ['高さ（振動数）が同じなので波の数は同じ、縦のふれ幅（振幅）だけが大きくなる'],
      finalAnswerTex: '\\text{山と山の間隔は同じで振幅が大きくなる}',
    },
  },
  sample_sci_j1_pressure: {
    problemText:
      '重さ $6\\text{ N}$ の物体を、面積 $0.02\\text{ m}^2$ の面を下にして置いたときの圧力は何 Pa ですか？',
    hintText: '圧力＝力（N）÷面積（m²）。小数の割り算は分母分子を100倍すると楽だよ！',
    answerPath: {
      steps: ['$6 \\div 0.02 = 600 \\div 2 = 300$'],
      finalAnswerTex: '300\\text{ Pa}',
    },
  },
  sample_sci_j2_chemical_reaction: {
    problemText: '炭素（C）が燃えて二酸化炭素（CO₂）になる化学反応式を書きなさい。',
    hintText: 'まず左右の C と O の数が最初から一致しているか数えてみよう！',
    answerPath: {
      steps: [
        'C が1個ずつ、O が2個ずつで左右すでに一致する',
        '$\\text{C} + \\text{O}_2 \\to \\text{CO}_2$',
      ],
      finalAnswerTex: '\\text{C} + \\text{O}_2 \\to \\text{CO}_2',
    },
  },
  sample_sci_j2_cells_body: {
    problemText:
      'タマネギの表皮細胞とヒトのほおの内側の細胞を比べたとき、両方に共通する3つのつくりを答えなさい。',
    hintText: '植物だけの「壁・キッチン・大きな水タンク」を除いた基本パーツだよ。',
    answerPath: {
      steps: ['核・細胞膜・細胞質の3つが共通'],
      finalAnswerTex: '\\text{核・細胞膜・細胞質}',
    },
  },
  sample_sci_j2_weather: {
    problemText: '温暖前線が通過したあと、気温と風向きはどう変化しやすいですか？',
    hintText: '暖かい空気が冷たい空気の上を通り過ぎたあと、地面付近にはどちらの空気が残るかな？',
    answerPath: {
      steps: ['地面付近が暖気におおわれるため気温が上がり、風向きは南寄りに変わりやすい'],
      finalAnswerTex: '\\text{気温が上がり南寄りの風に変わる}',
    },
  },
  sample_sci_j3_genetics: {
    problemText: '孫の代（Aa × Aa）が 400 個できたとき、理論上しわの種子（aa）は約何個できますか？',
    hintText: '丸：しわ の個数の比（3:1）を思い出し、全体400を4等分しよう。',
    answerPath: {
      steps: ['全体のうち 1/4 が aa になる', '$400 \\times \\frac{1}{4} = 100$'],
      finalAnswerTex: '\\text{約 } 100\\text{個}',
    },
  },
  sample_sci_j3_motion_energy: {
    problemText:
      '摩擦のない斜面の上から球を静かに転がすと、いちばん下で位置エネルギーはどうなりますか？',
    hintText: '高さが 0 になった分は、ぜんぶどのエネルギーに生まれ変わるかな？',
    answerPath: {
      steps: ['位置エネルギーは最小（0）になり、その分すべて運動エネルギーに変わる'],
      finalAnswerTex: '\\text{すべて運動エネルギーに変わる}',
    },
  },
  sample_sci_j3_astronomy: {
    problemText:
      '月が太陽のちょうど反対側（太陽−地球−月の順）にあるとき、地球からは何という形の月が見えますか？',
    hintText: '地球のすぐ後ろから太陽の光が月の正面全体を照らす配置だよ！',
    answerPath: {
      steps: ['月の光っている面がまるごと地球を向くため満月'],
      finalAnswerTex: '\\text{満月}',
    },
  },

  // Social (9)
  sample_soc_j1_climate: {
    problemText:
      'ある都市の雨温図で、7月の気温が一番低く1月の気温が一番高いとき、北半球と南半球のどちらにありますか？',
    hintText: '日本（北半球）では7〜8月が夏だよね。ちょうど季節が逆になっているよ！',
    answerPath: {
      steps: ['7月が冬・1月が夏になるのは南半球'],
      finalAnswerTex: '\\text{南半球}',
    },
  },
  sample_soc_j1_ancient_japan: {
    problemText:
      '平安時代に天皇が幼いときに政治を代行する役職を何といいますか？（成人のあとを補佐する役職も答えよう）',
    hintText: '「せっしょう」と「かんぱく」のセットを思い出してみよう。',
    answerPath: {
      steps: ['天皇が幼いとき＝摂政、成人後＝関白'],
      finalAnswerTex: '\\text{摂政・関白}',
    },
  },
  sample_soc_j1_kamakura_muromachi: {
    problemText:
      '元寇のあと、苦しくなった御家人を救うために鎌倉幕府が出した「借金帳消し令」を何といいますか？',
    hintText: '1297年（永仁の年）に出された有名な命令だよ。',
    answerPath: {
      steps: ['永仁の徳政令'],
      finalAnswerTex: '\\text{永仁の徳政令}',
    },
  },
  sample_soc_j2_japan_regions: {
    problemText: '夏の季節風は主にどの方角から吹き、日本のどの側に雨を降らせやすいですか？',
    hintText: '冬（北西の風→日本海側）とちょうど海と向きが逆だよ！',
    answerPath: {
      steps: ['夏は太平洋側から南東の季節風が吹き、太平洋側に雨を降らせやすい'],
      finalAnswerTex: '\\text{南東から吹き、太平洋側に雨}',
    },
  },
  sample_soc_j2_sengoku_edo: {
    problemText: '参勤交代を武家諸法度で義務づけた江戸幕府の3代将軍は誰ですか？',
    hintText: '「生まれながらの将軍」と呼ばれた3代目だよ。',
    answerPath: {
      steps: ['徳川家光'],
      finalAnswerTex: '\\text{徳川家光}',
    },
  },
  sample_soc_j2_modern_wars: {
    problemText: '日露戦争の講和条約（1905年）の名前を答えなさい。',
    hintText: 'アメリカの仲介で結ばれた条約だよ（日清＝下関条約と区別しよう）。',
    answerPath: {
      steps: ['ポーツマス条約'],
      finalAnswerTex: '\\text{ポーツマス条約}',
    },
  },
  sample_soc_j3_showa_postwar: {
    problemText: '日本国憲法が「施行（実際に効力が発生）」されたのは何年何月何日ですか？',
    hintText: '公布（1946年11月3日）のちょうど半年後で、今の憲法記念日の日だよ！',
    answerPath: {
      steps: ['1947年5月3日'],
      finalAnswerTex: '\\text{1947年5月3日}',
    },
  },
  sample_soc_j3_constitution: {
    problemText:
      '日本国憲法第25条に書かれた「すべて国民は、健康で文化的な最低限度の生活を営む権利を有する」は何権ですか？',
    hintText: '国に支援や保障を求める権利（社会権）の代表的な1つだよ。',
    answerPath: {
      steps: ['生存権（社会権のひとつ）'],
      finalAnswerTex: '\\text{生存権}',
    },
  },
  sample_soc_j3_market_economy: {
    problemText:
      'お店に品物が売れ残っているとき（供給＞需要）、価格は上がる方向・下がる方向のどちらに動きますか？',
    hintText: '夕方のスーパーで余ったお惣菜にどんなシールが貼られるか思い出そう！',
    answerPath: {
      steps: ['売り手同士が値下げ競争をするため、価格は下がる方向へ動く'],
      finalAnswerTex: '\\text{下がる方向}',
    },
  },

  // Japanese (9)
  sample_jpn_j1_sentence_structure: {
    problemText: '次の文の主語と述語を答えなさい。\n「朝早く、公園を大きな犬が走った。」',
    hintText: 'まず文末の述語を見つけて、「何が？」と逆算しよう！',
    answerPath: {
      steps: ['述語＝走った', '何が走った？→犬が'],
      finalAnswerTex: '\\text{主語＝犬が／述語＝走った}',
    },
  },
  sample_jpn_j1_fiction_reading: {
    problemText:
      '小説で「こぶしを強く握りしめた」という描写から直接読み取れるのは、どんな気持ちのサインですか？',
    hintText: '体の反応から「おだやか」か「強い悔しさ・決意」かを考えよう。',
    answerPath: {
      steps: ['悔しさ・怒り・強い決意などの緊張・高ぶりの表れ（前後の出来事と合わせて特定する）'],
      finalAnswerTex: '\\text{悔しさ・怒り・強い決意など}',
    },
  },
  sample_jpn_j1_expository_main_idea: {
    problemText:
      '次のうち、説明文で筆者の結論・要約の直前に置かれやすい接続語はどれですか？\n「たとえば / つまり / また」',
    hintText: '「ここまでの話を一言でまとめると！」の役割の語を選ぼう。',
    answerPath: {
      steps: ['つまり（要約・結論の合図）'],
      finalAnswerTex: '\\text{つまり}',
    },
  },
  sample_jpn_j2_conjugation: {
    problemText: '動詞「見る」「帰る」の活用の種類を「ない」を付けて答えなさい。',
    hintText: '「帰る」は見た目が「いる・える」っぽいけど、必ず「ない」を付けて確かめてね！',
    answerPath: {
      steps: ['見（イ段）ない → 上一段活用', '帰ら（ア段）ない → 五段活用'],
      finalAnswerTex: '\\text{見る＝上一段／帰る＝五段}',
    },
  },
  sample_jpn_j2_argument_structure: {
    problemText:
      '「スマホを長時間使うと睡眠時間が減る」という具体例は、どんな抽象的な主張を支える根拠になりそうですか？',
    hintText: '具体例を1つ上の大きな言葉（生活習慣・ルール等）に言い換えてみよう。',
    answerPath: {
      steps: ['例：デジタル機器とのつき合い方・使用時間にはルールづくりが大切である'],
      finalAnswerTex: '\\text{使用時間の管理や生活習慣の大切さ}',
    },
  },
  sample_jpn_j2_kobun_basics: {
    problemText: '古文の「かほ（顔）」「言ふ」を現代仮名遣いに直しなさい。',
    hintText: 'どちらも先頭ではない「は行」の文字だよ！',
    answerPath: {
      steps: ['「ほ」→「お」で「かお」', '「ふ」→「う」で「いう」（発音は「ゆう」）'],
      finalAnswerTex: '\\text{かお／いう}',
    },
  },
  sample_jpn_j3_kanji_idioms: {
    problemText:
      '次の二字熟語を「修飾関係」と「目的語関係（〜を）」に分けなさい。\n「登山」「高層」',
    hintText: '訓読みにほぐして「山に登る」「高い層」と比べてみよう！',
    answerPath: {
      steps: ['登山＝山に（を）登る（述語＋目的語/補語）', '高層＝高い層（上から修飾）'],
      finalAnswerTex: '\\text{登山＝動作＋対象／高層＝修飾}',
    },
  },
  sample_jpn_j3_essay_writing: {
    problemText:
      '意見文の説得力を上げるため、「私は〇〇に賛成だ。」のすぐ次に置くとよい内容はどれですか？',
    hintText: '結論を言い切ったあと、相手が最初に知りたくなるのは「どうして？」だよ！',
    answerPath: {
      steps: ['結論のすぐ次は理由・根拠（なぜなら〜）と具体例を置く'],
      finalAnswerTex: '\\text{理由・根拠（具体例）}',
    },
  },
  sample_jpn_j3_poetry: {
    problemText:
      '「古池や かわず飛びこむ 水の音」で使われている文末の表現技法と、その効果を1つ答えなさい。',
    hintText: '最後の言葉「音」は何という品詞で終わっているかな？',
    answerPath: {
      steps: [
        '名詞（体言）の「音」で終わっているため体言止め',
        '静けさの中に響いた音の余韻を印象づける',
      ],
      finalAnswerTex: '\\text{体言止め（余韻・印象の強調）}',
    },
  },
};
