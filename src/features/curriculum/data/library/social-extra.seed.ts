import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Remaining 9 junior-high social studies units so social covers 12/12 (100%) of the curriculum DAG.
 */
export const SOCIAL_LIBRARY_EXTRA_SEED: readonly SampleProblemSeed[] = [
  // 中1 (3)
  {
    id: 'sample_soc_j1_climate',
    subjectId: 'social',
    unitId: 'soc_j1_climate',
    title: '雨温図から熱帯・乾燥帯・温帯を見抜くコツ',
    badge: '中1・比較表図解',
    problemText:
      '雨温図（気温の折れ線と降水量の棒グラフ）で「熱帯」と「乾燥帯」と「温帯」を見分ける手順を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '似ているグラフが多くて、何から先に見ればいいか迷ってしまう。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j1_climate',
      misconceptionDiagnosis: {
        empathyMessage:
          '全部の月を一気に見ようとすると混乱するよね。見る順番を固定するだけでグッと楽になるよ！',
        gapSummary:
          '最初に **気温の低さ（いちばん寒い月）** と **雨の合計量** の2軸で仕分けるのが最強のルールなんだ。',
      },
      keyFocusPoints: [
        {
          title: 'ステップ1：年中暑いか、寒い冬があるか',
          explanation: '赤道近くは季節の差が小さく年中高温、温帯は四季があって気温が波打つよ。',
        },
        {
          title: 'ステップ2：降水量（棒グラフ）の量を見る',
          explanation: '棒グラフがほとんど床に張り付いているなら雨が少ない乾燥帯と判断できるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '旅行の服装チェックと同じ',
          body: 'まず「一年中半そででOK？」と気温を見て、次に「傘はほぼ不要？」と雨量を見るだけで、行きたい地域の気候がすぐイメージできるよね。',
        },
        visual: {
          title: '3つの気候帯の特徴を比較',
          body: '気温と雨量の2軸で表に整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '雨温図で見る気候帯のチェック軸',
            columns: ['熱帯', '乾燥帯', '温帯'],
            rows: [
              {
                label: '気温（折れ線）',
                values: [
                  '年中高い（変化小）',
                  '昼夜・季節（夏と冬）の差が大きい',
                  '四季がある（山型）',
                ],
              },
              {
                label: '雨量（棒グラフ）',
                values: ['全体的に多い', 'きわめて少ない', '適度に降る'],
              },
            ],
          },
        },
        textbook: {
          title: '世界の気候区分と雨温図',
          body: 'まず最寒月の平均気温と最暖月の平均気温・年較差（気温差）を見て、次に年間降水量や季節配分から熱帯・乾燥帯・温帯・冷帯・寒帯を判定する。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '棒グラフがいちばん低くて年中ほとんど雨が降っていない気候帯は何か思い出してみよう。',
        checkQuestion: '逆に、折れ線がずっと高い位置で横ばいになっていたらどの気候帯に近いかな？',
      },
      miniTeacherPromptHint: '例：「雨温図はまず棒グラフ（雨）と折れ線（気温）の…」で書いてみよう',
      answerPath: {
        steps: [
          '降水量（棒グラフ）が極端に少なければ乾燥帯',
          '年中高温で雨も多ければ熱帯、四季の気温差があり適度に雨が降れば温帯（南半球は7月が低温になる点にも注意）',
        ],
        finalAnswerTex: '\\text{最寒月の気温と年間降水量から判定}',
      },
    },
  },
  {
    id: 'sample_soc_j1_ancient_japan',
    subjectId: 'social',
    unitId: 'soc_j1_ancient_japan',
    title: '飛鳥→奈良→平安で政治の中心はどう変わった？',
    badge: '中1・年表図解',
    problemText:
      '大化の改新から平安時代にかけて、天皇中心の律令国家がどのように形作られ、変化していったか流れを説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '時代名と制度（公地公民・班田収授・摂関政治）のつながりがバラバラ。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j1_ancient_japan',
      misconceptionDiagnosis: {
        empathyMessage:
          '暗記用語が多くて並び順がぐちゃっとなるよね。実は「誰が土地と権力を持ったか」で見ると1本の線になるよ！',
        gapSummary:
          '蘇我氏を倒して天皇中心にまとめた **律令政治** が、のちに土地の私有（荘園）と **藤原氏の摂関政治** へ移っていく流れなんだ。',
      },
      keyFocusPoints: [
        {
          title: '飛鳥〜奈良は「唐を見本にした中央集権」',
          explanation: '公地公民で土地と民を国のものにし、税を集めて平城京など大きな都を築いたよ。',
        },
        {
          title: '平安中期は「貴族（藤原氏）が支える政治」',
          explanation:
            '天皇が幼いときは摂政、成人後は関白として政務を補佐する仕組みが広がったんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '会社のルール作りから役員の時代へ',
          body: '最初は創業者（天皇）が直接みんなのルール（律令）を作って統率していたけど、組織が落ち着くと、社長の家族と親戚になった大幹部（藤原氏）が実質的な舵取りをするようになるイメージだよ。',
        },
        visual: {
          title: '古代の政治変化を年表で整理',
          body: '大きな節目を時系列でつなげよう。',
          diagram: {
            kind: 'timeline',
            caption: '飛鳥〜平安時代の政治の歩み',
            events: [
              {
                marker: '645年',
                title: '大化の改新',
                detail: '中大兄皇子らが公地公民を目指す改革を開始',
              },
              {
                marker: '701年',
                title: '大宝律令',
                detail: '唐を手本にした法律が整い律令国家が成立',
              },
              {
                marker: '710年',
                title: '平城京遷都',
                detail: '奈良時代の始まり。仏教文化（天平文化）が栄える',
              },
              {
                marker: '794年',
                title: '平安京遷都',
                detail: '都を京都へ移し、のちに摂関政治・国風文化が発展',
              },
            ],
          },
        },
        textbook: {
          title: '律令国家の形成と摂関政治',
          body: '大化の改新・大宝律令により中央集権的な律令体制が確立した。平安中期には藤原氏が天皇の外戚となり摂関政治を展開した。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '大化の改新のあと、法律として完成した仕組みの名前を年表から確かめてみよう。',
        checkQuestion:
          '都が奈良から京都へ移ったあと、日本の文化は唐風からどんな雰囲気へ変わったかな？',
      },
      miniTeacherPromptHint: '例：「天皇中心の法律政治から、平安時代には…」で書いてみよう',
      answerPath: {
        steps: [
          '大化の改新（645年）→大宝律令（701年）で天皇中心の律令国家を確立',
          '平安京遷都（794年）後、藤原氏が摂政・関白として権力を握る摂関政治へ変化した',
        ],
        finalAnswerTex: '\\text{律令国家の成立 → 藤原氏の摂関政治}',
      },
    },
  },
  {
    id: 'sample_soc_j1_kamakura_muromachi',
    subjectId: 'social',
    unitId: 'soc_j1_kamakura_muromachi',
    title: '御恩と奉公がくずれて鎌倉幕府が滅んだ理由',
    badge: '中1・ステップ図解',
    problemText:
      '元寇（モンゴル襲来）のあと、なぜ鎌倉幕府と御家人の信頼関係が崩れていったか説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '日本は守り切ったのに、どうして幕府の方が弱くなったのか不思議。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j1_kamakura_muromachi',
      misconceptionDiagnosis: {
        empathyMessage: '「戦って勝った（守り切った）のに弱る」って逆説的で面白いよね！',
        gapSummary:
          '幕府と御家人は **「土地の約束（御恩）」と「命がけの戦い（奉公）」のギブ＆テイク** で結ばれていたのがポイントなんだ。',
      },
      keyFocusPoints: [
        {
          title: '国内の戦いなら「奪った土地」をごほうびにできた',
          explanation:
            'でも元寇は外国からの防衛戦だったから、新しく配るための土地が増えなかったよ。',
        },
        {
          title: '出費だけ増えて御家人の生活が苦しくなった',
          explanation:
            '幕府は徳政令を出して借金を帳消しにしようとしたが、逆に信用や経済が混乱したんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'アルバイト代が払えないお店のチーム',
          body: '店長（幕府）が「がんばったらボーナス出すよ！」と約束して働かせたのに、防衛戦だから売上が増えずボーナスがほとんど出なかったら、店員（御家人）は離れていっちゃうよね。',
        },
        visual: {
          title: '元寇から幕府衰退への因果ステップ',
          body: '「勝ったのに不満がたまる」仕組みを順にたどろう。',
          diagram: {
            kind: 'step_flow',
            caption: '鎌倉幕府の結びつきが崩れた流れ',
            steps: [
              { title: '1. 元寇は防衛戦', detail: '御家人は命がけで戦い、武器や費用を自腹で負担' },
              { title: '2. 新しい土地がない', detail: '幕府が十分な恩賞（御恩）を配れない' },
              {
                title: '3. 不満と信頼低下',
                detail: '御恩と奉公のバランスが崩れ、倒幕の動きが強まる',
              },
            ],
          },
        },
        textbook: {
          title: '元寇と御恩・奉公の動揺',
          body: '元寇は防衛戦であったため新たな領地が得られず、幕府は御家人に十分な恩賞を与えられなかった。御家人の困窮と不満が幕府衰退の大きな原因となった。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '元の時代、御家人が「奉公」の代わりに幕府からもらっていたものを思い出してみよう。',
        checkQuestion: '新しい土地が手に入らない防衛戦では、約束の「ギブ」はどうなってしまうかな？',
      },
      miniTeacherPromptHint: '例：「防衛戦だから新しい土地がなくて恩賞が…」で書いてみよう',
      answerPath: {
        steps: [
          '元寇は外国からの防衛戦であり新たな土地を得られなかった',
          '十分な恩賞（御恩）を配れず、御家人の困窮と幕府への不満が広がった',
        ],
        finalAnswerTex: '\\text{新たな土地を得られず恩賞を配れなかったため}',
      },
    },
  },

  // 中2 (3)
  {
    id: 'sample_soc_j2_japan_regions',
    subjectId: 'social',
    unitId: 'soc_j2_japan_regions',
    title: '冬の日本海側が雪、太平洋側が晴れの理由は？',
    badge: '中2・比較表図解',
    problemText: '同じ冬なのに、日本海側で大雪が降り、太平洋側で晴れた日が続く理由を説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '季節風の向きと山の位置関係がいつもあやふやになる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j2_japan_regions',
      misconceptionDiagnosis: {
        empathyMessage:
          '日本のど真ん中にある「高い山脈」を思い浮かべると、一気に映像で見えてくるよ！',
        gapSummary:
          '冬は **北西からの冷たい季節風** が日本海でたっぷり水蒸気をもらい、山脈にぶつかって雪を全部降らせ切ってから太平洋側へ越えるんだ。',
      },
      keyFocusPoints: [
        {
          title: '海の上を通ると水蒸気（雪のもと）を吸収',
          explanation:
            '暖かい対馬海流が流れる日本海の上を通過すると、冷たい風が湿気をたっぷり抱え込むよ。',
        },
        {
          title: '山脈が巨大な「しぼり機」の役目',
          explanation:
            '高い山にぶつかって上昇→冷やされて雪を落とし切るから、反対側に出るときはカラカラに乾いているんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '水を吸ったスポンジを山でぎゅっと絞る',
          body: '日本海の上で水をいっぱい吸ったスポンジ（冬の風）が、日本の真ん中の山脈に押し当てられて水を全部絞り出すイメージ。山を越えて太平洋側に出るころにはカラカラに乾いているんだ。',
        },
        visual: {
          title: '冬の日本海側と太平洋側の比較',
          body: '風が届く順番と水分量の変化を表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '冬の日本列島での天気のちがい',
            columns: ['日本海側（山の手前）', '太平洋側（山の奥）'],
            rows: [
              { label: '季節風の状態', values: ['水蒸気をたっぷり含む', '山を越えて乾燥している'] },
              { label: '冬の天気', values: ['雪や曇りの日が多い', '晴れて乾燥した日が多い'] },
            ],
          },
        },
        textbook: {
          title: '冬の季節風と日本の気候',
          body: '冬はシベリア高気圧から北西の季節風が吹き、日本海で水蒸気を得て中央の山脈にぶつかることで日本海側に雪をもたらし、太平洋側には乾いた風として吹き下ろす。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '大陸から日本へ吹く「冬の風」がどの方角から来て、まずどの海を渡るか確かめよう。',
        checkQuestion:
          '山脈にぶつかって雪を落とし切った風は、太平洋側に出るとき湿っているかな、乾いているかな？',
      },
      miniTeacherPromptHint: '例：「日本海で湿気をもらった冬の風が、山で…」で書いてみよう',
      answerPath: {
        steps: [
          '冬の北西の季節風が日本海で水蒸気を含んで中央の山脈にぶつかる',
          '日本海側で雪を降らせたあと、山を越えるときは乾燥した風になり太平洋側が晴れやすい',
        ],
        finalAnswerTex: '\\text{季節風が山脈で雪を降らせ乾いて越えるため}',
      },
    },
  },
  {
    id: 'sample_soc_j2_sengoku_edo',
    subjectId: 'social',
    unitId: 'soc_j2_sengoku_edo',
    title: '江戸幕府が参勤交代をさせた本当のねらいは？',
    badge: '中2・ステップ図解',
    problemText:
      '江戸幕府が全国の大名に「参勤交代」を義務づけた理由を、幕府の支配のしくみから説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '大名を江戸に来させて何の得があったのかがピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j2_sengoku_edo',
      misconceptionDiagnosis: {
        empathyMessage:
          'ただあいさつに来させるだけでは、わざわざ莫大な費用をかける制度にはならないよね！',
        gapSummary:
          '戦国の時代が終わったばかりの江戸初期、**「反乱を起こすお金も隙も与えない」** という巧みな仕組みだったんだ。',
      },
      keyFocusPoints: [
        {
          title: '長い行列の旅費＝大名の財布を削る',
          explanation:
            '大勢の家来を連れて1年おきに行き来すると大きな出費になり、反乱軍を育てる余裕がなくなるよ。',
        },
        {
          title: '妻子を江戸に住まわせる＝人質の役目',
          explanation: '家族が江戸にいることで、国元に戻っても幕府に逆らいにくい状況を作ったんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '反則できないルールで平和を守る',
          body: '強い大名が地元でお金と兵隊を貯め込むとまた戦乱が起きるから、「定期的に本社（江戸）へ豪華な出張をさせて予算を使わせ、家族は社宅（江戸）に住ませる」ようにしたイメージだよ。',
        },
        visual: {
          title: '参勤交代のねらいと副産物',
          body: '幕府の意図と、そこから生まれた街の変化もあわせて見よう。',
          diagram: {
            kind: 'step_flow',
            caption: '参勤交代の仕組みと影響',
            steps: [
              { title: '1. 1年おきの往復', detail: '行列の旅費で大名の経済力を抑える' },
              { title: '2. 妻子の江戸居住', detail: '幕府に逆らいにくい抑止力にする' },
              { title: '3. 交通・商業の発展', detail: '宿場町や五街道・経済が活発化した' },
            ],
          },
        },
        textbook: {
          title: '幕藩体制と参勤交代',
          body: '3代将軍・徳川家光が武家諸法度で制度化した参勤交代は、大名の財政力を弱め謀反を防ぐと同時に、五街道や宿場町・城下町の発達を促した。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '大名が何十人・何百人もの家来を連れて江戸まで歩くとき、何が大量に消費されるか考えてみよう。',
        checkQuestion: 'それによって全国に生まれた道や町のプラス面はどんなことだったかな？',
      },
      miniTeacherPromptHint: '例：「大名に行列の費用を使わせて反乱を防ぎつつ…」で書いてみよう',
      answerPath: {
        steps: [
          '往復の莫大な旅費で大名の経済力を抑え、妻子を江戸に住まわせて幕府への反乱を防ぐため',
          '結果として五街道・宿場町や全国経済も発展した',
        ],
        finalAnswerTex: '\\text{大名の財政力を抑え反乱を防ぐため}',
      },
    },
  },
  {
    id: 'sample_soc_j2_modern_wars',
    subjectId: 'social',
    unitId: 'soc_j2_modern_wars',
    title: '明治〜大正の近代戦争と国際社会の流れは？',
    badge: '中2・年表図解',
    problemText:
      '日清戦争・日露戦争から第一次世界大戦を経て大正デモクラシーへ至る流れを整理しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '戦争の順番と条約名・国内の民主化運動のつながりが混乱する。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j2_modern_wars',
      misconceptionDiagnosis: {
        empathyMessage:
          '出来事が多い時期だけど、「10年ごとの節目」で見ると驚くほどきれいに並ぶよ！',
        gapSummary:
          '1894年（日清）→ 1904年（日露）→ 1914年（第一次世界大戦）とちょうど10年おきに国際情勢が動き、国内でも **普通選挙を求める声** が高まったんだ。',
      },
      keyFocusPoints: [
        {
          title: '10年ごとの3つの大きな戦争',
          explanation:
            '東アジアの覇権をめぐる日清・日露戦争から、ヨーロッパ中心の世界大戦へと広がったよ。',
        },
        {
          title: '戦争の影で「国民の権利」も拡大',
          explanation:
            '税金を負担した国民が政治参加を求め、大正時代の政党政治や普通選挙法につながったんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '10年刻みの階段ステップ',
          body: '1894・1904・1914と「ちょうど10年ごとのステップ」を覚えれば、前後の出来事（条約や運動）がその階段のどこに乗るかスッキリ整理できるよ。',
        },
        visual: {
          title: '10年おきの年表で一気に俯瞰',
          body: '外交と国内の動きを時系列で並べよう。',
          diagram: {
            kind: 'timeline',
            caption: '明治後期〜大正時代の主な流れ',
            events: [
              {
                marker: '1894年',
                title: '日清戦争',
                detail: '朝鮮をめぐり清と戦い、翌年に下関条約を結ぶ',
              },
              {
                marker: '1904年',
                title: '日露戦争',
                detail: 'ロシアと戦い、翌年にポーツマス条約を結ぶ',
              },
              {
                marker: '1914年',
                title: '第一次世界大戦',
                detail: '日英同盟をもとに参戦し、大戦景気が起こる',
              },
              {
                marker: '1925年',
                title: '普通選挙法成立',
                detail: '大正デモクラシーの末に満25歳以上の男子が選挙権を得る',
              },
            ],
          },
        },
        textbook: {
          title: '近代日本の対外関係と民主主義',
          body: '日清・日露戦争を経て日本の国際的地位が高まり産業革命が進む一方、第一次世界大戦前後には大正デモクラシーが広がり普通選挙法（1925年）が成立した。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '年表の「1894 → 1904 → 1914」の並びが何年おきか確認してみよう。',
        checkQuestion:
          '国民が大きな負担を背負ったあと、国内の政治に対してどんな権利を求めるようになったかな？',
      },
      miniTeacherPromptHint: '例：「10年おきの戦争のあと、国内では国民が…」で書いてみよう',
      answerPath: {
        steps: [
          '1894年日清戦争・1904年日露戦争・1914年第一次世界大戦と進み国際的地位と工業化が拡大',
          '一方で国民の政治参加要求（大正デモクラシー）が強まり、1925年の普通選挙法へつながった',
        ],
        finalAnswerTex: '\\text{日清→日露→第一次大戦と大正デモクラシー}',
      },
    },
  },

  // 中3 (3)
  {
    id: 'sample_soc_j3_showa_postwar',
    subjectId: 'social',
    unitId: 'soc_j3_showa_postwar',
    title: '戦後改革で日本社会のルールはどう変わった？',
    badge: '中3・年表図解',
    problemText:
      '第二次世界大戦のあと、日本の政治・経済・暮らしを大きく変えた戦後改革の流れを整理しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '財閥解体・農地改革・日本国憲法が何を目指していたかまとめて見たい。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j3_showa_postwar',
      misconceptionDiagnosis: {
        empathyMessage:
          '改革の名前をバラバラに覚えるより、共通のゴール1つで束ねると一気に頭に入るよ！',
        gapSummary:
          '戦後改革はすべて **「非軍事化（二度と戦争しない）」と「民主化（一部の人に集中させない）」** という2つの目的で進んだんだ。',
      },
      keyFocusPoints: [
        {
          title: '力の集中をほどく経済改革',
          explanation:
            '巨大な企業グループ（財閥解体）や大地主の土地集中（農地改革）を改めて公平さを広げたよ。',
        },
        {
          title: '国のいちばん上のルールを刷新',
          explanation:
            '大日本帝国憲法から日本国憲法へ変わり、主権が「天皇」から「国民」へ移ったんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '一部の人に集まったスイッチをみんなへ配り直す',
          body: '戦前は軍部や財閥や大地主に力が集中しやすかったから、戦後は「土地・経済・政治・教育」のルールを一斉に組み替えて、国民みんなで決める仕組み（民主化）へ切り替えたイメージだよ。',
        },
        visual: {
          title: '戦後日本の出発を年表で確認',
          body: '終戦から国際社会復帰までの流れを押さえよう。',
          diagram: {
            kind: 'timeline',
            caption: '戦後改革と独立までの主な出来事',
            events: [
              {
                marker: '1945年',
                title: '終戦・GHQによる改革開始',
                detail: '非軍事化・民主化のもと財閥解体や農地改革を進める',
              },
              {
                marker: '1946年',
                title: '日本国憲法公布',
                detail: '国民主権・基本的人権の尊重・平和主義を掲げる（翌年施行）',
              },
              {
                marker: '1951年',
                title: 'サンフランシスコ平和条約',
                detail: '調印（1952年発効で主権回復）。同日に日米安全保障条約も調印',
              },
              {
                marker: '1956年',
                title: '国際連合に加盟',
                detail: '国際社会への本格復帰を果たし高度経済成長へ',
              },
            ],
          },
        },
        textbook: {
          title: '戦後改革と日本国憲法',
          body: '終戦後、GHQの指示のもと非軍事化・民主化が進められ、農地改革・財閥解体・労働三法・教育基本法・日本国憲法（1946年公布・1947年施行）が整備された。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '財閥解体と農地改革に共通している「誰に力を集めすぎないか」を言葉にしてみよう。',
        checkQuestion: '日本国憲法の「公布（1946）」と「施行（1947）」の順番は合っているかな？',
      },
      miniTeacherPromptHint:
        '例：「二度と戦争をせず、一部の人に力が集中しないよう…」で書いてみよう',
      answerPath: {
        steps: [
          '非軍事化と民主化を軸に、財閥解体・農地改革・日本国憲法制定（1946年公布・1947年施行）を実施',
          '1951年調印（1952年発効）のサンフランシスコ平和条約で主権を回復し、1956年に国連加盟を果たした',
        ],
        finalAnswerTex: '\\text{非軍事化・民主化と主権回復}',
      },
    },
  },
  {
    id: 'sample_soc_j3_constitution',
    subjectId: 'social',
    unitId: 'soc_j3_constitution',
    title: '自由権と社会権、考え方の違いは？',
    badge: '中3・比較表図解',
    problemText: '基本的人権の中の「自由権」と「社会権」は、国との関係がどう違うか説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'どちらも人権なのに「国が口を出さない」か「国が助ける」かで逆に思える。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j3_constitution',
      misconceptionDiagnosis: {
        empathyMessage: 'そこを疑問に思えるのは公民がぐっと深まるサインだよ！',
        gapSummary:
          '自由権は **「国にじゃまされない権利」**、社会権は **「人間らしい生活のために国へ助けを求める権利」** で、国へのリクエストの向きが正反対なんだ。',
      },
      keyFocusPoints: [
        {
          title: '自由権は「国からの不自由をなくす」',
          explanation:
            '信仰・表現・職業選択など、国に制限されず自分の意思で決められるように守る権利だよ。',
        },
        {
          title: '社会権は「放っておくと困る人を守る」',
          explanation:
            '生存権・教育を受ける権利・勤労権など、国が積極的に仕組みを整えて支える権利なんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'テスト勉強の「干渉しないで」vs「教えて」',
          body: '好きな音楽や勉強法を選ぶときは「口を出さないで！（自由権）」と言いたいけど、困ったときに「教科書や教室を用意して！（社会権）」と支えてもらいたいよね。場面によって国の役割が変わるんだ。',
        },
        visual: {
          title: '自由権と社会権の役割比較',
          body: '「国に何をしてほしいか」の違いを表で確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '自由権と社会権における国の役割',
            columns: ['自由権', '社会権'],
            rows: [
              {
                label: '国へのお願い',
                values: ['口出し・制限をしないで', '支えや仕組みを用意して'],
              },
              { label: '主な例', values: ['表現の自由・信教の自由', '生存権・教育を受ける権利'] },
            ],
          },
        },
        textbook: {
          title: '自由権と社会権の対比',
          body: '自由権は国家権力からの自由（消極的権利）、社会権は健康で文化的な最低限度の生活などを保障させるため国家の関与を求める権利である。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「教育を受ける権利」は、国が何もしないでほっておく方か、学校を作る方か考えてみよう。',
        checkQuestion: '逆に「何を信じるか・何を話すか」は、国にどうしてもらいたいかな？',
      },
      miniTeacherPromptHint: '例：「自由権は国にじゃまされない、社会権は国に…」で書いてみよう',
      answerPath: {
        steps: [
          '自由権は国家からの制限を受けない権利（精神・身体・経済の自由）',
          '社会権は人間らしい生活を守るため国家の支援を求める権利（生存権・教育を受ける権利等）',
        ],
        finalAnswerTex: '\\text{不介入（自由権）と支援要求（社会権）}',
      },
    },
  },
  {
    id: 'sample_soc_j3_market_economy',
    subjectId: 'social',
    unitId: 'soc_j3_market_economy',
    title: '欲しい人が多いと値段が上がる本当の理由',
    badge: '中3・比較表図解',
    problemText:
      '需要量（買いたい量）が供給量（売りたい量）を上回ると、価格が上がる理由を説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'グラフの交点（均衡価格）に自然と動く理由がピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j3_market_economy',
      misconceptionDiagnosis: {
        empathyMessage:
          '価格が決まるルールは「買い手と売り手のせめぎ合い」で見るとめちゃくちゃ納得できるよ！',
        gapSummary:
          'モノが足りない（超過需要）ときは、**「少し高くても欲しい！」という買い手同士の競争** が起きて値段が上へ引っ張られるんだ。',
      },
      keyFocusPoints: [
        {
          title: '品薄（需要 ＞ 供給）は値上げのサイン',
          explanation:
            '高い値段をつけても売れるから売り手は強気になり、値段が上がって買える人も絞られるよ。',
        },
        {
          title: '売れ残り（需要 ＜ 供給）は値下げのサイン',
          explanation:
            '逆に作りすぎたら売り手同士が値下げ競争をして、買いたい人を増やそうとするんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '人気ライブの限定グッズ vs 夕方のスーパー',
          body: '残り10個の人気グッズを100人が欲しがったら「高くても買うよ」と値段が上がるよね。逆に夕方に弁当が余りまくっていたら割引シールが貼られて値段が下がるのと同じだよ。',
        },
        visual: {
          title: '需要と供給のバランス比較',
          body: '量の大小で価格がどちらに動くか表で確かめよう。',
          diagram: {
            kind: 'compare_table',
            caption: '需給バランスと価格の動き',
            columns: ['需要 ＞ 供給（品薄）', '需要 ＜ 供給（余り）'],
            rows: [
              { label: '起きる競争', values: ['買い手同士の取り合い', '売り手同士の値下げ競争'] },
              { label: '価格の動き', values: ['上がる方向へ動く', '下がる方向へ動く'] },
            ],
          },
        },
        textbook: {
          title: '価格メカニズムと均衡価格',
          body: '需要量が供給量を上回ると価格は上昇し、下回ると下落する。需要曲線と供給曲線の交点で両者が一致した価格が均衡価格である。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '値段が上がっていくと、「買いたい人」と「売りたいお店」はそれぞれ増えるか減るか考えてみよう。',
        checkQuestion: 'そうやって調整を続けると、最終的に2つの量はどこでピッタリ重なりそうかな？',
      },
      miniTeacherPromptHint: '例：「足りないときは買い手同士の競争で高くなり…」で書いてみよう',
      answerPath: {
        steps: [
          '買いたい量が多い品薄状態では買い手同士が競争し、売り手も強気になれるため価格が上昇する',
          '価格上昇で需要が減り供給が増えるため、最終的に均衡価格へ近づく',
        ],
        finalAnswerTex: '\\text{品薄で買い手同士が競争し価格が上昇する}',
      },
    },
  },
];
