import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * 12 curated problems across English, Science, Social Studies, and Japanese
 * (Grades 7–9 / 各教科×3学年 1問ずつ). Showcases compare_table, timeline, step_flow, and number_line.
 */
export const OTHER_SUBJECTS_PROBLEMS_SEED: readonly SampleProblemSeed[] = [
  // ===== 英語 (3) =====
  {
    id: 'sample_eng_j1_third_singular',
    subjectId: 'english',
    unitId: 'eng_j1_third_singular',
    title: 'Does she play? で plays にならないのはなぜ？',
    badge: '中1・比較表図解',
    problemText: '次の文の（　）に入る正しい形を選びなさい。\nDoes she ( play / plays ) tennis?',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '主語が she なのに plays じゃダメな理由がモヤモヤする。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j1_third_singular',
      misconceptionDiagnosis: {
        empathyMessage: '主語が she だと気づけた視点はすごく正確だよ！',
        gapSummary:
          '三単現の「s」は1文の中に1回だけつければOK。疑問文では先頭の「Does」がすでにその役割を引き受けているところがポイントだよ。',
      },
      keyFocusPoints: [
        {
          title: '「s」のバトンは1文に1回だけ',
          explanation:
            '普通の文なら動詞に s をつけるけど、Does が出た瞬間に動詞はすっぴん（原形）に戻るよ。',
        },
        {
          title: 'Does = do + es（仕事を引き受ける係）',
          explanation: '助動詞の do が三人称単数の印を預かって先頭に出るイメージだよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '「s」のたすきリレー',
          body: 'リレーのたすき（s）を、普通の文では動詞さんが持っているよ。でも疑問文や否定文では**先頭の Does くんがたすきを受け取って走る**から、後ろの動詞さんは身軽な「原形」になるんだ。',
        },
        visual: {
          title: '肯定文と疑問文の役割を比較',
          body: '「s の印」がどこへお引越ししているか表で比べてみよう。',
          diagram: {
            kind: 'compare_table',
            caption: 's（es）の印は1文に1か所だけ',
            columns: ['肯定文', '疑問文'],
            rows: [
              { label: '先頭の係', values: ['なし', 'Does（sを引き受ける）'] },
              { label: '動詞の形', values: ['plays（sを持つ）', '原形（たすきを渡した後）'] },
              { label: '意味', values: ['彼女はテニスをする', '彼女はテニスをする？'] },
            ],
          },
        },
        textbook: {
          title: '三人称単数現在の疑問文',
          body: '主語が三人称単数で現在形の一般動詞の疑問文は「Does + 主語 + 動詞の原形 〜?」の語順になる。否定文（doesn’t）でも同じく後ろは原形だよ。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '文の先頭に「Does」があるかチェックして、すでに s の役割が終わっているか確かめよう。',
        checkQuestion: 'たすきを先頭へ渡したあとの動詞は、どんな形を選ぶべきかな？',
      },
      miniTeacherPromptHint: '例：「s のたすきを Does が先に持つから…」のように説明してみよう',
      answerPath: {
        steps: [
          '疑問文の先頭にある Does が三単現の「s」を引き受けている',
          'そのため後ろの動詞は原形（s なし）を選ぶ',
        ],
        finalAnswerTex: '\\text{play}',
      },
    },
  },
  {
    id: 'sample_eng_j2_infinitive_gerund',
    subjectId: 'english',
    unitId: 'eng_j2_gerund',
    title: 'enjoy の後ろ、なぜ to 〜 じゃなくて 〜ing？',
    badge: '中2・比較表図解',
    problemText: '次の（　）に入る形を選びなさい。\nI enjoy ( to read / reading ) books.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「〜すること」はどっちも同じ意味なのに使い分けが覚えにくい。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j2_gerund',
      misconceptionDiagnosis: {
        empathyMessage: 'どちらも日本語では「〜すること」と訳すから迷うのは当然だよ！',
        gapSummary:
          'to＋原形（不定詞）は「これから先の矢印」、〜ing（動名詞）は「今まさに味わっている・続けてきた行動」というイメージの違いがあるんだ。',
      },
      keyFocusPoints: [
        {
          title: 'to は「未来の矢印 →」',
          explanation: 'want（したい）・hope（望む）のように、これから向かう目標と相性バツグン。',
        },
        {
          title: '〜ing は「リアルな体験・動作」',
          explanation:
            '実際にやりながら味わう・終わらせる・避ける系の動詞（enjoy / finish / practice）と組み合うよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '「計画メモ」か「体験ムービー」か',
          body: 'まだやっていないことに矢印を向けるなら **to（計画メモ）**、今やっている最中を再生している感覚なら **〜ing（体験ムービー）**。本を「楽しむ」のは実際にページをめくっている最中だよね！',
        },
        visual: {
          title: 'よく出る動詞の相性チェック表',
          body: '「これからの目標」か「いま・今までの体験」かで見分けてみよう。',
          diagram: {
            kind: 'compare_table',
            caption: '不定詞と動名詞のイメージ比較',
            columns: ['to + 原形（不定詞）', '〜ing（動名詞）'],
            rows: [
              {
                label: '時間イメージ',
                values: ['これから・未来向き →', '今・過去・くり返しの体験'],
              },
              {
                label: '相性のいい動詞',
                values: ['want / hope / decide', 'enjoy / finish / practice'],
              },
            ],
          },
        },
        textbook: {
          title: '動名詞のみを目的語にとる動詞',
          body: 'enjoy（楽しむ）・finish（終える）・practice（練習する）などの後ろは、動作の継続や完了を表すため動名詞（-ing）のみを目的語にとる（※stop の後ろは「〜するのをやめる＝-ing／〜するために立ち止まる＝to」と意味が変わるよ）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '「enjoy（楽しむ）」は、未来の予定と実際の体験のどちらに近いか考えてみよう。',
        checkQuestion: '表の「相性のいい動詞」を見ると、どちらの形を選ぶべきかな？',
      },
      miniTeacherPromptHint: '例：「楽しみは実際にやりながら味わうことだから…」で書こう',
      answerPath: {
        steps: [
          'enjoy は「実際に行っている体験」を楽しむ動詞なので動名詞（-ing）と結びつく',
          'read に -ing をつけた形を選ぶ',
        ],
        finalAnswerTex: '\\text{reading}',
      },
    },
  },
  {
    id: 'sample_eng_j3_present_perfect',
    subjectId: 'english',
    unitId: 'eng_j3_present_perfect',
    title: '現在完了形と過去形、何がどう違うの？',
    badge: '中3・比較表図解',
    problemText:
      '「私は3年前から東京に住んでいます」を現在完了形で表すときの考え方を整理しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「lived」だけじゃダメな理由がわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j3_present_perfect',
      misconceptionDiagnosis: {
        empathyMessage: '日本語の「住んだ」と「住んでいる」の境界、みんな最初に悩むポイントだよ！',
        gapSummary:
          '過去形は「過去の1点」を切り取るだけだけど、現在完了形は「過去から今までずっとつながっている線」を表す表現なんだ。',
      },
      keyFocusPoints: [
        {
          title: '過去形は「点」、現在完了形は「線」',
          explanation:
            '今はどうなっているか関係なく昔の話をするのが過去形。「今も続いている！」まで含むのが現在完了形だよ。',
        },
        {
          title: '「3年間」という期間の表し方',
          explanation:
            '期間の長さには for（for three years＝3年間）、過去の出発点には since（since 2023＝2023年から）を使い分けるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '昔の写真1枚 vs 録画中の動画',
          body: '過去形はアルバムに貼った**昔の写真1枚**（今どうしているかは不明）。現在完了形は3年前から**今もずっと録画が続いている動画**だよ。だから「今も住んでいる」なら動画のボタン（have + 過去分詞）を押すんだ。',
        },
        visual: {
          title: '過去形と現在完了形を比較',
          body: '「今とのつながりがあるか」に注目すると一瞬で整理できるよ。',
          diagram: {
            kind: 'compare_table',
            caption: '点（過去形）と線（現在完了形）の違い',
            columns: ['過去形', '現在完了形（継続）'],
            rows: [
              { label: 'イメージ', values: ['昔の1点だけ（写真）', '過去から今への線（動画）'] },
              { label: '今の状態', values: ['今も住むか不明', '今も続いている'] },
              {
                label: 'よく使う語',
                values: ['yesterday / last year', 'for（期間）/ since（起点）'],
              },
            ],
          },
        },
        textbook: {
          title: '現在完了形の継続用法（have + 過去分詞）',
          body: '「ずっと〜している」のように過去から現在まで続く状態は have / has + 過去分詞で表す。日本語で「3年前から」と言うとき、英語では期間（for three years＝3年間）を使うのが自然だよ（since は since 2023 のように起点の年・時点に使う）。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '主語が I のときの have と、live の過去分詞を並べてみよう。',
        checkQuestion:
          '「3年間（ずっと）」という期間の長さを表すには for と since のどちらを使うかな？',
      },
      miniTeacherPromptHint: '例：「過去形は昔の1点で、現在完了は今も…」で書こう',
      answerPath: {
        steps: [
          '過去から今まで継続しているので現在完了形 have lived を使う',
          '「3年前から」は期間の長さとして for three years で表すのが自然',
        ],
        finalAnswerTex: '\\text{I have lived in Tokyo for three years.}',
      },
    },
  },

  // ===== 理科 (3) =====
  {
    id: 'sample_sci_j1_density',
    subjectId: 'science',
    unitId: 'sci_j1_density',
    title: '鉄を半分に切ったら、密度も半分になる？',
    badge: '中1・ステップ図解',
    problemText:
      '質量 15.8g、体積 2.0cm³ の鉄の密度と、この鉄をちょうど半分に切ったときの密度を求めなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '質量が半分になるから密度も半分になると思ってしまった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j1_density',
      misconceptionDiagnosis: {
        empathyMessage:
          '半分にしたら数字も半分になりそうに見えるよね。そこが一番の引っかけポイント！',
        gapSummary:
          '密度は「全体の重さ」ではなく「1cm³あたりの混み具合（質量 ÷ 体積）」。切ると重さも体積も**同時に半分**になるよ。',
      },
      keyFocusPoints: [
        {
          title: '分子と分母が一緒に半分になる',
          explanation:
            '重さが $\\frac{1}{2}$ 倍になっても、かさ（体積）も $\\frac{1}{2}$ 倍になるから割り算の答えは約分されて変わらないよ。',
        },
        {
          title: '密度は「物質の指紋（変わらない特徴）」',
          explanation: '同じ物質・同じ温度なら、大きい鉄でも小さい鉄でも同じ値になるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '食パンを半分に切っても「味やふわふわ度」は同じ',
          body: 'ぎゅっと詰まったパンを半分に切ったら、重さは半分になるけど**1口サイズのぎっしり感**は変わらないよね。密度も同じで「同じ1cm³あたりの詰まり具合」を表しているんだ。',
        },
        visual: {
          title: '密度を確かめる3ステップ',
          body: '「質量 ÷ 体積」で同じ1cm³サイズにそろえてから比べるとスッキリするよ。',
          diagram: {
            kind: 'step_flow',
            caption: '切っても密度が変わらない理由',
            steps: [
              { title: '1. 元の比を割り算', detail: '質量 ÷ 体積 で1cm³あたりを出す' },
              { title: '2. 半分にカット', detail: '質量も体積も両方 1/2 になる' },
              { title: '3. 約分して比較', detail: '上下の 1/2 が消えて値は同じ！' },
            ],
          },
        },
        textbook: {
          title: '密度の定義',
          body: '単位体積（1cm³）あたりの質量を密度という。同じ物質であれば大きさや形を変えても一定である。',
          formulaTex: '\\text{密度} = \\frac{\\text{質量(g)}}{\\text{体積(cm}^3\\text{)}}',
        },
      },
      nextStepHint: {
        firstAction: 'まず元の「15.8 ÷ 2.0」を計算して、1cm³あたりの重さを出してみよう。',
        checkQuestion: '半分に切ったときの「7.9 ÷ 1.0」と比べるとどうなるかな？',
      },
      miniTeacherPromptHint: '例：「重さも大きさも一緒に半分になるから…」で説明しよう',
      answerPath: {
        steps: [
          '元の密度：$15.8 \\div 2.0 = 7.9\\text{ g/cm}^3$',
          '半分に切ると質量 $7.9$ g・体積 $1.0\\text{ cm}^3$ より密度は同じく $7.9\\text{ g/cm}^3$',
        ],
        finalAnswerTex: '7.9\\text{ g/cm}^3\\text{（変わらない）}',
      },
    },
  },
  {
    id: 'sample_sci_j2_ohms_law',
    subjectId: 'science',
    unitId: 'sci_j2_ohms_law',
    title: '並列回路にすると、全体の電流が増えるのはなぜ？',
    badge: '中2・比較表図解',
    problemText:
      '同じ電圧の電池に抵抗を1つつなぐ場合と、同じ抵抗を並列に2つつなぐ場合で、全体の電流がどう変わるか説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '抵抗が増えたら流れにくくなるはずなのに、並列だと増えるのが不思議。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j2_ohms_law',
      misconceptionDiagnosis: {
        empathyMessage: '「抵抗が増えたら減るはず！」という直感、物理のセンス抜群だよ！',
        gapSummary:
          '直列は「せまい道を2個つなぐ」ので流れにくくなるけれど、並列は「同じ幅の抜け道を2車線にする」イメージだから通りやすくなるんだ。',
      },
      keyFocusPoints: [
        {
          title: '並列回路では「電圧がどの道にもフルでかかる」',
          explanation:
            'どちらの抵抗にも電池と同じ勢い（電圧）がかかるから、1本ごとにフルの電流が流れるよ。',
        },
        {
          title: '合流地点で電流が足し算される',
          explanation: '2車線に分かれて流れた電流が、電池へ戻るときに1本にまとまるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'レジが1台 vs 2台に増えたスーパー',
          body: '行列（電気の流れ）が**直列**に2つの関所を通ると進みにくいよね。でも**並列**は横に並んだ同じ幅のレジ（出口）が2台になったイメージ！ 1台ごとに同じ勢い（電圧）で流れるから、全体の量はぐんと増えるんだ。',
        },
        visual: {
          title: '直列回路と並列回路の違いを比較',
          body: '道の増え方が「1本道」か「枝分かれ」かで見分けよう。',
          diagram: {
            kind: 'compare_table',
            caption: '直列回路と並列回路の電流・電圧',
            columns: ['直列回路', '並列回路'],
            rows: [
              { label: '道のイメージ', values: ['関所が連続する1本道', '横に並んだ2車線'] },
              { label: '電圧', values: ['抵抗ごとに分け合う', 'どの道にも同じ電圧'] },
              {
                label: '全体の流れやすさ',
                values: ['流れにくくなる（抵抗↑）', '流れやすくなる（抵抗↓）'],
              },
            ],
          },
        },
        textbook: {
          title: '並列回路の電流・電圧・抵抗',
          body: '並列回路では各枝に同じ電圧 $V$ がかかり、電源から流れる全体の電流は各枝の電流の和（$I = I_1 + I_2$）になる。',
          formulaTex: 'V = R \\times I,\\quad I = I_1 + I_2',
        },
      },
      nextStepHint: {
        firstAction: '1本あたりの抵抗にかかる電圧が「1個のとき」と比べて変わるか確かめてみよう。',
        checkQuestion: '同じ電流が流れる道が2本に合流すると、全体は何倍になるかな？',
      },
      miniTeacherPromptHint: '例：「並列は同じ幅の抜け道が増えるイメージで…」で書こう',
      answerPath: {
        steps: [
          '並列の各抵抗にも電池と同じ電圧がかかるため、それぞれに1個のときと同じ電流が流れる',
          '全体の電流は2本の電流の和になり、同じ抵抗2本なら 2 倍に増える（合成抵抗は半分）',
        ],
        finalAnswerTex: '\\text{全体の電流は2倍になる}',
      },
    },
  },
  {
    id: 'sample_sci_j3_ions_acids',
    subjectId: 'science',
    unitId: 'sci_j3_ions_acids',
    title: '酸とアルカリを混ぜると、なぜ中性になる？',
    badge: '中3・比較表図解',
    problemText:
      'うすい塩酸と水酸化ナトリウム水溶液を混ぜて中和するとき、水溶液中のどのイオン同士が結びつくか説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '化学式は覚えても、どうして酸の性質が消えるのかピンとこない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'sci_j3_ions_acids',
      misconceptionDiagnosis: {
        empathyMessage: '性質が「消えて水になる」仕組みまで考えようとするのは素晴らしい視点だよ！',
        gapSummary:
          '酸性・アルカリ性の正体を作っている「主役イオン」同士がペアを組んで別の無害な分子（水）に変身すると、お互いの特徴が打ち消されるんだ。',
      },
      keyFocusPoints: [
        {
          title: '酸性とアルカリ性の主役を1つずつ覚える',
          explanation:
            '酸性は水素の陽イオン、アルカリ性は水酸化物イオン（陰イオン）がそれぞれの特徴を作っているよ。',
        },
        {
          title: '脇役イオンは残って「塩（えん）」になる',
          explanation:
            '塩酸側の陰イオンと、水酸化ナトリウム側の陽イオンは水中に残り、乾かすと白い結晶になるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '赤い絵の具と消色液がくっついて透明の水に',
          body: '酸性の正体チーム（＋）とアルカリ性の正体チーム（−）がちょうど同数で出会うと、**手を組んでただの水に変身**するんだ。正体の粒がいなくなるから、性質がぴったり中性に戻るよ。',
        },
        visual: {
          title: '主役イオンと脇役イオンを整理',
          body: '混ぜたときに「くっつくペア」と「残るペア」を表で分けて見よう。',
          diagram: {
            kind: 'compare_table',
            caption: '中和に関わるイオンの役割分け',
            columns: ['塩酸（酸性）', '水酸化ナトリウム（アルカリ）'],
            rows: [
              { label: '性質の主役', values: ['水素イオン（H⁺）', '水酸化物イオン（OH⁻）'] },
              { label: '脇役のイオン', values: ['塩化物イオン（Cl⁻）', 'ナトリウムイオン（Na⁺）'] },
            ],
          },
        },
        textbook: {
          title: '中和反応のイオン式',
          body: '酸とアルカリが過不足なく反応すると、それぞれの性質のもとになるイオンが結びついて水ができ、同時に塩（えん）が生じる。',
          formulaTex: '\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}',
        },
      },
      nextStepHint: {
        firstAction:
          '表の「性質の主役」の2つのイオン記号を並べて、合わせると何の分子になるか確かめよう。',
        checkQuestion: '水素が2個・酸素が1個くっつくと、どんな身近な物質になるかな？',
      },
      miniTeacherPromptHint: '例：「性質のもとになる2つのイオンが手をつないで…」で説明しよう',
      answerPath: {
        steps: [
          '塩酸の $\\text{H}^+$ と水酸化ナトリウム水溶液の $\\text{OH}^-$ が結びつく',
          '水（$\\text{H}_2\\text{O}$）ができることで酸性・アルカリ性の性質が打ち消し合う',
        ],
        finalAnswerTex: '\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}',
      },
    },
  },

  // ===== 社会 (3) =====
  {
    id: 'sample_soc_j1_timezone',
    subjectId: 'social',
    unitId: 'soc_j1_timezone',
    title: '日本とロンドンの時差を求めるコツ',
    badge: '中1・数直線図解',
    problemText:
      '東経135°の日本（明石）と経度0°のロンドンでは、何時間の時差があり、どちらが早いか求めなさい（サマータイムは考えない）。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '15で割るのは知ってるけど、どっちが進んでいて遅れているか逆になる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j1_timezone',
      misconceptionDiagnosis: {
        empathyMessage:
          '時差の計算で一番ミスしやすいのは「足すか引くか（どっちが早いか）」だよね！',
        gapSummary:
          '地球は西から東へ回るから、東にある国ほど先に太陽（朝）を迎えるよ。計算と方角の2つを分けて整理しよう。',
      },
      keyFocusPoints: [
        {
          title: '地球は24時間で360°ぐるっと1周',
          explanation: '1時間あたりに回る角度は $360^\\circ \\div 24 = 15^\\circ$ になるよ。',
        },
        {
          title: '東にあるほど朝が早い（時刻が進んでいる）',
          explanation:
            '日本は「日出ずる国」。ロンドンより東にあるから、日本の方が時刻が先を進むよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '太陽という懐中電灯が東から先に照らす',
          body: '暗い部屋で地球儀を回すと、東側にある日本が先に光（朝）を浴びるよね。だから同じ瞬間でも、**東にある日本はすでに夕方・夜、西のロンドンはまだ朝**というズレが生まれるんだ。',
        },
        visual: {
          title: '経度の数直線で距離を読む',
          body: '0°（ロンドン）から東へ 15° ずつ目盛りを進むイメージで数えよう。',
          diagram: {
            kind: 'number_line',
            caption: '経度15°ごとに1時間ずつ時刻が進む',
            min: 0,
            max: 150,
            points: [
              { value: 0, label: 'ロンドン(0°)' },
              { value: 135, label: '日本(135°)' },
            ],
            arrows: [{ from: 0, to: 135, label: '東へ135°（15°ずつ）' }],
          },
        },
        textbook: {
          title: '経度差と時差の関係',
          body: '標準時子午線の経度差を $15^\\circ$ で割ると時差（時間）が求まる。東側ほど時刻が早く（進み）、西側ほど遅れる。',
          formulaTex: '\\text{時差} = \\frac{\\text{経度差}}{15^\\circ}',
        },
      },
      nextStepHint: {
        firstAction: '日本とロンドンの経度差 $135^\\circ$ を $15^\\circ$ で割り算してみよう。',
        checkQuestion: '東側にある日本と西側のロンドンでは、どちらの方が時刻が進んでいるかな？',
      },
      miniTeacherPromptHint: '例：「15°で1時間ずつズレて、東にある日本は…」で書いてみよう',
      answerPath: {
        steps: [
          '経度差：$135^\\circ - 0^\\circ = 135^\\circ$',
          '15°で1時間なので $135 \\div 15 = 9$ 時間',
          '日本の方が東にあるため、日本の方が 9 時間早い',
        ],
        finalAnswerTex: '\\text{日本が9時間早い}',
      },
    },
  },
  {
    id: 'sample_soc_j2_meiji_restoration',
    subjectId: 'social',
    unitId: 'soc_j2_meiji_restoration',
    title: '明治政府が急いで「廃藩置県・学制」を進めた理由は？',
    badge: '中2・年表図解',
    problemText:
      '明治時代のはじめに、政府が「版籍奉還→廃藩置県→学制・徴兵令」と一気に改革を進めた背景を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '用語は覚えたけど、なぜあんなに急いで全部変えたのか流れがつながらない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j2_meiji_restoration',
      misconceptionDiagnosis: {
        empathyMessage: '用語の丸暗記で終わらせず「なぜ急いだの？」と考えるのが歴史の本質だよ！',
        gapSummary:
          'バラバラの藩のままでは欧米列強に対抗できなかったため、まず「1つの強い近代国家（中央集権）」にまとめ直す必要があったんだ。',
      },
      keyFocusPoints: [
        {
          title: 'ゴールは「不平等条約の改正と独立の維持」',
          explanation:
            '黒船来航で結ばされた不平等条約を直すには、欧米に認められる近代国家の仕組みが急務だったよ。',
        },
        {
          title: '「権力→お金→人材」の3点セットで土台づくり',
          explanation:
            'まず県にまとめて権力を1つにし（廃藩置県）、地租改正でお金を安定させ、学制・徴兵令で人材と軍を急いで整えたよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'バラバラの部活を1つの全国大会チームに統合',
          body: '各クラスが好き勝手に練習している状態では全国強豪校に勝てないよね。だからまず**監督・ルール・ユニフォーム・練習費**を1つに統一して（中央集権）、急いで強豪チームを作り直したイメージなんだ。',
        },
        visual: {
          title: '改革のつながりを年表でたどる',
          body: '単発の出来事ではなく、前の改革が次の改革の土台になっている流れを見よう。',
          diagram: {
            kind: 'timeline',
            caption: 'バラバラの藩から近代国家へ（流れ）',
            events: [
              { marker: '1869', title: '版籍奉還', detail: '土地と人民を天皇へ返させる第一歩' },
              {
                marker: '1871',
                title: '廃藩置県',
                detail: '藩を廃止し、政府から府知事・県令（のちの知事）を派遣',
              },
              { marker: '1872', title: '学制', detail: '全国に学校をつくり近代化の人材を育成' },
              {
                marker: '1873',
                title: '徴兵令・地租改正',
                detail: '近代的な軍隊と安定した税収を整備',
              },
            ],
          },
        },
        textbook: {
          title: '明治維新と富国強兵・中央集権',
          body: '欧米列強の植民地化を防ぎ不平等条約を改正するため、明治政府は藩を廃して中央に権力を集め、経済・教育・軍事の近代化を短期間で推進した。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          'まずは「外国に対抗するため」にすぐ必要になったものを、年表から1つだけ選んでみよう（権力・教育・軍・お金）。',
        checkQuestion: 'もし江戸時代のままバラバラの藩だったら、外国との交渉はどうなっていたかな？',
      },
      miniTeacherPromptHint: '例：「外国に対抗するには、バラバラの藩をまとめて…」で書こう',
      answerPath: {
        steps: [
          '欧米列強に対抗し、不平等条約を改正して独立を守る必要があった',
          'そのため藩を廃して中央集権体制を固め、教育（学制）・軍（徴兵令）・税（地租改正）を整えた',
        ],
        finalAnswerTex: '\\text{中央集権と近代国家づくり（不平等条約改正）}',
      },
    },
  },
  {
    id: 'sample_soc_j3_three_powers',
    subjectId: 'social',
    unitId: 'soc_j3_three_powers',
    title: '国会・内閣・裁判所、なぜ3つに分けるの？',
    badge: '中3・比較表図解',
    problemText:
      '日本の統治機構で「三権分立」が採用されている目的と、3つの機関それぞれの役割を整理しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '1つの機関が全部やったほうが速そうなのに、分ける理由が曖昧。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'soc_j3_three_powers',
      misconceptionDiagnosis: {
        empathyMessage: '「全部まとめたほうが効率良さそう！」はすごく現実的な疑問だよ！',
        gapSummary:
          '確かに速さは大事だけど、同じ組織が「ルール作り・実行・反則判定」を独占すると**国民の自由や人権が守れなくなる危険**があるんだ。',
      },
      keyFocusPoints: [
        {
          title: '権力の集中と暴走を防ぐ仕組み',
          explanation:
            '歴史上、1人の王様や1つの組織が権力を独占したときに国民が苦しんだ反省から生まれた知恵だよ。',
        },
        {
          title: '3つの機関が互いにブレーキをかけ合う',
          explanation:
            '「法律をつくる」「政治を行う」「法で裁く」を分け、抑制と均衡（チェック＆バランス）を保つよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '試合で「ルール係・プレイヤー・審判」を分けるのと同じ',
          body: 'もし1チームが自分でルールを決め、試合で点を入れ、**自分でアウト・セーフの審判**までしていたらフェアじゃないよね！ 国の政治も同じで、役割を3つに分けて見張り合うことで公正さを守っているんだ。',
        },
        visual: {
          title: '三権それぞれの役割を比較表で確認',
          body: '「何をする機関か」と「なぜ分かれているか」をセットで押さえよう。',
          diagram: {
            kind: 'compare_table',
            caption: '三権分立の役割分担',
            columns: ['機関', '主な役割'],
            rows: [
              { label: '立法権', values: ['国会', '法律をつくり、予算を議決する'] },
              { label: '行政権', values: ['内閣', '法律にもとづき政治を行う'] },
              { label: '司法権', values: ['裁判所', '争いを解決し憲法違反を見張る'] },
            ],
          },
        },
        textbook: {
          title: '三権分立と抑制・均衡',
          body: '国の権力を立法（国会）・行政（内閣）・司法（裁判所）の3つに分け、互いに抑制と均衡を保つことで権力の乱用を防ぎ、国民の人権を守る。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          'もし内閣が「国民の自由を奪う法律」を勝手に作って裁けたら何が起きるか考えてみよう。',
        checkQuestion:
          '表の3機関のうち、法律や命令・処分などが憲法に違反していないかチェックするのはどれかな？',
      },
      miniTeacherPromptHint: '例：「全部1つだと暴走するから、3つに分けて見張り合う」で一言OK！',
      answerPath: {
        steps: [
          '目的：権力の集中と乱用を防ぎ、国民の基本的人権を守るため（抑制と均衡）',
          '役割：立法（国会＝法律をつくる）、行政（内閣＝政治を行う）、司法（裁判所＝裁判を行う）',
        ],
        finalAnswerTex: '\\text{権力集中を防ぎ人権を守るため}',
      },
    },
  },

  // ===== 国語 (3) =====
  {
    id: 'sample_jpn_j1_parts_of_speech',
    subjectId: 'japanese',
    unitId: 'jpn_j1_parts_of_speech',
    title: '動詞と形容詞、言い切りの音で見分けるコツは？',
    badge: '中1・比較表図解',
    problemText:
      '「走る」と「美しい」はどちらも述語になります。品詞を確実に見分ける手順を整理しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「美しい」も「い」で終わるけど動詞との区別があいまい。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j1_parts_of_speech',
      misconceptionDiagnosis: {
        empathyMessage: 'どちらも「活用する自立語（用言）」だから似て見えるのは当然だよ！',
        gapSummary:
          '役割（述語になる）ではなく、**「言い切りの最後の音（段）」**で切り分けると迷わず一発で判定できるよ。',
      },
      keyFocusPoints: [
        {
          title: 'まずは「意味が1語でわかる＋形が変わる」を確認',
          explanation: '両方とも「ない」をつけて形が変わる「用言」グループの仲間だよ。',
        },
        {
          title: '言い切りの末尾の音（母音）を聞く',
          explanation: '動作なら「ウ段」、様子なら「い」、形容動詞は「だ」で終わるルールだよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ゴールの「最後の1音」でチーム分け',
          body: 'スポーツのゼッケンを見るみたいに、辞書の形（言い切り）にして**最後の音を声に出して伸ばす**だけ！「る〜（u）」なら動きチーム、「い〜（i）」なら様子チームだよ。',
        },
        visual: {
          title: '用言3兄弟の見分け比較表',
          body: '「言い切りの1文字」と「表す意味」を並べて確かめよう。',
          diagram: {
            kind: 'compare_table',
            caption: '動詞・形容詞・形容動詞の見分け方',
            columns: ['表すこと', '言い切り末尾'],
            rows: [
              { label: '動詞', values: ['動作・存在', 'ウ段（u/ku/su/ru…）'] },
              { label: '形容詞', values: ['性質・状態', '「い」で終わる'] },
              { label: '形容動詞', values: ['性質・状態', '「だ」で終わる'] },
            ],
          },
        },
        textbook: {
          title: '用言の分類（終止形）',
          body: '自立語で活用があり、単独で述語になれる3品詞（用言）は、終止形の語尾によって「ウ段＝動詞」「い＝形容詞」「だ＝形容動詞」に分類する。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「走る」と「美しい」をそのまま伸ばして発音し、末尾の母音（u か i か）を確かめよう。',
        checkQuestion: '表を見ると、「美しい」と同じ仲間で「静かだ」は何という品詞になるかな？',
      },
      miniTeacherPromptHint: '例：「言い切りの最後の音がウ段か『い』かで…」と説明しよう',
      answerPath: {
        steps: [
          'どちらも活用する自立語（用言）であることを確認する',
          '「走る」は終止形がウ段（る）で動作を表すので動詞',
          '「美しい」は終止形が「い」で状態を表すので形容詞',
        ],
        finalAnswerTex: '\\text{走る＝動詞／美しい＝形容詞}',
      },
    },
  },
  {
    id: 'sample_jpn_j2_keigo',
    subjectId: 'japanese',
    unitId: 'jpn_j2_keigo',
    title: '尊敬語と謙譲語、「いらっしゃる」と「うかがう」の違いは？',
    badge: '中2・比較表図解',
    problemText:
      '「先生が学校に（いらっしゃる / うかがう）」で、どちらが正しいか、理由とともに選びなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'どっちもていねいな言い方に見えて、使い分けが逆になることがある。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j2_keigo',
      misconceptionDiagnosis: {
        empathyMessage:
          '敬語の「どっちが尊敬でどっちが謙譲？」は大人でもよく迷う超重要テーマだよ！',
        gapSummary:
          '単語だけ丸暗記するのではなく、**「その動作をしている主語は誰か？」**を指差し確認するだけで見事に解決するよ。',
      },
      keyFocusPoints: [
        {
          title: 'ステップ1：動作の主語（矢印の出発点）を見る',
          explanation:
            '目上の人（先生）が動くのか、それとも自分（私）が動くのかがすべてを決めるよ。',
        },
        {
          title: '相手が動く＝尊敬語、自分が動く＝謙譲語',
          explanation: '尊敬語は相手を上に持ち上げ、謙譲語は自分を少し下げて相手を立てる表現だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'シーソーで「先生を立てる」2つの方法',
          body: 'シーソーの向かい側の先生を高くするやり方は2つ。**①先生側のいすをぐっと上げる（尊敬語）**か、**②自分が座る側をそっと下げる（謙譲語）**。主語が先生なら①、主語が自分なら②を選べばOK！',
        },
        visual: {
          title: '敬語3種類の矢印と主語を比較',
          body: '「誰の動作か」に注目して下の表と照らし合わせよう。',
          diagram: {
            kind: 'compare_table',
            caption: '尊敬語・謙譲語・丁寧語の使い分け',
            columns: ['動作の主語', '代表例（言う・話す）'],
            rows: [
              { label: '尊敬語', values: ['相手・目上の人', 'おっしゃる'] },
              { label: '謙譲語', values: ['自分・身内', '申し上げる'] },
              { label: '丁寧語', values: ['（聞き手へ配慮）', '言います・話します'] },
            ],
          },
        },
        textbook: {
          title: '尊敬語と謙譲語の識別',
          body: '敬意の対象の動作そのものを高めるのが尊敬語、自分側の動作を低めて相手への敬意を示すのが謙譲語。必ず主語（動作主）と対応づける。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '問題文の「学校に行く」という動作をしている人（主語）に丸をつけてみよう。',
        checkQuestion: 'その主語が目上の人なら、表の上段・中段のどちらを選ぶべきかな？',
      },
      miniTeacherPromptHint: '例：「誰の動作かを見て、相手なら尊敬語…」で書いてみよう',
      answerPath: {
        steps: [
          '動作の主語は「先生（目上の人）」',
          '相手の動作を高めて敬意を表すので尊敬語「いらっしゃる」を選ぶ',
        ],
        finalAnswerTex: '\\text{いらっしゃる（尊敬語）}',
      },
    },
  },
  {
    id: 'sample_jpn_j3_kanbun',
    subjectId: 'japanese',
    unitId: 'jpn_j3_kanbun',
    title: '漢文のレ点と一二点、どっちを先に読む？',
    badge: '中3・ステップ図解',
    problemText:
      '漢文の訓読で、レ点と一二点が同じ行に出てきたときの読む順番のルールを整理しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '返る順番で迷ってしまい、途中で行ったり来たりして混乱する。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j3_kanbun',
      misconceptionDiagnosis: {
        empathyMessage: '返り点はパズルみたいで、最初に行き詰まるのはみんな同じだよ！',
        gapSummary:
          '返り点は「上の字をいったん保留（ジャンプ）して、合図が出たら戻る」というルール。特に**レ点は「すぐ下を先」、一二点は「一を通ってから二へ」**の優先順位がカギだよ。',
      },
      keyFocusPoints: [
        {
          title: 'レ点は「1文字だけの短いジャンプ」',
          explanation:
            'レ点がついた字はすぐ飛ばして1つ下を読み、そのまま1つ上へ戻るよ（一文字ルール）。',
        },
        {
          title: '一二点は「2文字以上の大きなブロック」',
          explanation: '「二」を飛ばして下へ進み、「一」を読み終わった瞬間に「二」へ大きく戻るよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '小さいカッコ（レ点）を先に閉じてから大きいカッコ（一二点）',
          body: '算数の計算で（　）の中に小さなカッコがあったら**内側（近いところ）を先に処理**するよね。漢文もまったく同じで、すぐ隣だけ折り返すレ点が小回り優先なんだ！',
        },
        visual: {
          title: '返り点を迷わず読む3ステップ',
          body: '上からなぞって「印があればスキップ → 条件がそろったら戻る」と覚えよう。',
          diagram: {
            kind: 'step_flow',
            caption: 'レ点と一二点を同時に読むルール',
            steps: [
              { title: '1. 印がある字はスキップ', detail: '二点やレ点がついた字はいったん保留' },
              { title: '2. すぐ下とレ点を先に回収', detail: '小さい折り返し（レ点）を優先処理' },
              {
                title: '3. 「一」を読んだら「二」へ',
                detail: '一の直後に大きなジャンプで二へ戻る',
              },
            ],
          },
        },
        textbook: {
          title: '返り点の基本原則（レ点優先）',
          body: '返り点がついた漢字は読まずに下へ進み、レ点は直下の1字を読んだあと直上へ、一二点は「一」のついた字を読んだあと「二」のついた字へ返って読む。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '上から指でたどるとき、「二」と「レ」がついた字はいったん飛ばしてメモしておこう。',
        checkQuestion:
          '同じ場所にレ点と一二点が重なったら、小回りな方と大きい方のどちらを先に回収するかな？',
      },
      miniTeacherPromptHint: '例：「レ点はすぐ1文字戻って、一二点は『一』のあとに…」で書こう',
      answerPath: {
        steps: [
          '返り点のある字（二点・レ点）はいったん飛ばして下の字へ進む',
          'レ点を優先して直下の1字から直上へ戻り、最後に「一」を読んだ直後に「二」へ返って読む',
        ],
        finalAnswerTex: '\\text{レ点優先（「一」の直後に「二」へ返る）}',
      },
    },
  },
];
