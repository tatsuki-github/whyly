import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Remaining 9 junior-high English units so English covers 12/12 (100%) of the curriculum DAG.
 */
export const ENGLISH_LIBRARY_EXTRA_SEED: readonly SampleProblemSeed[] = [
  // 中1 (3)
  {
    id: 'sample_eng_j1_be_vs_do',
    subjectId: 'english',
    unitId: 'eng_j1_be_vs_do',
    title: 'be動詞と一般動詞、なぜ一緒に置かない？',
    badge: '中1・比較表図解',
    problemText:
      '次の英文が文法的に誤っている理由を説明し、「ふだんサッカーをする」という意味で正しく直しなさい。\nI am play soccer.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「私は〜です」だからつい am を入れたくなった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j1_be_vs_do',
      misconceptionDiagnosis: {
        empathyMessage:
          '日本語の感覚で「私は〜」と考えるから am を入れちゃうの、すごくよく分かるよ！',
        gapSummary:
          '英語の1つの文には **「動詞（センター）」が原則1人だけ** という大ルールがあるんだ。',
      },
      keyFocusPoints: [
        {
          title: 'be動詞は「＝（イコール）」の記号',
          explanation: '名前・状態・場所など「A ＝ B」をつなぐときに使う動詞だよ。',
        },
        {
          title: '一般動詞は「アクション（動き）」',
          explanation:
            'play や like のように行動や気持ちを表す動詞がすでにあるなら、be動詞はお休みするよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ステージのセンターは1人まで',
          body: 'バンドのボーカル（動詞）が1つの曲に2人同時に別々のメロディで歌ったらごちゃごちゃになるよね。一般動詞がもう歌っているときは、be動詞はマイクを渡して下がるイメージだよ。',
        },
        visual: {
          title: '2種類の動詞を役割で比較',
          body: '言いたい内容が「＝」か「動き」か見分けよう。',
          diagram: {
            kind: 'compare_table',
            caption: 'be動詞と一般動詞の使い分け',
            columns: ['be動詞 (am/is/are)', '一般動詞 (play等)'],
            rows: [
              {
                label: 'イメージ',
                values: ['イコール（状態・職業）', 'アクション（動作・気持ち）'],
              },
              { label: '疑問文の作り方', values: ['be動詞を先頭に出す', 'Do/Does を借りる'] },
            ],
          },
        },
        textbook: {
          title: '単文の述語動詞のルール',
          body: '英語の基本文（進行形・受動態・完了形を除く）では、1つの主語に対して be動詞か一般動詞のどちらか一方だけを用いる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: 'この文で「する・遊ぶ」という動きを表している単語を丸で囲んでみよう。',
        checkQuestion: '動きを表す動詞がすでにあるとき、イコール役の am は必要かな？',
      },
      miniTeacherPromptHint: '例：「英語の1文には動詞が1つだけだから、動きの…」で書いてみよう',
      answerPath: {
        steps: [
          'play（一般動詞）があるため be動詞 am を外す（今している途中なら I am playing soccer.）',
          'I play soccer.',
        ],
        finalAnswerTex: '\\text{I play soccer.}',
      },
    },
  },
  {
    id: 'sample_eng_j1_progressive',
    subjectId: 'english',
    unitId: 'eng_j1_progressive',
    title: '現在進行形になぜ be動詞がいるの？',
    badge: '中1・比較表図解',
    problemText:
      '「彼女は今、英語を勉強しています」を現在進行形にするとき、必要な2つの部品を説明して英文を完成させなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'studying だけで良さそうなのに、なぜ is を足すのか不思議。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j1_progressive',
      misconceptionDiagnosis: {
        empathyMessage: '動詞に ing をつけたらすぐ進行形になりそうに見えるよね。いい疑問だよ！',
        gapSummary:
          '実は **-ing だけになった言葉はもう「動詞」ではない**（〜している状態）から、文にするための be動詞（＝）が必要なんだ。',
      },
      keyFocusPoints: [
        {
          title: '「主語 ＝ 勉強している真っ最中」という文',
          explanation: 'be動詞は「今その状態にあるよ！」と現在であることを伝えてくれるんだ。',
        },
        {
          title: '動詞の元の形に ing を足す',
          explanation: '普段の習慣（studies）と切り離して、カメラで今を切り取るイメージを持とう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '「勉強中」の札を首からかける',
          body: '動詞の -ing 形は「〜中」というシールみたいなもの。それだけでは「彼女は、〜中。」と少し不完全なので、あいだに「＝（です）」の be動詞を入れてつなぐイメージだよ。',
        },
        visual: {
          title: '現在形と現在進行形のちがい',
          body: '「いつも」か「まさに今」か、表で比べてみよう。',
          diagram: {
            kind: 'compare_table',
            caption: '現在形と現在進行形の比較',
            columns: ['現在形', '現在進行形'],
            rows: [
              { label: '表す時間', values: ['ふだんの習慣・事実', 'まさに今やっている途中'] },
              { label: '使う部品', values: ['一般動詞（または be動詞）', 'be動詞 ＋ 動詞ing'] },
            ],
          },
        },
        textbook: {
          title: '現在進行形の形と意味',
          body: '進行形は「be動詞（am/is/are）＋動詞の原形ing」で作り、進行中の動作を表す。疑問文は be動詞を前に出す。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '主語 She に対応する be動詞が am / is / are のどれかをまず確認しよう。',
        checkQuestion: '動詞 study に ing をつけるとき、y は消さずにそのまま付けられるかな？',
      },
      miniTeacherPromptHint: '例：「ingだけだと『〜中』の札だけだから、＝の…」で書いてみよう',
      answerPath: {
        steps: [
          '主語 She に対応する be動詞 is と studying を組み合わせる',
          'She is studying English now.',
        ],
        finalAnswerTex: '\\text{She is studying English now.}',
      },
    },
  },
  {
    id: 'sample_eng_j1_past_tense',
    subjectId: 'english',
    unitId: 'eng_j1_past_tense',
    title: 'Did の後ろが原形に戻る理由は？',
    badge: '中1・比較表図解',
    problemText:
      '次の文の（　）から正しい形を選び、理由を説明しなさい。\nDid you ( go / went ) to the park yesterday?',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'yesterday があるから went にしたくなった。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j1_past_tense',
      misconceptionDiagnosis: {
        empathyMessage: 'yesterday を見て「過去のことだ！」とすぐ反応できたのがナイスだよ！',
        gapSummary:
          '過去であることを示すサインは、1つの文で **先頭の Did が先に1回だけ引き受ける** ルールなんだ。',
      },
      keyFocusPoints: [
        {
          title: 'Did は「過去のリレーバトン」',
          explanation:
            '疑問文を作るときに先頭で過去形（do → did）になっているから、もう過去の目印は完了しているよ。',
        },
        {
          title: '後ろの動詞はオフモード（原形）',
          explanation:
            '三単現の Does のときとまったく同じ仕組みで、後ろの動詞はもとの姿に戻るんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '過去のハンコは1文に1つだけ',
          body: '書類の左上に「過去」という赤いスタンプ（Did）をもう押してあるから、後ろの動詞にもう一回スタンプを押すと二重押しになっちゃうよね。だから後ろはまっさらな原形でいいんだ。',
        },
        visual: {
          title: '肯定文と疑問文の比較',
          body: '過去の印がどこに付いているかを並べて見てみよう。',
          diagram: {
            kind: 'compare_table',
            caption: '過去形の肯定文と疑問文の役割分担',
            columns: ['肯定文', '疑問文'],
            rows: [
              { label: '過去の印を持つ語', values: ['後ろの一般動詞', '先頭の Did'] },
              { label: '動詞の姿', values: ['過去形に変化', 'もとの形（原形）'] },
            ],
          },
        },
        textbook: {
          title: '一般動詞の過去の疑問文・否定文',
          body: '一般動詞の過去の疑問文は「Did＋主語＋動詞の原形〜？」、否定文は「didn’t＋動詞の原形」を用いる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '文の先頭にある単語が、すでに過去形になっているか確かめてみよう。',
        checkQuestion: '三単現で Does が前に来たとき、後ろの動詞はどうなったか覚えているかな？',
      },
      miniTeacherPromptHint: '例：「過去の印は先頭のDidが預かっているから、後ろは…」と書いてみよう',
      answerPath: {
        steps: [
          '先頭の Did が過去の印を引き受けているため、後ろの動詞は原形に戻る',
          'Did you go to the park yesterday?',
        ],
        finalAnswerTex: '\\text{go}',
      },
    },
  },

  // 中2 (3)
  {
    id: 'sample_eng_j2_future',
    subjectId: 'english',
    unitId: 'eng_j2_future',
    title: 'will と be going to のイメージ差は？',
    badge: '中2・比較表図解',
    problemText:
      '「前から週末に映画を見る予定がある」と言うとき、will と be going to のどちらが自然か考えなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'どちらも「〜するつもり」と書いてあって違いがわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j2_future',
      misconceptionDiagnosis: {
        empathyMessage:
          '日本語訳が同じだから迷うよね。実は「いつ決めたか」のタイミングを見ると一気にクリアになるよ！',
        gapSummary:
          '今その場でパッと決めた気持ちなのか、**話す前から準備や予定が進んでいたか** の違いなんだ。',
      },
      keyFocusPoints: [
        {
          title: 'be going to は「すでにそこへ進んでいる」',
          explanation:
            '進行形っぽい形がヒント。前から予定が決まっていて実現に向かって動いているニュアンスだよ。',
        },
        {
          title: 'will は「その場の決意・予測」',
          explanation:
            'チャイムが鳴って「あ、私が出るよ！」のように、その瞬間に決めたことと相性バッチリなんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '切符を買ってある旅 vs 思いつきの寄り道',
          body: 'もう映画のチケットを予約して予定表に書いてあるなら「そこに向かって進んでいる」感覚。今友達と話していて「よし、行こう！」とその場で決めたなら瞬間スイッチの感覚だよ。',
        },
        visual: {
          title: '2つの未来表現のニュアンス比較',
          body: '決めたタイミングと後ろにくる形を確認しよう。',
          diagram: {
            kind: 'compare_table',
            caption: 'will と be going to の使い分け',
            columns: ['will', 'be going to'],
            rows: [
              { label: '決めた時期', values: ['話すその場・瞬間', '話す前から計画済み'] },
              { label: '後ろの形', values: ['動詞の原形', '動詞の原形'] },
            ],
          },
        },
        textbook: {
          title: '未来を表す表現の使い分け',
          body: 'どちらも後ろには動詞の原形を置くが、その場の意志・単純な予測には will、以前からの予定・根拠のある予測には be going to がよく用いられる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '問題文の「前から〜する予定」が、今パッと決めたことかどうか線を引いて確認しよう。',
        checkQuestion: 'すでに準備が動き出している感じに近いのは、どっちの形かな？',
      },
      miniTeacherPromptHint:
        '例：「前から決まっていた予定なら、向かっているイメージの…」と書いてみよう',
      answerPath: {
        steps: [
          '話す前から決まっていた予定には be going to を選ぶのが自然',
          '例：I am going to watch a movie this weekend.',
        ],
        finalAnswerTex: '\\text{be going to}',
      },
    },
  },
  {
    id: 'sample_eng_j2_infinitive',
    subjectId: 'english',
    unitId: 'eng_j2_infinitive',
    title: 'to + 動詞の原形の3つの用法の見分け方',
    badge: '中2・比較表図解',
    problemText: '次の英文の to read はどの用法か見分けなさい。\nI have a book to read.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「〜するために」なのか「〜するための」なのか訳が揺れる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j2_infinitive',
      misconceptionDiagnosis: {
        empathyMessage:
          '3つとも同じ形をしているから迷いやすいよね。直前の単語に目を向けるのが最強のコツだよ！',
        gapSummary:
          '不定詞の訳を暗記するより、**「to のすぐ前に何があるか（誰を説明しているか）」** を見るのが近道なんだ。',
      },
      keyFocusPoints: [
        {
          title: '直前が名詞なら、その名詞を詳しく説明',
          explanation:
            '「どんな本なの？」と前の名詞にツッコミを入れて通じるなら、名詞を飾るグループ（形容詞的）だよ。',
        },
        {
          title: '目的や原因を表すなら文全体を説明',
          explanation: '行動の目的や感情の原因・理由を足すなら副詞的用法なんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '前の名詞にくっつく付箋（ふせん）',
          body: '「water（水）」などの名詞のすぐ後ろに「飲むための！」と小さな付箋をペタッと貼っているイメージ。前のモノを説明するセットで1つの塊として読もう。',
        },
        visual: {
          title: '不定詞3用法の位置と見分け方',
          body: 'どこに置かれているかを表で確認してみよう。',
          diagram: {
            kind: 'compare_table',
            caption: '不定詞（to + 動詞の原形）の3用法',
            columns: ['役割', '見抜くヒント'],
            rows: [
              {
                label: '名詞的（〜すること）',
                values: ['主語・目的語（例：like to read）', 'それ単体で「〜こと」になる'],
              },
              {
                label: '形容詞的（〜ための）',
                values: ['名詞の直後（例：water to drink）', '前の名詞を説明する'],
              },
              {
                label: '副詞的（〜ために）',
                values: ['文末・感情の後（例：go to study）', '目的や理由を足す'],
              },
            ],
          },
        },
        textbook: {
          title: 'to 不定詞の3用法',
          body: '「to＋動詞の原形」は、位置と修飾先によって名詞的用法・形容詞的用法・副詞的用法の3つに働きが変わる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: 'この文で to read のすぐ前にある単語に丸をつけてみよう。',
        checkQuestion: '「読むための（どんな）本」と前の名詞にくっつけて訳すと自然かな？',
      },
      miniTeacherPromptHint: '例：「to のすぐ前に名詞があって、それを詳しく…」で書いてみよう',
      answerPath: {
        steps: ['直前の名詞 a book を「読むための本」と後ろから説明している', 'よって形容詞的用法'],
        finalAnswerTex: '\\text{形容詞的用法（〜するための）}',
      },
    },
  },
  {
    id: 'sample_eng_j2_comparison',
    subjectId: 'english',
    unitId: 'eng_j2_comparison',
    title: 'なぜ -er と more を使い分けるの？',
    badge: '中2・比較表図解',
    problemText:
      '次の2語で比較級を作るとき、-er をつけるか more を使うか考えなさい。\ntall / interesting',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「長い単語は more」とだけ聞いて、区切りの目安があいまい。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j2_comparison',
      misconceptionDiagnosis: {
        empathyMessage:
          '英語の「リズムの感覚」を知ると、丸暗記しなくても自然に選べるようになるよ！',
        gapSummary:
          'もともと長くてリズムが取りにくい単語のお尻にさらに -er を足すと **言いにくくなる** ため、前に目印の単語を置くんだ。',
      },
      keyFocusPoints: [
        {
          title: '声に出して「母音の拍数（音節）」を感じる',
          explanation:
            'taller はひと息でスッと読めるけど、interestinger は噛みそうになっちゃうよね。',
        },
        {
          title: '前に more を置けば後ろは元の形のまま',
          explanation: '二重に「more taller」と重ねるのは NG なので気をつけよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '短い名札は後ろに飾り、長い名札は前にシール',
          body: '短い名前ならお尻にチャームを付けても読みやすいけれど、長い名前にお尻まで足すと長すぎるから、前に分かりやすい「もっと！」のシールを貼るイメージだよ。',
        },
        visual: {
          title: '短い語と長い語の作り方比較',
          body: 'リズムと変化する場所を表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '比較級・最上級のパターン比較',
            columns: ['短い語（主に1音節など）', '長い語（音節が多い）'],
            rows: [
              { label: '比較級', values: ['語尾に -er を付ける', '前に more を置く'] },
              { label: '最上級', values: ['語尾に -est を付ける', '前に most を置く'] },
            ],
          },
        },
        textbook: {
          title: '形容詞・副詞の比較変化',
          body: '原則として短い語（主に1音節）は語尾変化（-er / -est）、長い語や -ful / -ing などで終わる語は more / most を前に置く。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '2つの単語を声に出して、母音の区切りがいくつくらいあるか数えてみよう。',
        checkQuestion: 'お尻に -er を付けてひと息で楽に言えるのはどちらかな？',
      },
      miniTeacherPromptHint: '例：「長い単語に -er を足すと言いにくいから…」で書いてみよう',
      answerPath: {
        steps: [
          'tall は短い1音節の語なので taller',
          'interesting は音節が多く（3〜4音節） -ing 型の語なので more interesting',
        ],
        finalAnswerTex: '\\text{taller / more interesting}',
      },
    },
  },

  // 中3 (3)
  {
    id: 'sample_eng_j3_passive',
    subjectId: 'english',
    unitId: 'eng_j3_passive',
    title: '受動態で be動詞＋過去分詞 が必要な理由',
    badge: '中3・比較表図解',
    problemText:
      '次の能動態の文を受動態にするとき、時制がどこで表されるか説明しなさい。\nKen broke this window.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '過去形だから be動詞を is のままにしてしまいそうになる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j3_passive',
      misconceptionDiagnosis: {
        empathyMessage: '元の文が過去形だと気づけているのが素晴らしいよ！',
        gapSummary:
          '過去分詞そのものには「現在・過去」の時計機能がないため、**時間の担当はすべて前の be動詞** に任せる仕組みなんだ。',
      },
      keyFocusPoints: [
        {
          title: '「される側」を先頭に引っ張り出す',
          explanation: '目的語（this window）を主役（主語）に置き替えるのが受け身のスタートだよ。',
        },
        {
          title: '時制と単複は be動詞だけで決める',
          explanation: '主語が単数で「過去」の話なら、過去用の be動詞を選ぶだけだよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '過去分詞は「〜された状態」のシール',
          body: '「作られた」「掃除された」というシールだけでは、昨日されたのか今されている（習慣・状態）のか分からないよね。だから先頭の be動詞が「今は」か「そのときは」かの時計役を務めるんだ。',
        },
        visual: {
          title: '現在と過去の受動態を比較',
          body: '後ろの過去分詞はそのまま、前の be動詞だけ切り替わるよ。',
          diagram: {
            kind: 'compare_table',
            caption: '受動態での時計（時制）の担当',
            columns: ['今の受け身', '過去の受け身'],
            rows: [
              { label: 'be動詞', values: ['am / is / are', 'was / were'] },
              { label: '後ろの形', values: ['過去分詞のまま', '過去分詞のまま'] },
            ],
          },
        },
        textbook: {
          title: '受動態の語順と時制',
          body: '受動態は「主語＋be動詞＋過去分詞（＋by 動作主）」で表し、時制や人称・数の変化はすべて be動詞が担う。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '元の文の broke が現在形か過去形かを確認し、新しい主語 this window が単数か複数かも見よう。',
        checkQuestion: '単数×過去を表す be動詞は am / is / are / was / were のうちどれかな？',
      },
      miniTeacherPromptHint: '例：「過去分詞は形が固定だから、時間の切り替えは…」で書いてみよう',
      answerPath: {
        steps: [
          '主語を This window、時制は過去なので was を選び、break の過去分詞 broken を置く',
          'This window was broken by Ken.',
        ],
        finalAnswerTex: '\\text{This window was broken by Ken.}',
      },
    },
  },
  {
    id: 'sample_eng_j3_participle',
    subjectId: 'english',
    unitId: 'eng_j3_participle',
    title: '名詞の後ろから修飾するとき、ing と過去分詞は？',
    badge: '中3・比較表図解',
    problemText:
      '「英語で書かれた本」を名詞の後ろから説明するとき、writing と written のどちらを使うか考えなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'どちらも「書く」に関係するから、どちらを後ろに置くか迷う。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j3_participle',
      misconceptionDiagnosis: {
        empathyMessage: '後置修飾は日本語と語順が逆になるから、最初に戸惑うのがふつうだよ！',
        gapSummary:
          '直前の名詞を主役にして **「自分からしている」のか「誰かにされている」のか** の矢印の向きだけ確認すれば一発で見分けられるよ。',
      },
      keyFocusPoints: [
        {
          title: '名詞から動詞への関係を文に直してみる',
          explanation: '「本が書く」のか「本が書かれる」のかを声に出してチェックしよう。',
        },
        {
          title: '進行の -ing / 受け身の過去分詞',
          explanation:
            '現在進行形で使ってきた -ing と、受動態の過去分詞のイメージがそのままつながるんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'スポットライトが「する側」か「される側」か',
          body: 'カメラが「公園で走っている犬（a dog running in the park）」に向いているときは能動（-ing）、「誰かに作られたケーキ（a cake made by him）」に向いているときは受け身（過去分詞）。矢印が自分から出るか、外から受けるかで見よう。',
        },
        visual: {
          title: '現在分詞と過去分詞の矢印くらべ',
          body: '名詞との関係の向きを表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '分詞の後置修飾の見分け方',
            columns: ['現在分詞 (-ing)', '過去分詞'],
            rows: [
              {
                label: '意味の関係',
                values: ['〜している（能動）', '〜されている／〜された（受動）'],
              },
              { label: 'つながる文法', values: ['現在進行形と同じ', '受動態と同じ'] },
            ],
          },
        },
        textbook: {
          title: '分詞による後置修飾',
          body: '他の語句を伴って名詞を修飾する場合、分詞のかたまりは名詞の後ろに置く。能動なら現在分詞、受動なら過去分詞を選ぶ。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '修飾される名詞「a book（本）」を主語にして、動作の矢印がどちら向きか考えてみよう。',
        checkQuestion: '本は自分の手で文字を書いているかな、それとも人に書かれた側かな？',
      },
      miniTeacherPromptHint: '例：「本は自分で書くのではなく書かれる側だから…」で書いてみよう',
      answerPath: {
        steps: ['「英語で書かれた（受け身）」なので過去分詞を使う', 'a book written in English'],
        finalAnswerTex: '\\text{written (a book written in English)}',
      },
    },
  },
  {
    id: 'sample_eng_j3_relative_pronoun',
    subjectId: 'english',
    unitId: 'eng_j3_relative_pronoun',
    title: '関係代名詞 who と which の接着剤の役目',
    badge: '中3・比較表図解',
    problemText:
      '次の2文を関係代名詞で1文につなぐとき、どれを使うか考えなさい。\nI have a dog. / It runs very fast.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'who / which / that のどれが当てはまるか、It をどうするかわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'eng_j3_relative_pronoun',
      misconceptionDiagnosis: {
        empathyMessage: '2つの文をつなぐパズル、手順を2つに分ければ驚くほどシンプルになるよ！',
        gapSummary:
          '関係代名詞は **「前の名詞と同じ人物・モノを指す代名詞（It等）」が変身した接着剤** なんだ。',
      },
      keyFocusPoints: [
        {
          title: '同じ対象を指す言葉をペアで探す',
          explanation: '1文目の名詞（先行詞）と、2文目の中でかぶっている代名詞を見つけよう。',
        },
        {
          title: '先行詞が「人」か「人以外」かで選ぶ',
          explanation:
            '先行詞が人間なら人専用の接着剤、モノや動物なら別の接着剤を使うよ（どちらにも使える万能タイプもある）。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'かぶっているピースを接着剤に交換',
          body: '2つの電車の車両に同じ名前の連結器が付いていたら重複しちゃうよね。後ろの文の It を外して、代わりに前の車両の種類に合った連結器（関係代名詞）をはめ込むイメージだよ。',
        },
        visual: {
          title: '主格の関係代名詞の選び方',
          body: '前の名詞（先行詞）の種類で表から選べるよ。',
          diagram: {
            kind: 'compare_table',
            caption: '関係代名詞（主格）の使い分け',
            columns: ['前の名詞が「人」', '前の名詞が「モノ・動物」'],
            rows: [
              { label: '専用の語', values: ['who', 'which'] },
              { label: '制限用法で共通（前置詞直後除く）', values: ['that', 'that'] },
            ],
          },
        },
        textbook: {
          title: '主格の関係代名詞',
          body: '後ろの節の主語にあたる代名詞を関係代名詞に置きかえ、先行詞の直後に置くことで名詞を後ろから修飾できる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '2文目の It が指している「1文目の名詞」が人か動物かに印をつけよう。',
        checkQuestion: 'かぶっている It は文に残すかな、それとも関係代名詞に置き換えて消すかな？',
      },
      miniTeacherPromptHint: '例：「2文目でかぶっている It を接着剤に…」で書いてみよう',
      answerPath: {
        steps: [
          '先行詞は a dog（動物）、2文目の It を which（または that）に替える',
          'I have a dog which runs very fast.',
        ],
        finalAnswerTex: '\\text{which (or that)}',
      },
    },
  },
];
