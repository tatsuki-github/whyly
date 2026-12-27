import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Remaining 9 junior-high science units so science covers 12/12 (100%) of the curriculum DAG.
 */
export const SCIENCE_LIBRARY_EXTRA_SEED: readonly SampleProblemSeed[] = [
  // 中1 (3)
  {
    id: 'sample_sci_j1_plants',
    subjectId: 'science',
    unitId: 'sci_j1_plants',
    title: '植物は昼間、呼吸をしていないの？',
    badge: '中2範囲・比較表図解',
    problemText: '植物が昼間に行う光合成と呼吸の関係を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '昼は光合成、夜は呼吸だけと切り替わると思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j1_plants',
      misconceptionDiagnosis: {
        empathyMessage: 'その勘違い、実はいちばん多い超ナイスな疑問だよ！',
        gapSummary:
          '光合成は光がスイッチだけど、**呼吸は生きるための活動なので昼も夜もずっと続いている** んだ。',
      },
      keyFocusPoints: [
        {
          title: '光合成は「光があるときだけ」動く',
          explanation:
            '太陽の光エネルギーを使って、水と二酸化炭素から栄養分（デンプン）と酸素をつくるよ。',
        },
        {
          title: '昼は光合成の勢いが上回る',
          explanation:
            '呼吸も同時に動いているけど、光合成がずっと活発なので外から見ると酸素が増えるように見えるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '24時間営業のエンジンと昼間だけの発電所',
          body: '呼吸は「心臓や電池」みたいなものだから止まったら生きていけないよ。昼間は太陽光発電（光合成）がものすごく元気に動くから、差し引きで酸素がたくさん外に出ていくイメージなんだ。',
        },
        visual: {
          title: '光合成と呼吸を並べて比較',
          body: '働く時間と気体の出入りを表で確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '光合成と呼吸のちがい',
            columns: ['光合成', '呼吸'],
            rows: [
              { label: '働く時間帯', values: ['光があるとき', '昼も夜もずっと'] },
              { label: '吸う気体', values: ['二酸化炭素', '酸素'] },
              { label: '出す気体', values: ['酸素', '二酸化炭素'] },
            ],
          },
        },
        textbook: {
          title: '光合成と呼吸の並行',
          body: '植物は常に呼吸を行っているが、十分な光がある昼間は光合成の速度が呼吸を上回るため、見かけ上は二酸化炭素を吸収し酸素を放出する（現行の学習指導要領では中2の範囲）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '「吸う気体・出す気体」が2つの働きでちょうど逆向きになっているか確かめよう。',
        checkQuestion: '昼間に両方動いているとしたら、外から見てどちらの働きの方が強そうかな？',
      },
      miniTeacherPromptHint: '例：「生きるための呼吸はずっと続いていて、昼は…」で書いてみよう',
      answerPath: {
        steps: [
          '植物は昼も夜も常に呼吸をしている',
          '昼間は光合成も同時に行い、その働きが呼吸を上回るため酸素を放出して見える',
        ],
        finalAnswerTex: '\\text{昼も両方行い、光合成が呼吸を上回る}',
      },
    },
  },
  {
    id: 'sample_sci_j1_light_sound',
    subjectId: 'science',
    unitId: 'sci_j1_light_sound',
    title: '音の「大きさ」と「高さ」は何が違う？',
    badge: '中1・比較表図解',
    problemText:
      'オシロスコープの波形を見て、音の「大きさ」と「高さ」がそれぞれ何で決まるか説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '山が高いと音も高いのかと思って混ざってしまった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j1_light_sound',
      misconceptionDiagnosis: {
        empathyMessage:
          '波の「山が高い」と音の「高い」の言葉が似てるから、めちゃくちゃ混ざりやすいよね！',
        gapSummary:
          '波の **縦のふれ幅（振幅）** が音の大きさ、**横のぎっしり具合（振動数）** が音の高さを決めているよ。',
      },
      keyFocusPoints: [
        {
          title: '縦の広がり＝パワー（大きさ）',
          explanation:
            '弦を強くはじくと大きく揺れるのと同じで、振幅が大きいほど大きな音になるんだ。',
        },
        {
          title: '横の回数＝ふるえる速さ（高さ）',
          explanation:
            '1秒間に何回ふるえるか（Hz）が多いほど、波の山がぎゅっと詰まって高い音になるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ブランコの振れ幅 vs 縄跳びの速さ',
          body: '大きく揺らせばドーンと大きな音が鳴る（振幅）。細かいスピードでカチカチと高速で揺らせば高い声になる（振動数）イメージで覚えよう。',
        },
        visual: {
          title: '波形で見る大きさ・高さ比較',
          body: 'グラフの縦と横のどちらを見ればいいか表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '音の性質と波形の読み方',
            columns: ['音の大きさ', '音の高さ'],
            rows: [
              { label: '決める量', values: ['振幅（ふれ幅）', '振動数（1秒間の回数）'] },
              { label: '波形の見どころ', values: ['山の縦の高さ', '山の横の混み具合'] },
            ],
          },
        },
        textbook: {
          title: '音の3要素（振幅・振動数）',
          body: '音源の振幅が大きいほど音は大きく、1秒間の振動数（単位: Hz）が大きいほど音は高くなる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '「強くたたいたとき」に増えるのは波の縦幅と横の数のどちらかを想像してみよう。',
        checkQuestion: '同じ音の高さのまま声だけ大きくしたら、波の山と山の間隔は変わるかな？',
      },
      miniTeacherPromptHint: '例：「波の縦の幅が大きさで、横の詰まり具合が…」で書いてみよう',
      answerPath: {
        steps: [
          '大きさは振幅（波の縦のふれ幅）で決まる',
          '高さは振動数（1秒あたりの波の数・Hz）で決まる',
        ],
        finalAnswerTex: '\\text{大きさ＝振幅／高さ＝振動数}',
      },
    },
  },
  {
    id: 'sample_sci_j1_pressure',
    subjectId: 'science',
    unitId: 'sci_j1_pressure',
    title: '同じ重さなのに、とがった方が痛い理由は？',
    badge: '中2範囲・ステップ図解',
    problemText:
      '同じ重さのペットボトルでも、キャップを下にした方が手のひらに食い込んで痛く感じます。圧力の考え方で説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '重さが同じなら押す力も同じはずなのに、痛みが違う理由を言葉にできない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j1_pressure',
      misconceptionDiagnosis: {
        empathyMessage: '「同じ重さなのに？」という違和感は、まさに物理の本質への入り口だよ！',
        gapSummary:
          '圧力は「力そのもの」ではなく、**「$1\\text{ m}^2$ あたりに集中する力」** を表しているんだ。',
      },
      keyFocusPoints: [
        {
          title: '力が同じでも「面積」で割り算される',
          explanation: '接する面積が狭いほど、同じ重さが小さな1か所にぎゅっと集中するよ。',
        },
        {
          title: 'スノーシューやスキーが沈まない理由も同じ',
          explanation:
            '逆に面積を広げると1点あたりの力が分散されて、やわらかい雪の上でも沈みにくくなるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '全員分の荷物を1人で持つ vs みんなで分ける',
          body: '同じ 10 kg の荷物でも、広い面で支えればみんなで手分けしている感じ。でも細い1本のキャップで支えると、その小さな範囲だけが全部の重さを引き受けることになるんだ。',
        },
        visual: {
          title: '圧力を求める考え方',
          body: '力と面積のバランスで圧力がどう変わるか整理しよう。',
          diagram: {
            kind: 'step_flow',
            caption: '圧力が大きくなるしくみ',
            steps: [
              { title: '1. 押す力を確認', detail: '同じ物体なら重さ（N）は変わらない' },
              { title: '2. 面積で割る', detail: '面積が小さいほど1か所に集中して圧力が上がる' },
            ],
          },
        },
        textbook: {
          title: '圧力の定義と公式',
          body: '単位面積あたりに垂直にはたらく力を圧力（単位: Pa）といい、力（N）÷ 面積（m²）で求める（現行の学習指導要領では中2の範囲）。',
          formulaTex: 'P = \\frac{F}{S}',
        },
      },
      nextStepHint: {
        firstAction:
          '割り算の分母（面積）をうんと小さくしたとき、答えが大きくなるか小さくなるか試してみよう。',
        checkQuestion: '面積を広げるスノーシューを履くと、雪が受ける圧力はどう変わりそうかな？',
      },
      miniTeacherPromptHint: '例：「同じ力でも接する面積が狭いと、1点に…」で書いてみよう',
      answerPath: {
        steps: [
          '圧力 = 力 ÷ 面積 であり、同じ重さ（力）でも接触面積が小さいほど圧力は大きくなる',
          'キャップ側は底側より面積がずっと小さいため、手のひらへの圧力が大きくなり痛く感じる',
        ],
        finalAnswerTex: '\\text{面積が小さいほど圧力が大きくなるため}',
      },
    },
  },

  // 中2 (3)
  {
    id: 'sample_sci_j2_chemical_reaction',
    subjectId: 'science',
    unitId: 'sci_j2_chemical_reaction',
    title: '化学反応式で「係数」を合わせる理由は？',
    badge: '中2・ステップ図解',
    problemText:
      '水の生成の化学反応式で、$\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$ が誤りである理由を説明して直しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '右辺を H₂O₂ に変えてはいけない理由がピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j2_chemical_reaction',
      misconceptionDiagnosis: {
        empathyMessage: '左右の原子の数をそろえようとした意識はバッチリだよ！',
        gapSummary:
          '物質を表す **小さい数字（化学式そのもの）を変えると別の物質になってしまう** から、必ず **前の大きな数字（係数）** で個数を調整するんだ。',
      },
      keyFocusPoints: [
        {
          title: '化学変化の前後で原子は消えも増えもしない',
          explanation: '質量保存の法則の裏側で、左と右にある各原子の粒の数がぴったり一致するよ。',
        },
        {
          title: '化学式は触らず、セットの数（係数）を増やす',
          explanation:
            '水はいつでも $\\text{H}_2\\text{O}$。$\\text{H}_2\\text{O}_2$ にすると消毒液（過酸化水素）という別物になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ブロックの組み替えルール',
          body: '「赤いブロック1個＋白いブロック2個」が水という完成品。白いブロックが足りないからといって完成品のレシピ自体を書き換えたら別のおもちゃになっちゃうよね。だからセット数（係数）を増やして調整するんだ。',
        },
        visual: {
          title: '係数をそろえる2ステップ',
          body: '酸素の粒をまず合わせてから、水素の粒を見直そう。',
          diagram: {
            kind: 'step_flow',
            caption: '化学反応式の係数を合わせる手順',
            steps: [
              {
                title: '1. O の数をそろえる',
                detail: '右辺の H₂O を複数セットにして O を2個にする',
              },
              {
                title: '2. H の数を合わせ直す',
                detail: '右辺で増えた H の数に合わせて左辺の H₂ を増やす',
              },
            ],
          },
        },
        textbook: {
          title: '化学反応式の作り方',
          body: '反応前後の物質を化学式で書き、物質の化学式は変えずに前の係数のみを調整して、左右の各原子の種類と数を一致させる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '元の式の左右にある H と O の原子の数をそれぞれ数えて書き出してみよう。',
        checkQuestion:
          '右辺の $\\text{H}_2\\text{O}$ を $2$ つにすると、H は合計何個必要になるかな？',
      },
      miniTeacherPromptHint: '例：「小さい数字を変えると別物質になるから、前の…」で書いてみよう',
      answerPath: {
        steps: [
          '右辺は O が1個で左辺（2個）と合わず、化学式の添字は変えられない',
          '係数を調整して $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ にする',
        ],
        finalAnswerTex: '2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}',
      },
    },
  },
  {
    id: 'sample_sci_j2_cells_body',
    subjectId: 'science',
    unitId: 'sci_j2_cells_body',
    title: '植物細胞だけにある3つのパーツはなぜ？',
    badge: '中2・比較表図解',
    problemText: '動物細胞と植物細胞を比べて、植物細胞にだけ見られるつくりと役割を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '核や細胞膜は両方あるのに、どれが植物だけか毎回ごちゃごちゃになる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j2_cells_body',
      misconceptionDiagnosis: {
        empathyMessage:
          '名前を丸暗記しようとすると紛らわしいよね。「植物の生き方」とつなげると忘れないよ！',
        gapSummary:
          '植物は **骨がない・自分で移動できない・光で栄養を作る** という特徴を持っているから、特別な3つの道具が必要なんだ。',
      },
      keyFocusPoints: [
        {
          title: '体を支えるための硬い外壁',
          explanation: '骨を持たない植物は、細胞のいちばん外側を丈夫な壁で囲んで立ち上がるんだ。',
        },
        {
          title: '自炊と貯水のためのパーツ',
          explanation:
            'エサを探して歩けないから、光合成のキッチンと水分をためるタンクを持っているよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '動けない植物の「自給自足ハウス」',
          body: '植物は自分の足でお弁当を買いに行けないし、骨もないよね。だから「頑丈なレンガ壁」「太陽光キッチン」「大きな水タンク」を自分の部屋に備えているんだ。',
        },
        visual: {
          title: '共通パーツと植物だけのパーツ比較',
          body: '2つの細胞を並べて整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '動物細胞と植物細胞のつくりの違い',
            columns: ['動物細胞', '植物細胞'],
            rows: [
              { label: '共通の基本', values: ['核・細胞膜・細胞質', '核・細胞膜・細胞質'] },
              { label: '体を支える壁', values: ['なし（骨で支える）', '（体を支える外壁あり）'] },
              {
                label: '光合成・大きな貯水',
                values: ['なし（液胞は小さい）', '（光合成の粒・大きな袋あり）'],
              },
            ],
          },
        },
        textbook: {
          title: '植物細胞と動物細胞の比較',
          body: '核・細胞膜・細胞質は両方に共通するが、細胞壁・葉緑体・大きく発達した液胞は植物細胞に特有のつくりである。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「骨がない」「光で栄養を作る」の2つにそれぞれ対応するパーツ名をつなげてみよう。',
        checkQuestion:
          'もし動物が光で栄養を作るつくりを持っていたら、ご飯を食べなくてもどうなりそうかな？',
      },
      miniTeacherPromptHint: '例：「植物は骨がなく動けないから、壁・キッチン・…」で説明してみよう',
      answerPath: {
        steps: [
          '植物細胞だけの特徴は細胞壁（体の支持）・葉緑体（光合成）・発達した液胞（不要物や水分の貯蔵）の3つ',
        ],
        finalAnswerTex: '\\text{細胞壁・葉緑体・大きな液胞}',
      },
    },
  },
  {
    id: 'sample_sci_j2_weather',
    subjectId: 'science',
    unitId: 'sci_j2_weather',
    title: '寒冷前線が急な雨を降らせる理由は？',
    badge: '中2・比較表図解',
    problemText: '寒冷前線と温暖前線の雨の降り方の違いを、空気の押し合いかたで説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「狭い範囲で強い雨」「広い範囲でおだやかな雨」がいつも逆になる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j2_weather',
      misconceptionDiagnosis: {
        empathyMessage:
          '言葉の暗記だと必ず入れ替わるよね！冷たい空気の「重さ」をイメージすれば一発で逆にならないよ。',
        gapSummary:
          '冷たい空気は重くて下にもぐりこむから、**寒気が暖気を急角度で突き上げるかどうか** で雲の形と雨の降り方が決まるんだ。',
      },
      keyFocusPoints: [
        {
          title: '寒気が下からぐいっと持ち上げる',
          explanation:
            '重い冷たい空気が速く押し込むと、暖気が一気に上空まで昇って背の高い雲が発達するよ。',
        },
        {
          title: '暖気は冷たい空気の上をゆっくり滑り上がる',
          explanation:
            '軽い暖かい空気は押しのける力が弱く、なだらかな坂を上るから横に広い薄い雲ができるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ラッセル車（除雪車） vs 長いスロープ',
          body: '重い寒気は除雪車みたいに暖気を一気に上へ跳ね上げるから、**狭い範囲に分厚い雪山（入道雲）**ができて短時間だけドシャーッと降るよ。一方、暖気は長い滑り台を這い上がるから、広い範囲にシトシト降るんだ。',
        },
        visual: {
          title: '2つの前線の性質を比較',
          body: '雲の広がり方と雨の特徴を並べて確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '寒冷前線と温暖前線のちがい',
            columns: ['寒冷前線', '温暖前線'],
            rows: [
              {
                label: '雲のでき方',
                values: ['縦に分厚い雲（積乱雲）', '横に広い薄い雲（乱層雲）'],
              },
              {
                label: '雨の降り方',
                values: ['狭い範囲に短時間で強く', '広い範囲に長時間おだやかに'],
              },
            ],
          },
        },
        textbook: {
          title: '前線の通過と天気変化',
          body: '寒冷前線では寒気が暖気の下に潜り込んで急激に上昇させ、積乱雲を生む。温暖前線では暖気が寒気の上に緩やかに這い上がり、層状の雲が広がる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「重い冷たい空気」が暖気にぶつかったとき、暖気は上へ急に上がるかゆっくり上がるか描いてみよう。',
        checkQuestion: '急に上空まで持ち上げられてできる縦長の雲は、どんな雨の降り方をしそうかな？',
      },
      miniTeacherPromptHint: '例：「重い寒気が暖気を一気に突き上げるから…」で書いてみよう',
      answerPath: {
        steps: [
          '寒冷前線は寒気が暖気を急に押し上げて積乱雲ができるため、狭い範囲に短時間で強い雨',
          '温暖前線は暖気が寒気の上を緩やかに這い上がるため、広い範囲に長時間おだやかな雨',
        ],
        finalAnswerTex: '\\text{寒気が暖気を急に押し上げるため}',
      },
    },
  },

  // 中3 (3)
  {
    id: 'sample_sci_j3_genetics',
    subjectId: 'science',
    unitId: 'sci_j3_genetics',
    title: 'メンデルの法則で隠れていた形質が孫に出る理由',
    badge: '中3・ステップ図解',
    problemText:
      '丸い種子（AA）としわの種子（aa）をかけ合わせると、子（Aa）はすべて丸なのに、孫でしわが再び現れる理由を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '子の代でしわが消えたように見えたのに、なぜ孫で復活するの？',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_genetics',
      misconceptionDiagnosis: {
        empathyMessage:
          '「消えたものが復活する」って不思議だよね。遺伝子が「混ざって消える」わけではないのが最大のヒントだよ！',
        gapSummary:
          'しわの遺伝子 a は消えたのではなく、子の体の中で **顕性遺伝子 A の後ろに隠れて残っている** んだ。',
      },
      keyFocusPoints: [
        {
          title: '遺伝子はペアで受け継がれ、混ざらない',
          explanation:
            '子の代（Aa）は丸い見た目でも、中身には A と a の両方のカードを持っているよ。',
        },
        {
          title: '生殖細胞を作るときに1つずつに分かれる',
          explanation:
            '分離の法則で A か a のどちらか1枚ずつになり、a 同士がもう一度出会う確率が生まれるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '表と裏のトランプの組み合わせ',
          body: '丸（A）が表向きに強いカード、しわ（a）は普段は目立たないカードだと思うと、子（Aa）はみんな表が丸に見えるよね。でも孫を作るときに1枚ずつ配ると、まれに「a と a」のペアがそろってしわが出るんだ。',
        },
        visual: {
          title: '親 → 子 → 孫 の遺伝の流れ',
          body: 'カードが消えずに分かれて再ペアになる流れを追おう。',
          diagram: {
            kind: 'step_flow',
            caption: '孫で潜性形質が現れる3ステップ',
            steps: [
              { title: '1. 親から1つずつ', detail: 'AA と aa から子（Aa）ができる' },
              { title: '2. 配るときに分離', detail: '子（Aa）は A か a のカードに分かれる' },
              { title: '3. 孫で再結合', detail: 'a と a がそろったときだけしわが出る' },
            ],
          },
        },
        textbook: {
          title: '分離の法則と顕性・潜性',
          body: '対になっている遺伝子は減数分裂によって別々の生殖細胞に入る（分離の法則）。孫の代では遺伝子の組み合わせの比が AA : Aa : aa = 1 : 2 : 1、形質の比が 丸 : しわ = 3 : 1 になる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '子（Aa）と子（Aa）から1文字ずつ選ぶ4通りの組み合わせを表に書いてみよう。',
        checkQuestion: '4通りのうち、丸の遺伝子 A が1つも入らないペアは何通りあるかな？',
      },
      miniTeacherPromptHint: '例：「しわの遺伝子は消えずに子の代に隠れていて…」で書いてみよう',
      answerPath: {
        steps: [
          '子（Aa）にも潜性遺伝子 a が消えずに残っている',
          '分離の法則で孫を作るときに aa の組み合わせが 1/4 の割合で生まれるため再び現れる',
        ],
        finalAnswerTex: '\\text{AA:Aa:aa=1:2:1（丸:しわ=3:1）}',
      },
    },
  },
  {
    id: 'sample_sci_j3_motion_energy',
    subjectId: 'science',
    unitId: 'sci_j3_motion_energy',
    title: 'ジェットコースターでエネルギーが一定な理由',
    badge: '中3・比較表図解',
    problemText:
      '摩擦や空気抵抗がないとき、ジェットコースターの「いちばん高い場所」と「いちばん低い場所」でエネルギーがどう変わるか説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '下に行くほどスピードが上がるのに、エネルギー合計が変わらないのが不思議。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_motion_energy',
      misconceptionDiagnosis: {
        empathyMessage:
          '速くなったからエネルギーが増えた気がするよね！実は「別の財布」から移し替えただけなんだ。',
        gapSummary:
          '高いところの **位置エネルギー** が減った分だけ、そっくりそのまま **運動エネルギー** に変わっているんだよ。',
      },
      keyFocusPoints: [
        {
          title: '2種類のエネルギーは合計が一定（保存）',
          explanation: '摩擦で熱や音に逃げない世界なら、増えた分と減った分がぴったり釣り合うよ。',
        },
        {
          title: '高さを失う＝速さに変換される',
          explanation:
            'いちばん低い点では位置エネルギーが最小になり、その分だけ動きの速さが最大になるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '2つのコップで水を移し替えるだけ',
          body: '「高さのコップ」に入っていた水を、「速さのコップ」にザーッと流し込むイメージだよ。中身が入れ替わっただけで、水全体の量は1滴も増えていないよね。',
        },
        visual: {
          title: '高い点と低い点でのバランス比較',
          body: '位置と運動の入れ替わりを表で確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '力学的エネルギーの移り変わり',
            columns: ['いちばん高い場所', 'いちばん低い場所'],
            rows: [
              { label: '位置エネルギー', values: ['大きい（高さ最大）', '小さい（高さ最小）'] },
              { label: '運動エネルギー', values: ['小さい（ゆっくり）', '大きい（速さ最大）'] },
              { label: '2つの合計', values: ['いつも一定', 'いつも一定'] },
            ],
          },
        },
        textbook: {
          title: '力学的エネルギー保存の法則',
          body: '摩擦や空気抵抗がはたらかない場合、物体のもつ位置エネルギーと運動エネルギーの和（力学的エネルギー）は常に一定に保たれる。',
          formulaTex: 'E = E_{\\text{位置}} + E_{\\text{運動}} = \\text{一定}',
        },
      },
      nextStepHint: {
        firstAction:
          '下っている途中で「減ったもの」と「増えたもの」をそれぞれ1つずつ言葉にしてみよう。',
        checkQuestion: '位置エネルギーがすべて運動エネルギーに変わったら、合計の量はどうなるかな？',
      },
      miniTeacherPromptHint: '例：「高さの分が速さに移り変わるだけだから…」で書いてみよう',
      answerPath: {
        steps: [
          '高い場所では位置エネルギーが大きく運動エネルギーが小さい',
          '低い場所では位置エネルギーが運動エネルギーに変換されて速さが最大になるが、和は一定',
        ],
        finalAnswerTex: '\\text{位置→運動へ変換され合計は一定}',
      },
    },
  },
  {
    id: 'sample_sci_j3_astronomy',
    subjectId: 'science',
    unitId: 'sci_j3_astronomy',
    title: '月が満ち欠けする本当の理由は？',
    badge: '中3・ステップ図解',
    problemText:
      '月が新月・上弦・満月・下弦と形を変えて見える理由を説明しなさい（地球の影ではないことにも触れよう）。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '地球の影が月にうつって欠けるんだと思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_astronomy',
      misconceptionDiagnosis: {
        empathyMessage:
          'それ、大人でもよく勘違いする有名ポイント！月食と満ち欠けは別の現象なんだよ。',
        gapSummary:
          '月は自分で光らず **太陽が当たる「半分」はいつも同じ** だけど、地球から見る角度が毎日変わるから欠けて見えるんだ。',
      },
      keyFocusPoints: [
        {
          title: '地球の影で欠けるのは特別な「月食」だけ',
          explanation:
            '毎月の満ち欠けは、太陽・地球・月の位置関係による「光っている面の見え方」だよ。',
        },
        {
          title: '月が地球のまわりを約1か月で公転',
          explanation:
            '太陽の方向にあるときは暗い側だけが見え、反対側に回ると明るい面全体が見えるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '部屋の電球に照らした白いボールを回す',
          body: '真っ暗な部屋で1つの電球（太陽）をつけ、顔（地球）の周りで白いボール（月）をぐるっと回してみて。ボールの半分はいつも明るいのに、横から見ると三日月や半月っぽく見えるよね。',
        },
        visual: {
          title: '満ち欠けが生まれる2ステップ',
          body: '光っている範囲と、地球からの角度を分けて考えよう。',
          diagram: {
            kind: 'step_flow',
            caption: '月の満ち欠けのしくみ',
            steps: [
              { title: '1. 太陽が半分を照らす', detail: '月の太陽側半分はいつでも光っている' },
              {
                title: '2. 月が地球の周りを公転',
                detail: '地球から見る角度が変わり、見える形が変化',
              },
            ],
          },
        },
        textbook: {
          title: '月の公転と満ち欠け',
          body: '月が地球の周囲を公転することで、太陽光が当たって光る半球面を地球から見る向きが約29.5日周期で変化し、満ち欠けが起きる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '太陽が右から照らしている図で、地球と月が一直線に並ぶ2か所を丸で囲んでみよう。',
        checkQuestion: '月が太陽と地球のあいだにあるとき、地球からは月のどちら側の面が見えるかな？',
      },
      miniTeacherPromptHint: '例：「地球の影じゃなくて、太陽に照らされた半分を…」で書いてみよう',
      answerPath: {
        steps: [
          '地球の影ではなく（それは月食）、太陽光が当たっている月の半分を地球から見る角度が月の公転で毎日変わるため',
        ],
        finalAnswerTex: '\\text{月の公転で見る角度が変わるため}',
      },
    },
  },
];
