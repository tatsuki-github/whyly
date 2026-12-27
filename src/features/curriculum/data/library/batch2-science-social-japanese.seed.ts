import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Batch 2 curated problems for Science (+5), Social Studies (+5), and Japanese (+5).
 */
export const BATCH2_SCI_SOC_JPN_SEED: readonly SampleProblemSeed[] = [
  // ===== Science (5) =====
  {
    id: 'sample_sci_j1_gases_changes',
    subjectId: 'science',
    unitId: 'sci_j1_gases_changes',
    title: '気体の集め方（水上・上方・下方）の見分け方',
    badge: '中1・比較表図解',
    problemText:
      'アンモニアを水上置換法で集められない理由と、代わりにどの方法を使うか説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '3種類の集め方の条件と気体の性質がつながりにくい。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j1_gases_changes',
      misconceptionDiagnosis: {
        empathyMessage: '順番を1本決めるだけで、どの気体も暗記なしで判断できるようになるよ！',
        gapSummary:
          '最初に **「水に溶けやすいか？」** を判定し、溶けやすいときだけ **「空気より軽いか重いか」** を見る2段階ルールなんだ。',
      },
      keyFocusPoints: [
        {
          title: '水上置換法は一番純粋に集められる最強手段',
          explanation:
            '空気が混ざりにくいから、水に溶けにくい気体（酸素・水素など）は迷わずこれを使うよ。',
        },
        {
          title: '水に溶ける気体は試験管の向きで決める',
          explanation: '空気より軽ければ上にたまる、重ければ下にたまる性質を利用するんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '水に溶ける砂糖を水中で運ぼうとすると…',
          body: '水の中にくぐらせたらすぐ溶けて消えちゃうよね。だからよく溶ける気体は水を使わず、フワッと浮くなら上向きの袋（試験管）、沈むなら下向きのカップで受け止めるんだ。',
        },
        visual: {
          title: '3つの気体捕集法を比較',
          body: '水に溶けるか・密度の2軸で表から選べるよ。',
          diagram: {
            kind: 'compare_table',
            caption: '気体の性質と集め方の選び方',
            columns: ['条件', '代表気体'],
            rows: [
              { label: '水上置換法', values: ['水に溶けにくい', '酸素・水素'] },
              { label: '上方置換法', values: ['水に溶けやすく空気より軽い', 'アンモニア'] },
              { label: '下方置換法', values: ['水に溶けやすく空気より重い', '塩化水素など'] },
            ],
          },
        },
        textbook: {
          title: '気体の性質と捕集法',
          body: '水に溶けにくい気体は水上置換法を用いる。アンモニアは水に非常に溶けやすく空気より密度が小さいため上方置換法で集める。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: 'アンモニアが「水に溶けやすい」か「溶けにくいか」を表で確かめよう。',
        checkQuestion:
          '空気より軽い気体を集めるとき、試験管の口は上向きと下向きのどちらにすべきかな？',
      },
      miniTeacherPromptHint:
        '例：「アンモニアは水にすごく溶けちゃうから水は使えず…」で書いてみよう',
      answerPath: {
        steps: [
          'アンモニアは水に非常に溶けやすいため水上置換法は使えない',
          '空気より軽いため上方置換法で集める',
        ],
        finalAnswerTex: '\\text{水に溶けやすく空気より軽いため上方置換法}',
      },
    },
  },
  {
    id: 'sample_sci_j1_earthquakes_strata',
    subjectId: 'science',
    unitId: 'sci_j1_earthquakes_strata',
    title: '震源から遠いほど「ガタガタ→ドン！」の待ち時間が長い理由',
    badge: '中1・比較表図解',
    problemText:
      '地震で最初に小さな揺れ（P波）が来てから大きな揺れ（S波）が来るまでの時間（初期微動継続時間）が、震源から遠い地点ほど長くなる理由を説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '2つの波の速さが同じだと思ってしまい、差が広がる理由がピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j1_earthquakes_strata',
      misconceptionDiagnosis: {
        empathyMessage: '速さの違う2つの波の「かけっこ」で考えると一発で納得できるよ！',
        gapSummary:
          '速い P 波と遅い S 波は **同じスタート地点（震源）から同時に出発** するため、距離が伸びるほど2つの到達時間差が広がるんだ。',
      },
      keyFocusPoints: [
        {
          title: 'P波（Primary）は速くて揺れが小さい',
          explanation: '縦波でスッと先につくから「最初の小さな揺れ（初期微動）」を起こすよ。',
        },
        {
          title: 'S波（Secondary）は遅くて揺れが大きい',
          explanation: 'あとから追いかけてくる横波が「大きな揺れ（主要動）」をもたらすんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '新幹線と各駅電車の同時スタート',
          body: '東京駅を同時に出た新幹線（P波）と普通列車（S波）。1km先なら数秒しか離れていないけど、100km先になると何十分も差が開くよね。それとまったく同じだよ。',
        },
        visual: {
          title: 'P波とS波の特徴くらべ',
          body: '到達する順番と揺れの大きさを整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '地震の2つの波（P波・S波）のちがい',
            columns: ['P波（初期微動）', 'S波（主要動）'],
            rows: [
              { label: '伝わる速さ', values: ['速い（先につく）', '遅い（あとにつく）'] },
              { label: '揺れの大きさ', values: ['小さい（カタカタ）', '大きい（グラグラ）'] },
            ],
          },
        },
        textbook: {
          title: '初期微動継続時間と震源距離',
          body: 'P波はS波より速く伝わるため、両者の到着時刻の差（初期微動継続時間）は震源からの距離に比例して大きくなる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '同時に出発した「速いランナー」と「遅いランナー」の差が、走る距離が伸びるとどうなるか描いてみよう。',
        checkQuestion: 'この時間のズレを利用すると、逆に何がわかるようになりそうかな？',
      },
      miniTeacherPromptHint: '例：「速い波と遅い波の同時スタートだから、遠いほど…」で書いてみよう',
      answerPath: {
        steps: [
          '速さの異なる P 波（速い）と S 波（遅い）が震源から同時に伝わるため、距離が長くなるほど到着時刻の差が広がる',
        ],
        finalAnswerTex: '\\text{速さの違う2波が遠くほど時間差を広げるため}',
      },
    },
  },
  {
    id: 'sample_sci_j2_circuits_power',
    subjectId: 'science',
    unitId: 'sci_j2_circuits_power',
    title: 'ワット（電力）が大きい家電ほど熱や光が強い理由',
    badge: '中2・ステップ図解',
    problemText:
      '同じ $100$ V のコンセントに $0.5$ A の電球と $2$ A のテレビをつないだとき、それぞれの電力（W）を比べて説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '電圧・電流・電力の関係式がいつもあやふやになる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j2_circuits_power',
      misconceptionDiagnosis: {
        empathyMessage:
          '単位の V・A・W が並ぶと紛らわしいよね！かけ算1回でつながるすごくシンプルな関係だよ。',
        gapSummary:
          '電力（W）は **「押し出す力（V）× 流れる量（A）」** だから、同じ家庭用コンセント（100V）なら電流が多く流れるほど消費パワーも大きくなるんだ。',
      },
      keyFocusPoints: [
        {
          title: '電圧が同じなら電流の倍率がそのまま電力',
          explanation:
            '家庭用コンセントはほぼ 100V 共通だから、たくさん電流を使う機器ほどワット数が高いよ。',
        },
        {
          title: '電力量（J）はさらに「秒」を掛ける',
          explanation: '1秒あたりのパワーが W、それを何秒続けたかの合計エネルギーが J だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '水車の勢い＝水の高さ × 流れた量',
          body: '同じ高さの滝（100V）でも、バケツ1杯の水（0.5A）より滝つぼいっぱいの水（2A）を流した方が、水車はものすごい勢い（W）で回るよね。',
        },
        visual: {
          title: '電力と電力量をつなぐ2ステップ',
          body: 'W と J の違いもあわせて整理しよう。',
          diagram: {
            kind: 'step_flow',
            caption: '電力（W）と電力量（J）のつながり',
            steps: [
              { title: '1. 電力（W）＝ V × A', detail: '1秒あたりに使う電気の勢いを求める' },
              {
                title: '2. 電力量（J）＝ W × 秒',
                detail: '使った時間（秒）をかけて合計エネルギーに',
              },
            ],
          },
        },
        textbook: {
          title: '電力と電力量',
          body: '電力（単位: W）は電圧（V）と電流（A）の積で表され、電力量（単位: J）は電力（W）と時間（s）の積で求める。',
          formulaTex: 'P = V \\times I',
        },
      },
      nextStepHint: {
        firstAction: '電球とテレビそれぞれで、$100$ V に電流（A）を掛け算してみよう。',
        checkQuestion: '電流が $4$ 倍流れている機器では、消費する電力（W）は何倍になりそうかな？',
      },
      miniTeacherPromptHint: '例：「同じ100Vなら、流れる電流が多いほど…」で書いてみよう',
      answerPath: {
        steps: ['電球：$100 \\times 0.5 = 50$ W', 'テレビ：$100 \\times 2 = 200$ W（電球の4倍）'],
        finalAnswerTex: '\\text{電球 } 50\\text{ W／テレビ } 200\\text{ W}',
      },
    },
  },
  {
    id: 'sample_sci_j2_mass_conservation',
    subjectId: 'science',
    unitId: 'sci_j2_mass_conservation',
    title: '鉄を燃やすと重くなるのに「質量保存」が成り立つ理由',
    badge: '中2・比較表図解',
    problemText:
      'スチールウール（鉄）を空気中で燃やすと反応前より質量が増えます。質量保存の法則と矛盾しない理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「質量は変わらない」と習ったのに重くなるのは矛盾してる気がした。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j2_mass_conservation',
      misconceptionDiagnosis: {
        empathyMessage: 'その違和感こそ、科学者と同じ超鋭い観察力だよ！',
        gapSummary:
          '「増えた分」はゼロから湧いたのではなく、**目に見えない空気中の酸素がくっついた重さ** を後から測り足していただけなんだ。',
      },
      keyFocusPoints: [
        {
          title: '気体の出入りまで含めて全部の合計を見る',
          explanation:
            '密閉した容器の中で測れば、鉄が燃えても炭酸水素ナトリウムが反応しても重さはぴたりと同じだよ。',
        },
        {
          title: '「重く見える」と「軽く見える」は気体の向き',
          explanation:
            '外から気体がくっつく（酸化）と重く見え、気体が外へ逃げる（発生）と軽く見えるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'リュックに気づかないうちに水筒が増えた',
          body: 'はかりの上で友だち（空気）から水筒（酸素）を受け取って背負ったら、見かけの重さは増えるよね。でも「自分＋水筒」の合計質量は最初から1gも変わっていないんだ。',
        },
        visual: {
          title: '開放容器で見かけの質量が変わる理由',
          body: '気体が入るか出るかを表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '化学変化と見かけの質量変化',
            columns: ['鉄の燃焼（酸化）', 'うすい塩酸＋石灰石'],
            rows: [
              { label: '気体の動き', values: ['酸素が外から結合', 'CO₂ が外へ逃げる'] },
              {
                label: '開放での見た目',
                values: ['重くなったように見える', '軽くなったように見える'],
              },
            ],
          },
        },
        textbook: {
          title: '質量保存の法則',
          body: '化学変化の前後で関与する物質（気体を含む）全体の質量は変わらない。反応で増えた鉄の質量は、結びついた酸素の質量と等しい。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '反応前に測り忘れていた「目に見えない気体」が何だったかを思い出してみよう。',
        checkQuestion:
          'もし空気ごとガラスの密閉容器に閉じ込めて燃やしたら、全体の重さはどうなるかな？',
      },
      miniTeacherPromptHint: '例：「空気中の酸素がくっついた分が足されただけで…」で書いてみよう',
      answerPath: {
        steps: [
          '燃焼で空気中の酸素が鉄と化合して酸化鉄になったため、その酸素の質量分だけ増えて見える',
          '酸素も含めた反応前後の総質量は変わらない',
        ],
        finalAnswerTex: '\\text{化合した酸素の質量が加わったため}',
      },
    },
  },
  {
    id: 'sample_sci_j3_work_buoyancy',
    subjectId: 'science',
    unitId: 'sci_j3_work_buoyancy',
    title: '動滑車を使うと楽なのに「仕事の大きさ」が同じ理由',
    badge: '中3・比較表図解',
    problemText:
      '重い荷物を持ち上げるとき、動滑車を使うと引く力が半分になるのに仕事の大きさ（J）が変わらない理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '力が半分なら楽だから仕事量も半分になると思っていた。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_work_buoyancy',
      misconceptionDiagnosis: {
        empathyMessage:
          '日常の「疲れる＝仕事」の感覚とは少しズレるから、最初は誰でも引っかかるよ！',
        gapSummary:
          '理科の仕事は **「力 × 動かした距離」** で決まるから、力が半分になる代わりに **ひもを引く距離が2倍** になってぴったり相殺されるんだ。',
      },
      keyFocusPoints: [
        {
          title: '力の「得」は距離の「損」でチャラ',
          explanation:
            'これが「仕事の原理」。てこ・斜面・動滑車のどれを使っても掛け算の結果は変わらないよ。',
        },
        {
          title: '同じ時間で終わらせるパワーが「仕事率」',
          explanation: '仕事の合計が同じでも、短い時間でやると仕事率（W）が大きくなるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '1000円札1枚 vs 500円玉2枚',
          body: '手ごたえ（力）が半分になって持ち上げやすくても、ひもを2倍長く引かなきゃいけないから、払っているエネルギーの合計は同じなんだよ。',
        },
        visual: {
          title: '直接持ち上げると動滑車を使う比較',
          body: '力と距離の掛け算が一定になることを見よう。',
          diagram: {
            kind: 'compare_table',
            caption: '仕事の原理（摩擦・滑車の重さ無視）',
            columns: ['直接持ち上げる', '動滑車を使う'],
            rows: [
              { label: '必要な力', values: ['そのまま (F)', '半分 (F/2)'] },
              { label: '引く距離', values: ['そのまま (h)', '2倍 (2h)'] },
              { label: '仕事 (力×距離)', values: ['F × h', '(F/2)×(2h) ＝ F×h'] },
            ],
          },
        },
        textbook: {
          title: '仕事の定義と仕事の原理',
          body: '仕事 $W$（J）は力 $F$（N）×距離 $s$（m）。道具を使っても必要な仕事は小さくならない（仕事の原理）。',
          formulaTex: 'W = F \\times s',
        },
      },
      nextStepHint: {
        firstAction:
          '動滑車で引く力が $\\frac{1}{2}$ になったとき、引く距離が何倍になるか掛け算してみよう。',
        checkQuestion:
          '$\\frac{1}{2} \\times 2$ の値はいくつになって、直接持ち上げたときと合うかな？',
      },
      miniTeacherPromptHint: '例：「力が半分になる代わりに、ひもを引く距離が…」で書いてみよう',
      answerPath: {
        steps: ['引く力が半分になる代わりに引く距離が2倍になり、力×距離の積は変わらないため'],
        finalAnswerTex: '\\text{力が半分でも距離が2倍になり積が不変}',
      },
    },
  },

  // ===== Social (5) =====
  {
    id: 'sample_soc_j1_world_regions',
    subjectId: 'social',
    unitId: 'soc_j1_world_regions',
    title: '農業が地域で違う理由は「適地適作」で見抜ける',
    badge: '中1・比較表図解',
    problemText:
      '世界の各地域で、米・小麦・乾燥に強い作物・商品作物の栽培が分かれる理由を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '国ごとの農作物を丸暗記しようとして忘れてしまう。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j1_world_regions',
      misconceptionDiagnosis: {
        empathyMessage:
          '地図上の作物を全部暗記する必要はないよ！「雨と気温」で理由ごと覚えるとすごく楽なんだ。',
        gapSummary:
          '世界の農業は **その土地の雨量・気温・人口密度に一番合う作物を選ぶ（適地適作）** ことで決まっているよ。',
      },
      keyFocusPoints: [
        {
          title: '高温多雨＋人口多い → 稲作（米）',
          explanation:
            '季節風で夏に雨がたっぷり降るアジアは、狭い土地でもたくさん取れるお米と相性抜群だよ。',
        },
        {
          title: 'やや少雨・涼しい＋広大 → 小麦・牧畜',
          explanation:
            '欧米やオーストラリアのように乾燥ぎみで広い土地では、機械で一気に育てる小麦や畜産が広がるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '部活のポジション選びと同じ',
          body: '背が高い人・足が速い人それぞれに一番向く役割があるように、土地にも「雨たっぷり」「乾いて広大」の個性があるから、それに合う作物を育てるんだ。',
        },
        visual: {
          title: '気候と主な農業パターンの対応',
          body: '雨量・気温と代表地域を表でつなげよう。',
          diagram: {
            kind: 'compare_table',
            caption: '世界の農業と気候・土地の対応',
            columns: ['自然条件', '代表地域・特徴'],
            rows: [
              { label: '稲作（米）', values: ['高温多雨・モンスーン', '東・東南アジア（高収量）'] },
              {
                label: '小麦・畑作',
                values: ['冷涼〜温暖・やや少雨', 'ヨーロッパ（混合農業）・北米（企業的農業）'],
              },
              {
                label: 'プランテーション',
                values: ['熱帯・歴史的背景', '中南米・アフリカ（輸出用）'],
              },
            ],
          },
        },
        textbook: {
          title: '世界の農業地域と適地適作',
          body: '農業は気温・降水量・地形・歴史的条件に強く影響され、アジアの稲作、欧米の混合農業・企業的農業、熱帯のプランテーション農業などに分かれる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「夏に雨がすごく多い」東アジアで、狭い土地でも多く収穫できる作物は何か考えてみよう。',
        checkQuestion: '雨が少ない草原が広がる内陸部では、稲作と小麦・牧畜のどちらが向きそうかな？',
      },
      miniTeacherPromptHint: '例：「気候（雨と気温）に合った作物を選ぶから…」で書いてみよう',
      answerPath: {
        steps: [
          '降水量・気温・土地の広さ（さらに歴史的背景）に最も合う作物を育てる適地適作の原則で地域差が生まれる',
        ],
        finalAnswerTex: '\\text{気候・地形に合う作物を育てる適地適作のため}',
      },
    },
  },
  {
    id: 'sample_soc_j1_jomon_yayoi_kofun',
    subjectId: 'social',
    unitId: 'soc_j1_jomon_yayoi_kofun',
    title: '稲作が始まった弥生時代に「貧富の差」が生まれた理由',
    badge: '中1・年表図解',
    problemText:
      '縄文時代には目立たなかった「貧富の差・身分の差」や「ムラ同士の戦い」が、弥生時代に広がった理由を説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '食べ物が増えて便利になったはずなのに、なぜ争いが増えたのか不思議。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j1_jomon_yayoi_kofun',
      misconceptionDiagnosis: {
        empathyMessage:
          '「豊かになったのに争いが起きる」って、人間の歴史の核心をつくいい疑問だよ！',
        gapSummary:
          '狩りの獲物は腐りやすかったけれど、**お米は「長くためておける財産」** だったから、持つ人・持たない人の差と奪い合いが生まれたんだ。',
      },
      keyFocusPoints: [
        {
          title: '米は貯蔵できるから「富の蓄積」が可能',
          explanation:
            '高床倉庫にたくさんためられるようになると、水や良い土地を管理するリーダーが強くなるよ。',
        },
        {
          title: 'ムラを囲む堀（環濠集落）が登場',
          explanation:
            'せっかく作った米や田んぼを守るため、集落同士の争いと統合が進み、やがてクニが生まれたんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '日持ちしない果物 vs 貯金できるポイント',
          body: 'その日に食べ切るものだけなら差はつきにくいけど、ずっと貯められるコイン（お米）が生まれると、上手に貯めた人とそうでない人で差や競争が出てくるよね。',
        },
        visual: {
          title: '縄文 → 弥生 → 古墳 の変化を年表で整理',
          body: '食べ物と社会の仕組みのつながりを追おう。',
          diagram: {
            kind: 'timeline',
            caption: '縄文・弥生・古墳時代の流れ',
            events: [
              {
                marker: '縄文時代',
                title: '狩猟・採集と縄文土器',
                detail: '自然と共生しつつ竪穴住居で定住生活を営む',
              },
              {
                marker: '弥生時代',
                title: '稲作の伝来と貧富の差',
                detail: '米の貯蔵から定住の拡大・身分差・ムラ同士の戦いが増える',
              },
              {
                marker: '古墳時代',
                title: '巨大古墳とヤマト政権',
                detail: '有力な豪族がまとまり各地を治める大王が現れる',
              },
            ],
          },
        },
        textbook: {
          title: '稲作の普及と社会の変化',
          body: '弥生時代に大陸から水田稲作が伝わると定住が進み、保存可能な米を蓄えることで貧富・身分の差や水・土地をめぐる争いが生じ、クニの形成へつながった。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '縄文時代の食べ物と、弥生時代のお米で「長く保存できるかどうか」を比べてみよう。',
        checkQuestion:
          'お米や土地を蓄える力に差が出ると、ムラの中にどんな役割や争いが生まれそうかな？',
      },
      miniTeacherPromptHint: '例：「お米は長く貯められる財産になったから…」で書いてみよう',
      answerPath: {
        steps: [
          '米は長期保存できるため蓄える量に差（貧富・身分の差）が生まれた',
          '水や田んぼ・蓄えた米をめぐってムラ同士の争いが増えた',
        ],
        finalAnswerTex: '\\text{保存可能な米の蓄積で差と争いが生じたため}',
      },
    },
  },
  {
    id: 'sample_soc_j2_japanese_industry',
    subjectId: 'social',
    unitId: 'soc_j2_japanese_industry',
    title: '日本の工業地帯が「太平洋ベルト」に並んだ理由',
    badge: '中2・ステップ図解',
    problemText:
      '日本の大きな工業地帯・地域が、なぜ太平洋側（関東〜瀬戸内・北九州）に集中しているか説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '原料が取れるのは山の方なのに、海沿いに工場が集まる理由を言語化できない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j2_japanese_industry',
      misconceptionDiagnosis: {
        empathyMessage: '日本の資源事情と「運びやすさ」をつなぐと、地図の模様が理由ごと分かるよ！',
        gapSummary:
          '日本は資源の多くを **海外から船で輸入** し、さらに **大きな街（消費地）も太平洋側にある** から、臨海部に集めると輸送コストを最小にできるんだ。',
      },
      keyFocusPoints: [
        {
          title: '大型タンカーが着ける「海沿い」が有利',
          explanation: '重い鉄鉱石や石油を港から山奥へ運ぶ手間と費用をカットできるよ。',
        },
        {
          title: 'できた製品をすぐ売れる大都市に近い',
          explanation:
            '太平洋側に人口と高速道路・新幹線が集中しているため、輸出にも国内販売にも便利なんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '材料を届けてもらうお店のベストな場所',
          body: '毎日大量の材料が船で届いて、それを買うお客さんもすぐ隣にたくさん住んでいたら、その港のすぐそばにお店を建てるのが一番安くて速いよね。',
        },
        visual: {
          title: '太平洋ベルトに集まる3つの理由',
          body: '輸入・生産・販売の流れで見てみよう。',
          diagram: {
            kind: 'step_flow',
            caption: '臨海部に工業が集中した仕組み',
            steps: [
              { title: '1. 原料を輸入', detail: '資源の多くを大型船で海から運ぶ' },
              { title: '2. 港のそばで加工', detail: '輸送費を抑えるため臨海部に工場を建設' },
              { title: '3. 大都市・輸出へ', detail: '消費地が近く海外へも出荷しやすい' },
            ],
          },
        },
        textbook: {
          title: '日本の工業と太平洋ベルト',
          body: '日本の重化学工業は原料の輸入と製品の輸出・国内消費地への近接性から、太平洋側の臨海部に集積し太平洋ベルトを形成した。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '日本の石油や鉄鉱石の多くが「国内」と「海外」のどちらから来るか確かめよう。',
        checkQuestion:
          '重い原料を船から降ろしたら、陸を遠く運ぶよりどこに工場を置くと安く済みそうかな？',
      },
      miniTeacherPromptHint: '例：「海外から船で原料を輸入し、消費地も近い…」で書いてみよう',
      answerPath: {
        steps: [
          '資源の多くを船で輸入するため臨海部が輸送費を抑えられる',
          '大消費地や交通網も太平洋側に集中し、国内外への出荷に便利なため',
        ],
        finalAnswerTex: '\\text{原料輸入・製品出荷と消費地の近さのため}',
      },
    },
  },
  {
    id: 'sample_soc_j2_popular_rights',
    subjectId: 'social',
    unitId: 'soc_j2_popular_rights',
    title: '自由民権運動から大日本帝国憲法への流れは？',
    badge: '中2・年表図解',
    problemText:
      '明治時代前半に板垣退助らが国会開設を求める「自由民権運動」を広げた背景と結果を説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '民撰議院設立建白書・国会開設の勅諭・憲法発布の順番が混ざる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j2_popular_rights',
      misconceptionDiagnosis: {
        empathyMessage:
          '漢字の長い出来事が続くけど、「国民の声 → 政府の約束 → ルール完成」の3段階で見れば一発だよ！',
        gapSummary:
          '薩長出身者中心の政治（藩閥政治）への不満から **国民が参加できる議会** を求め、ついに **憲法と帝国議会** が実現したんだ。',
      },
      keyFocusPoints: [
        {
          title: 'きっかけは「藩閥政治」への批判',
          explanation:
            '薩摩・長州の出身者ばかりが要職を占める政治を改めようと、言論で国会設立を訴えたよ。',
        },
        {
          title: '1889年憲法発布 → 1890年議会開設',
          explanation: '「いち早く約束（89）→ 翌年スタート（90）」の順番をセットで覚えよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '生徒会をみんなで作ろうとする動き',
          body: '先生と一部の役員だけで学校のルールを決めていたから、「生徒の代表も話し合いに入れてよ！」と署名や演説が広がり、ルールブック（憲法）と生徒議会ができたイメージだよ。',
        },
        visual: {
          title: '自由民権から立憲政治への年表',
          body: '動き出した年と完成した年を並べよう。',
          diagram: {
            kind: 'timeline',
            caption: '自由民権運動と帝国憲法の成立',
            events: [
              {
                marker: '1874年',
                title: '民撰議院設立建白書',
                detail: '板垣退助らが国民の代表による議会開設を提出',
              },
              {
                marker: '1881年',
                title: '国会開設の勅諭',
                detail: '政府が10年後に国会を開くことを約束。政党が誕生',
              },
              {
                marker: '1889年',
                title: '大日本帝国憲法発布',
                detail: '天皇主権ながら近代憲法と臣民の権利を規定',
              },
              {
                marker: '1890年',
                title: '第1回帝国議会',
                detail: '日本初（東アジア初）の近代的議会が開かれる',
              },
            ],
          },
        },
        textbook: {
          title: '自由民権運動と立憲政治の開始',
          body: '藩閥政治を批判した板垣退助らの自由民権運動を受け、政府は1881年に国会開設を約束し、1889年の大日本帝国憲法発布と1890年の帝国議会開設に至った。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '年表で「議会を約束した年」と「憲法が出た年」の順番を指で追ってみよう。',
        checkQuestion: '運動が起きた背景には、当時の政府のどんな偏りに不満があったかな？',
      },
      miniTeacherPromptHint: '例：「一部の藩の人だけが政治をしていたことに…」で書いてみよう',
      answerPath: {
        steps: [
          '藩閥政治への批判から板垣退助らが国民の政治参加・国会開設を求めた',
          '1881年の国会開設の勅諭を経て、1889年大日本帝国憲法発布・1890年帝国議会開設につながった',
        ],
        finalAnswerTex: '\\text{藩閥批判 → 1889憲法 → 1890帝国議会}',
      },
    },
  },
  {
    id: 'sample_soc_j3_finance_local_gov',
    subjectId: 'social',
    unitId: 'soc_j3_finance_local_gov',
    title: '円高は「1ドル100円」と「1ドル150円」どっち？',
    badge: '中3・比較表図解',
    problemText:
      '1ドル＝150円から 1ドル＝100円に変わったとき、円高・円安のどちらになり、輸入品と輸出企業にどう影響するか説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '数字が減っているのに「円高」と呼ぶのが感覚と逆で混乱する。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j3_finance_local_gov',
      misconceptionDiagnosis: {
        empathyMessage: '数字が小さくなるのに「高い」と言うから、中学公民で最強のひっかけだよね！',
        gapSummary:
          '円高とは **「少ない円で1ドルを買える（＝円の価値・パワーが高くなった）」** 状態のことなんだ。',
      },
      keyFocusPoints: [
        {
          title: '数字ではなく「円のパワー」を見る',
          explanation:
            '前より 50円 安い金額で同じ1ドルリンゴが買えるなら、円の価値がアップ（円高）だよ。',
        },
        {
          title: '輸入は得・輸出は割高になりやすい',
          explanation:
            '海外のモノは円に直すと安くなる一方、日本の商品はドル価格が上がりやすいんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '1個のリンゴを「150円」→「100円」で買える',
          body: '同じ1ドルという商品を買うのに、払う円が少なくて済むようになったなら「円が強くなった（円高）」って感覚になるよね。数字が小さいほど円は強いんだよ。',
        },
        visual: {
          title: '円高と円安の方向と影響を比較',
          body: '1ドルと交換する円の額で一発判別しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '円高・円安の意味と経済への影響',
            columns: ['円高（例: 150→100円）', '円安（例: 100→150円）'],
            rows: [
              { label: '円の価値', values: ['高くなる（強くなる）', '安くなる（弱くなる）'] },
              { label: '輸入品・海外旅行', values: ['安くなって有利', '高くなって不利'] },
              {
                label: '日本の輸出品',
                values: ['海外で割高になりやすい', '海外で割安になりやすい'],
              },
            ],
          },
        },
        textbook: {
          title: '為替レート（円高・円安）',
          body: '他国通貨に対する円の価値が上がることを円高、下がることを円安という。円高は輸入コストを下げるが、輸出企業の採算には不利になりやすい。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「同じ1ドルを買うのに、150円と100円のどちらの方が少ないお金で済むか」比べてみよう。',
        checkQuestion: '円の価値が高くなると、海外から買う原料や食品は安くなるかな、高くなるかな？',
      },
      miniTeacherPromptHint: '例：「少ない円で同じ1ドルが買える＝円の価値が…」で書いてみよう',
      answerPath: {
        steps: [
          '150円→100円は円の価値が上がったので「円高」',
          '輸入品は安く買えるようになり、日本の輸出品は海外で割高になりやすい',
        ],
        finalAnswerTex: '\\text{円高（輸入は有利・輸出は割高）}',
      },
    },
  },

  // ===== Japanese (5) =====
  {
    id: 'sample_jpn_j1_word_origin',
    subjectId: 'japanese',
    unitId: 'jpn_j1_word_origin',
    title: '和語・漢語・外来語、印象が変わる理由は？',
    badge: '中1・比較表図解',
    problemText:
      '「やど・りょかん・ホテル」のように、和語・漢語・外来語で同じような意味の言葉がある理由と使い分けを説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '違いはなんとなく感じるけど、説明文やレポートでの使い分けが曖昧。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j1_word_origin',
      misconceptionDiagnosis: {
        empathyMessage:
          '言葉の「生まれ（出自）」を知ると、同じ場面でも伝わり方がガラッと変わるよ！',
        gapSummary:
          '昔からある **和語（やわらかい・具体的）**、中国由来の **漢語（短い・かたい）**、カタカナの **外来語（新しい・現代的）** で受ける印象が違うんだ。',
      },
      keyFocusPoints: [
        {
          title: '和語は日常・気持ちに寄り添いやすい',
          explanation:
            '「やど」「たべる」「あたたかい」など、古くから日本で使われてきた親しみやすい響きだよ。',
        },
        {
          title: '漢語は公的文書や専門用語に強い',
          explanation:
            '「宿泊」「食事」「温暖」のように、漢字2文字などで意味をギュッと引き締められるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '服のテイスト着替えと同じ',
          body: '普段着（和語）・制服やスーツ（漢語）・最新スポーツウェア（外来語）みたいに、相手や場面に合わせて一番しっくりくる言葉を選び分けると文章がグッと上手くなるよ。',
        },
        visual: {
          title: '3つの語種の生まれと印象比較',
          body: '同じ意味でも響きの違いを表で確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '和語・漢語・外来語の特徴',
            columns: ['表記・特徴', '与える印象'],
            rows: [
              {
                label: '和語（日本固有）',
                values: ['ひらがな・訓読み中心', 'やわらかい・親しみやすい'],
              },
              { label: '漢語（中国由来）', values: ['漢字の音読み中心', 'かたい・簡潔・知的'] },
              { label: '外来語（欧米等由来）', values: ['カタカナ表記', '現代的・新しい概念'] },
            ],
          },
        },
        textbook: {
          title: '語種（和語・漢語・外来語）',
          body: '日本語の語彙は成り立ちによって和語・漢語・外来語（および混種語）に分けられ、文章の目的や相手に応じて効果的に使い分けられる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「やど」「りょかん」「ホテル」の中で、漢字の音読みだけでできた語を探してみよう。',
        checkQuestion:
          'ニュースやレポートできっちり簡潔に伝えたいとき、どの語種が多く使われそうかな？',
      },
      miniTeacherPromptHint: '例：「やわらかい和語、かたく簡潔な漢語、現代的な…」で書いてみよう',
      answerPath: {
        steps: [
          '和語（やど）はやわらかく具体的、漢語（旅館）はかたく簡潔、外来語（ホテル）は現代的で新しい設備等の印象を与えるため、場面や相手で使い分ける',
        ],
        finalAnswerTex: '\\text{和語＝親しみ／漢語＝簡潔／外来語＝現代的}',
      },
    },
  },
  {
    id: 'sample_jpn_j1_adverb_modifiers',
    subjectId: 'japanese',
    unitId: 'jpn_j1_adverb_modifiers',
    title: '連体詞と副詞を迷わず見抜く1秒テスト',
    badge: '中1・比較表図解',
    problemText: '「大きな」と「とても」がそれぞれ連体詞か副詞か見分けなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'どちらも活用しない飾り言葉だから、名前がいつも入れ替わる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j1_adverb_modifiers',
      misconceptionDiagnosis: {
        empathyMessage: '名前そのものにヒントが書いてあるって気づくと、一生忘れなくなるよ！',
        gapSummary:
          '「**体**」は体言（名詞）、「**副**」は主に用言（動詞・形容詞・形容動詞）を飾る目印。**直後に何が来るか** で一瞬で見抜けるんだ。',
      },
      keyFocusPoints: [
        {
          title: '連体詞＝体言（名詞）にしかつながらない',
          explanation: '「〜（な）犬」「その本」のように、後ろには必ず名詞が来るよ。',
        },
        {
          title: '副詞＝主に用言（動き・様子）を詳しくする',
          explanation:
            '「〜走る」「〜美しい」など、主に用言（動詞・形容詞・形容動詞）を飾る言葉だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '名前の「1文字ヒント」を読む',
          body: '連**体**詞の「体」は体言（名詞）と手をつなぐ印。後ろに「人・本・リンゴ」を置いて通じるなら連体詞、「走る・大きい」につくなら副詞だよ。',
        },
        visual: {
          title: '連体詞と副詞の修飾先くらべ',
          body: '後ろにつなげて自然な言葉をチェックしよう。',
          diagram: {
            kind: 'compare_table',
            caption: '連体詞と副詞の見分け方',
            columns: ['修飾する相手', 'テスト例'],
            rows: [
              { label: '連体詞', values: ['体言（名詞）だけ', '「〜本」「〜犬」で自然'] },
              {
                label: '副詞',
                values: ['主に用言（動詞・形容詞等）', '「〜走る」「〜高い」で自然'],
              },
            ],
          },
        },
        textbook: {
          title: '連体詞と副詞の識別',
          body: '活用のない自立語のうち、体言のみを修飾する語を連体詞、主に用言を修飾する語を副詞という。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '2つの言葉のすぐ後ろに名詞の「犬」と形容詞の「かわいい」をそれぞれ置いてみよう。',
        checkQuestion: '名詞の「犬」にそのまま自然につながる方はどちらかな？',
      },
      miniTeacherPromptHint: '例：「連体詞の『体』は体言（名詞）につながるから…」で書いてみよう',
      answerPath: {
        steps: ['「大きな＋犬（名詞）」→連体詞', '「とても＋高い（形容詞）」→副詞'],
        finalAnswerTex: '\\text{大きな＝連体詞／とても＝副詞}',
      },
    },
  },
  {
    id: 'sample_jpn_j2_particles_aux',
    subjectId: 'japanese',
    unitId: 'jpn_j2_particles_aux',
    title: '助詞と助動詞、たった1つの見分けルール',
    badge: '中2・比較表図解',
    problemText:
      '付属語である「助詞」と「助動詞」の見分け方を説明し、「ない」が助動詞になる例を確認しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'どちらも前の言葉にくっつくので区別がわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j2_particles_aux',
      misconceptionDiagnosis: {
        empathyMessage:
          'どちらも単独では使えない「付属語」だから迷って当然だよ！判定ルールは実は1つだけなんだ。',
        gapSummary:
          '後ろに別の言葉を足したときに **形が変わる（活用する）なら助動詞、絶対に変わらないなら助詞** だよ。',
      },
      keyFocusPoints: [
        {
          title: '活用の有無（形が変化するか）が唯一の決定軸',
          explanation: '助詞（が・の・に・を・は・と）はどんな文でもずっと同じ形のままだよ。',
        },
        {
          title: '助動詞は意味を添えつつ形が変わる',
          explanation:
            '「食べない → 食べなかった → 食べなければ」のように姿を変えるから助動詞と分かるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '固定クリップ（助詞）vs 伸縮パーツ（助動詞）',
          body: '「を」「に」はカチッと固定されたクリップみたいに形を変えない。一方「ない」「ます」「たい」は文に合わせてゴムみたいに形が変わるパーツなんだよ。',
        },
        visual: {
          title: '助詞と助動詞の比較',
          body: 'テスト方法と代表例を表で確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '付属語（助詞・助動詞）の判定表',
            columns: ['活用（形の変化）', '代表例'],
            rows: [
              { label: '助詞', values: ['しない（固定）', 'が・を・に・は・から'] },
              { label: '助動詞', values: ['する（変化する）', 'ない・た・ます・れる'] },
            ],
          },
        },
        textbook: {
          title: '助詞と助動詞の識別',
          body: '付属語のうち、活用しないものを助詞、活用するものを助動詞という。動詞に続く「ない」のように過去形（〜なかった）へ変化するかで判定できるよ。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '「食べない」を過去形に変えて、「ない」の部分が形を変えたかチェックしよう。',
        checkQuestion: '同じように「が」や「を」を過去形にしようとすると形は変わるかな？',
      },
      miniTeacherPromptHint: '例：「どちらも付属語だけど、形が変わるかどうかで…」で書いてみよう',
      answerPath: {
        steps: [
          '活用しない付属語が助詞、活用する付属語が助動詞',
          '「食べない」は「食べなかった」「食べなければ」と活用するため助動詞',
        ],
        finalAnswerTex: '\\text{活用の有無で区別（「食べない」は助動詞）}',
      },
    },
  },
  {
    id: 'sample_jpn_j2_conjugation_forms',
    subjectId: 'japanese',
    unitId: 'jpn_j2_conjugation_forms',
    title: '6つの活用形は「直後の言葉」だけ見れば決まる',
    badge: '中2・ステップ図解',
    problemText:
      '動詞「書く」の6つの活用形（未然・連用・終止・連体・仮定・命令）を見分けるコツを説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '活用表を縦横に全部暗記しようとして途中で止まってしまう。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j2_conjugation_forms',
      misconceptionDiagnosis: {
        empathyMessage:
          '表を丸暗記するより、**合言葉6つ（後ろにつく語）** を覚える方が10倍速くて確実だよ！',
        gapSummary:
          '活用形は **「その動詞のすぐ後ろにどんな言葉が続いているか」** で機械的に名前が決まるルールなんだ。',
      },
      keyFocusPoints: [
        {
          title: '代表的な後ろの語（合言葉）をセット化',
          explanation:
            'ない（未然）・ます/た（連用）・。（終止）・とき（連体）・ば（仮定）・！（命令）の6つだけ覚えよう。',
        },
        {
          title: '同じ形でも後ろの語が違えば別の活用形',
          explanation:
            '「書く。」（終止）と「書くとき」（連体）のように、見た目が同じでも直後で判断するよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '接続プラグの形で呼び名が変わる',
          body: '同じ単語でも「後ろに否定プラグ（ない）」「ていねいプラグ（ます）」「名詞プラグ（とき）」のどれを挿すかで呼び名が切り替わるイメージだよ。',
        },
        visual: {
          title: '直後の語から判定する手順',
          body: 'まず「言い切りか？」次に「直後の言葉」を見よう。',
          diagram: {
            kind: 'step_flow',
            caption: '6つの活用形を見抜くステップ',
            steps: [
              { title: '1. 未然・連用', detail: '「ない」なら未然、「ます・た」なら連用' },
              { title: '2. 終止・連体', detail: '「。」なら終止、「とき（名詞）」なら連体' },
              { title: '3. 仮定・命令', detail: '「ば」なら仮定、言い切る命令「！」なら命令' },
            ],
          },
        },
        textbook: {
          title: '動詞の6活用形',
          body: '動詞は直後に続く語句によって、未然（ない）・連用（ます・て・た）・終止（。）・連体（とき・名詞）・仮定（ば）・命令（命令表現）の6形をとる（※形容詞・形容動詞には命令形がなく、「ない」は連用形に続くよ）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '「書くとき」と「書く。」の直後に何があるか比べてみよう。',
        checkQuestion: '同じ「書く」という見た目なのに、後ろの言葉で何形と何形に分かれるかな？',
      },
      miniTeacherPromptHint: '例：「『ない・ます・。・とき・ば・！』の直後を…」で書いてみよう',
      answerPath: {
        steps: [
          'か・ない（未然）／き・ます（連用）／く。（終止）／く・とき（連体）／け・ば（仮定）／け！（命令）',
        ],
        finalAnswerTex: '\\text{直後の語（ない/ます/。/とき/ば/！）で判別}',
      },
    },
  },
  {
    id: 'sample_jpn_j3_classics_works',
    subjectId: 'japanese',
    unitId: 'jpn_j3_classics_works',
    title: '枕草子・徒然草・平家物語を時代とセットで整理',
    badge: '中3・年表図解',
    problemText:
      '平安〜鎌倉時代の代表古典（枕草子・平家物語・徒然草）について、時代とジャンルの違いを整理しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '作者と作品名、随筆か軍記物語かが毎回入れ替わる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j3_classics_works',
      misconceptionDiagnosis: {
        empathyMessage:
          '名作が並んでいるから混ざるよね！**時代背景と「何を書いたか」** を1枚に並べると忘れないよ。',
        gapSummary:
          '平安貴族の四季の感性（枕草子）、武士の栄枯盛衰（平家物語）、中世の暮らしの観察（徒然草）と **時代の空気** がそのままテーマに出ているんだ。',
      },
      keyFocusPoints: [
        {
          title: '「随筆」はエッセイ、「軍記物語」は戦記ドラマ',
          explanation:
            '枕草子と徒然草（＋方丈記）が日本三大随筆、平家物語は琵琶法師が語った軍記物語だよ。',
        },
        {
          title: '冒頭フレーズを1行ずつ覚える',
          explanation:
            '「春はあけぼの」「祇園精舎の鐘の声」「つれづれなるままに」が時代と作者の合図だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '時代の空気を映した「ブログ」と「歴史ドラマ」',
          body: '平安の貴族ブログが枕草子、源平合戦を語る長編ドラマが平家物語、鎌倉末期のひとりごとエッセイが徒然草だと思えばスッと頭に入るよ。',
        },
        visual: {
          title: '代表3作品の時代とジャンル年表',
          body: '成立した時代順に並べると流れが見えるよ。',
          diagram: {
            kind: 'timeline',
            caption: '平安〜鎌倉（南北朝）の代表古典',
            events: [
              {
                marker: '平安中期',
                title: '枕草子（清少納言）',
                detail: '随筆。「春はあけぼの」など四季の美を観察',
              },
              {
                marker: '鎌倉前期',
                title: '平家物語（作者未詳）',
                detail: '軍記物語。無常観のもと源平の興亡を語る',
              },
              {
                marker: '鎌倉末〜南北朝',
                title: '徒然草（兼好法師）',
                detail: '随筆。「つれづれなるままに」で世相を論じる',
              },
            ],
          },
        },
        textbook: {
          title: '日本の代表古典文学',
          body: '枕草子（平安中期・随筆・清少納言）、平家物語（鎌倉時代・軍記物語）、徒然草（鎌倉末期〜南北朝・随筆・兼好法師）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '3作品のうち「戦いの興亡を語ったもの」と「随筆（エッセイ）」の2グループに分けてみよう。',
        checkQuestion: '「祇園精舎の鐘の声」で始まる無常観の物語はどの作品だったかな？',
      },
      miniTeacherPromptHint: '例：「平安の貴族エッセイ、鎌倉の軍記、鎌倉末期の…」で書いてみよう',
      answerPath: {
        steps: [
          '枕草子：平安中期・随筆（清少納言）',
          '平家物語：鎌倉前期・軍記物語',
          '徒然草：鎌倉末〜南北朝・随筆（兼好法師）',
        ],
        finalAnswerTex: '\\text{枕(平安随筆)・平家(鎌倉軍記)・徒然(随筆)}',
      },
    },
  },
];
