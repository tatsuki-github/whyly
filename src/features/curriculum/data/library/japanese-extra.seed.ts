import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

/**
 * Remaining 9 junior-high Japanese units so Japanese covers 12/12 (100%) of the curriculum DAG.
 */
export const JAPANESE_LIBRARY_EXTRA_SEED: readonly SampleProblemSeed[] = [
  // 中1 (3)
  {
    id: 'sample_jpn_j1_sentence_structure',
    subjectId: 'japanese',
    unitId: 'jpn_j1_sentence_structure',
    title: '主語と述語を迷わず見抜く順番は？',
    badge: '中1・ステップ図解',
    problemText:
      '次の文の主語と述語を、迷わない手順で見つけなさい。\n「きのう、図書館で借りた本を妹が楽しく読んだ。」',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「本」や「きのう」など名詞が多くて、どれが主語かわからなくなる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j1_sentence_structure',
      misconceptionDiagnosis: {
        empathyMessage: '文の頭から主語を探すと、ひっかけの名詞に引っかかりやすいよね！',
        gapSummary:
          '日本語は **文のいちばん最後にある「述語」を先に見つけてから逆算する** のが鉄則なんだ。',
      },
      keyFocusPoints: [
        {
          title: 'ステップ1：まず文末の「述語」を取る',
          explanation: '「どうする・どんなだ・なんだ」にあたる結末の言葉を押さえよう。',
        },
        {
          title: 'ステップ2：述語に「誰が・何が？」と質問',
          explanation: '質問して返ってくる文節こそが本物の主語だよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '推理ドラマの「オチから犯人探し」',
          body: '文の最後（述語）という「起きた事件」を先に決め、「じゃあそれをやったのは誰？」と聞けば、長い飾りに惑わされず主役が一発で見つかるよ。',
        },
        visual: {
          title: '主語と述語を見つける2ステップ',
          body: '後ろから前へ逆算する順番を覚えよう。',
          diagram: {
            kind: 'step_flow',
            caption: '主語・述語を迷わず見つける手順',
            steps: [
              { title: '1. 文末の述語を探す', detail: '「どうした／どんなだ／なんだ」に注目' },
              { title: '2. 「誰が・何が？」と聞く', detail: 'その答えになる文節が主語になる' },
            ],
          },
        },
        textbook: {
          title: '文の成分（主語・述語）',
          body: '日本語の文は原則として文末に述語が置かれるため、述語を特定したうえで「何が・だれが（〜する）」の関係にある文節を探すと正確に主語を捉えられる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: 'この文のいちばん最後にある文節に線を引いてみよう。',
        checkQuestion:
          'その言葉に「だれが？」と質問したとき、一番しっくり返ってくるのはどの言葉かな？',
      },
      miniTeacherPromptHint: '例：「文末の述語を先に取ってから『だれが？』と…」で書いてみよう',
      answerPath: {
        steps: ['文末の述語は「読んだ」', '「だれが読んだ？」の答えは「妹が」'],
        finalAnswerTex: '\\text{主語＝妹が／述語＝読んだ}',
      },
    },
  },
  {
    id: 'sample_jpn_j1_fiction_reading',
    subjectId: 'japanese',
    unitId: 'jpn_j1_fiction_reading',
    title: '小説で「登場人物の気持ち」の根拠を探すコツ',
    badge: '中1・ステップ図解',
    problemText:
      '小説の読解で「主人公はどんな気持ちか」と聞かれたとき、自分の感想にならずに根拠を本文から見つける方法を説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「自分ならこう思う」で選んでしまい、選択肢を外すことが多い。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j1_fiction_reading',
      misconceptionDiagnosis: {
        empathyMessage:
          '感情移入できるのは読書好きの証拠！ただテストでは「筆者が残した証拠」を拾うゲームなんだ。',
        gapSummary:
          '心の中が直接書いていなくても、**行動・セリフ・風景の描写** の3つに気持ちのサインが必ず表れるよ。',
      },
      keyFocusPoints: [
        {
          title: '出来事の「前と後」で気持ちは動く',
          explanation: '事件が起きた直後のしぐさ（うつむく・握りしめる等）が最強のヒントだよ。',
        },
        {
          title: '「私なら」ではなく「本文の証拠」',
          explanation: '選択肢ごとに「本文のどの行が証拠？」と指さし確認するとミスが激減するんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '名探偵になって足あとを探す',
          body: '主人公が「悔しい」と言葉にしなくても、唇をかんだり空が暗く描かれたりしていたら、それが筆者の残した「感情の足あと」だよ。',
        },
        visual: {
          title: '本文から心情を読む3ステップ',
          body: '感情を言葉にする前の観察ルートを押さえよう。',
          diagram: {
            kind: 'step_flow',
            caption: '小説の心情を読み取る手順',
            steps: [
              { title: '1. きっかけの出来事', detail: '何があって場面が動いたかを押さえる' },
              { title: '2. 3つのサインを探す', detail: '行動・セリフ・情景描写に線を引く' },
              { title: '3. プラス／マイナス判定', detail: '前より前向きか落ち込んだかを確認' },
            ],
          },
        },
        textbook: {
          title: '文学的文章の心情読解',
          body: '登場人物の心情は直接的な心情語だけでなく、行動描写・会話文・情景描写と前後の出来事の変化を根拠に客観的に読み取る。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '次に小説を読むとき、登場人物の「表情・しぐさ」の文に印をつけてみよう。',
        checkQuestion:
          '出来事の前とあとで、主人公の気持ちはプラス向きとマイナス向きのどっちへ動いているかな？',
      },
      miniTeacherPromptHint: '例：「自分の感想ではなく、行動・セリフ・情景の…」で書いてみよう',
      answerPath: {
        steps: [
          'きっかけの出来事を特定し、直後の行動・セリフ・情景描写を本文の証拠として拾う',
          '「前と後の心情変化」をプラス／マイナスも含めて整理する',
        ],
        finalAnswerTex: '\\text{行動・セリフ・情景描写を根拠に読む}',
      },
    },
  },
  {
    id: 'sample_jpn_j1_expository_main_idea',
    subjectId: 'japanese',
    unitId: 'jpn_j1_expository_main_idea',
    title: '説明文で「筆者のいちばん言いたいこと」を探す場所',
    badge: '中1・比較表図解',
    problemText:
      '説明文を読むとき、「しかし」「つまり」「たとえば」の接続語がどんな目印になるか説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '全部大事な文に見えてしまい、要旨を短くまとめられない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j1_expository_main_idea',
      misconceptionDiagnosis: {
        empathyMessage:
          '全部を真剣に読もうとするから大変になるよね！接続語を「道路標識」として使うと一気に軽くなるよ。',
        gapSummary:
          '筆者の主張は、**「しかし」の後ろ（逆接）や「つまり」の後ろ（まとめ）** に集中しやすく、「たとえば」の後ろは補足例なんだ。',
      },
      keyFocusPoints: [
        {
          title: '接続語は文章のカーブやゴールの標識',
          explanation: '「しかし」が出たら前の通説をひっくり返す大事な本題が始まる合図だよ。',
        },
        {
          title: '「具体例」と「筆者の結論」を分ける',
          explanation: '「たとえば」の段落はわかりやすくする肉付けなので、要旨には原則入れないよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '道路の標識を見ながらドライブ',
          body: '「しかし」は急カーブの標識、「つまり」は到着ゴールの標識、「たとえば」は景色を楽しむサービスエリア。全部同じ速さで読むより、標識を意識すると迷わないよ。',
        },
        visual: {
          title: '主な接続語の役割くらべ',
          body: 'どの標識の後ろに主張が来やすいか整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '説明文で注目すべき3つの接続語',
            columns: ['役割', '要旨への重要度'],
            rows: [
              {
                label: 'しかし（逆接）',
                values: ['前文との対立・筆者の主張への切り替え', 'とても高い（直後が本題）'],
              },
              {
                label: 'つまり（要約）',
                values: ['前の内容を言い換えて整理', 'とても高い（結論候補）'],
              },
              {
                label: 'たとえば（例示）',
                values: ['わかりやすい具体例', '低め（結論を支える補足）'],
              },
            ],
          },
        },
        textbook: {
          title: '接続語による論理把握',
          body: '逆接（しかし）・まとめ（つまり・したがって）の直後に筆者の主張が現れやすく、例示（たとえば）は主張を支える具体例を示す。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '長い説明文を見たら、まず「しかし」と「つまり」に三角や丸の印をつけてみよう。',
        checkQuestion:
          '要旨を短くまとめるとき、「たとえば」以下の細かい例は残すべきかな、省くべきかな？',
      },
      miniTeacherPromptHint: '例：「『しかし』『つまり』の直後が筆者の本題で…」で書いてみよう',
      answerPath: {
        steps: [
          '「しかし」の後は通説を覆す主張、「つまり」の後は要約・結論になりやすい',
          '「たとえば」の後は具体例なので結論と区別して読む',
        ],
        finalAnswerTex: '\\text{逆接・要約の直後に主張、例示は補足}',
      },
    },
  },

  // 中2 (3)
  {
    id: 'sample_jpn_j2_conjugation',
    subjectId: 'japanese',
    unitId: 'jpn_j2_conjugation',
    title: '五段活用と上一段・下一段を一発で見分けるコツ',
    badge: '中2・比較表図解',
    problemText: '「書く」「起きる」「食べる」の活用の種類を、一番ミスの少ない手順で見分けなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「いる」「える」の響きだけで判断してカ変動詞や五段動詞と混ざる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j2_conjugation',
      misconceptionDiagnosis: {
        empathyMessage: '語尾だけで見分けようとすると「走る」「帰る」みたいな罠に引っかかるよね！',
        gapSummary:
          'いちばん確実な方法は、**すぐ後ろに「ない」を付けて、その直前の音（母音）を聞く** テストなんだ。',
      },
      keyFocusPoints: [
        {
          title: '「〜ない」の直前の音（段）を確認',
          explanation:
            'ア段なら五段、イ段なら上一段、エ段なら下一段とスッキリ判定できるよ（変格2語だけ別枠）。',
        },
        {
          title: '「する・来る」だけ先に特別扱い',
          explanation: 'サ行変格（する）・カ行変格（来る）の2つだけは最初に確認しよう。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '声に出すリトマス試験紙',
          body: '「ない」を後ろにくっつけるだけで、言葉が自分のグループの色（あ・い・え）に変化して教えてくれるリトマス紙みたいな技なんだよ。',
        },
        visual: {
          title: '「ない」の直前の音で分類',
          body: '3つの活用の種類を母音の段で比較しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '動詞の活用種類の見分け方（未然形＋ない）',
            columns: ['「ない」直前の段', '活用の種類'],
            rows: [
              { label: 'ア段（か・ら等）', values: ['a の音', '五段活用'] },
              { label: 'イ段（き・み等）', values: ['i の音', '上一段活用'] },
              { label: 'エ段（べ・け等）', values: ['e の音', '下一段活用'] },
            ],
          },
        },
        textbook: {
          title: '動詞の活用の種類（五段・上一段・下一段）',
          body: 'カ変（来る）・サ変（する）以外の動詞は、「ない」を接続させた直前の音の段で五段（ア段）・上一段（イ段）・下一段（エ段）を見分ける。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '3つの動詞それぞれの後ろに「ない」を付けて、声に出して読んでみよう。',
        checkQuestion:
          'それぞれの「ない」の直前の1文字は、ア段・イ段・エ段のどれになっているかな？',
      },
      miniTeacherPromptHint: '例：「『ない』を付けて直前の音がア・イ・エの…」で書いてみよう',
      answerPath: {
        steps: [
          '書か（ア段）ない → 五段活用',
          '起き（イ段）ない → 上一段活用',
          '食べ（エ段）ない → 下一段活用',
        ],
        finalAnswerTex: '\\text{書く＝五段／起きる＝上一段／食べる＝下一段}',
      },
    },
  },
  {
    id: 'sample_jpn_j2_argument_structure',
    subjectId: 'japanese',
    unitId: 'jpn_j2_argument_structure',
    title: '論説文の「具体」と「抽象」の往復の見抜き方',
    badge: '中2・比較表図解',
    problemText:
      '論説文で筆者がわざわざ身近な具体例を長く書く理由と、要約時の扱い方を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '具体例が面白くてそこばかり覚えてしまい、筆者の主張を見失う。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j2_argument_structure',
      misconceptionDiagnosis: {
        empathyMessage: '具体例は頭に残るから、そこに目が行くのはとても自然なことだよ！',
        gapSummary:
          '具体例は **主張（抽象）を納得させるための「証拠」** だから、具体例を見たら必ず「つまり一言で言うと？」と上へ戻って確認するんだ。',
      },
      keyFocusPoints: [
        {
          title: '抽象は「大きな結論」、具体は「わかりやすい例」',
          explanation:
            '難しい意見（抽象）だけだと伝わりにくいから、日常の例（具体）をはさんでいるよ。',
        },
        {
          title: '対比（AではなくB）もセットで効く',
          explanation:
            '「昔からあるやり方」と「新しい考え方」を並べることで、主張の輪郭がくっきりするんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'プレゼンの「結論スライド」と「写真スライド」',
          body: '結論の1文（抽象）だけ見せられても信じにくいから、説得力のある実験写真やエピソード（具体）を添えているイメージ。テストで聞かれるのは主に結論スライドの方だよ。',
        },
        visual: {
          title: '具体と抽象の役割を比較',
          body: 'どちらが要約の主役か表で整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '論説文の「抽象」と「具体」のちがい',
            columns: ['抽象（主張・一般論）', '具体（例・体験・データ）'],
            rows: [
              { label: '役割', values: ['筆者が本当に伝えたい核', '主張をわかりやすく支える'] },
              { label: '要約での扱い', values: ['必ず軸として残す', '短く削るか一言に言い換える'] },
            ],
          },
        },
        textbook: {
          title: '論説文の論理構造（具体と抽象）',
          body: '多くの論説文は、抽象的な主張と具体的な根拠・事例を往復しながら展開する。要約では具体部分を抽象化してまとめる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '長い具体例の直前と直後を読み直して、言い換えている短い1文を探してみよう。',
        checkQuestion:
          '要約が字数オーバーになりそうなとき、抽象と具体のどちらを先に短くするといいかな？',
      },
      miniTeacherPromptHint: '例：「具体例は主張を支える証拠だから、要約では…」で書いてみよう',
      answerPath: {
        steps: [
          '筆者の抽象的な主張をわかりやすく納得させる根拠として具体例を使う',
          '要約では具体例を省き（または抽象化し）、筆者の主張・結論を軸にまとめる',
        ],
        finalAnswerTex: '\\text{主張を支える根拠。要約では抽象を軸に残す}',
      },
    },
  },
  {
    id: 'sample_jpn_j2_kobun_basics',
    subjectId: 'japanese',
    unitId: 'jpn_j2_kobun_basics',
    title: '古文の歴史的仮名遣いで「はひふへほ」が変わるルール',
    badge: '中2・ステップ図解',
    problemText: '古文の「てふてふ」「思ひ出」を現代仮名遣いで読むルールを説明しなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'いつ「わいうえお」に変えて、いつそのままにするのかわからない。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j2_kobun_basics',
      misconceptionDiagnosis: {
        empathyMessage: '古文のつづりって最初は暗号っぽく見えるけど、ルールはたった2つだけなんだ！',
        gapSummary:
          'いちばん大事なのは **「ことばの途中・最後（語中・語尾）」にある は行だけ「わ行（わ・い・う・え・お）」に変える** ということだよ。',
      },
      keyFocusPoints: [
        {
          title: '先頭の「は・ひ・ふ・へ・ほ」は変えない',
          explanation:
            '「はな（花）」や「ひと（人）」など、単語の一番最初にあるときはそのまま読むよ。',
        },
        {
          title: '「あう→おう」「えう→よう」などの長音ルールも頻出',
          explanation:
            '母音のつながりを現代の発音（長音）に直すだけで、一気に知っている単語に聞こえてくるんだ（※動詞「言ふ→いう」のように表記が「いう」でも発音は「ゆう」になる例外に注意）。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '昔のスペルを今の読み仮名に翻訳',
          body: '英語の knight の k を読まないのと同じで、昔の日本語も書いた文字と時代ごとの発音がずれてきただけ。ルールを知れば今の言葉そのままの音が浮かんでくるよ。',
        },
        visual: {
          title: '歴史的仮名遣いを直す2ステップ',
          body: '単語の位置を見てから母音のつながりを整えよう。',
          diagram: {
            kind: 'step_flow',
            caption: '現代仮名遣いへの変換手順',
            steps: [
              {
                title: '1. 語中・語尾のハ行',
                detail: '先頭以外の「はひふへほ」を「わいうえお」へ',
              },
              {
                title: '2. 母音の組み合わせ',
                detail: '「あう→おう」「えう→よう」など発音通りに（動詞「言ふ→いう」等も確認）',
              },
            ],
          },
        },
        textbook: {
          title: '歴史的仮名遣いの基本規則',
          body: '語中・語尾のは行は原則として「わ・い・う・え・お」に直して読み、au→ō（おう）、eu→yō（よう）などの連母音も現代の発音に合わせる。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '「思ひ出」の「ひ」が、単語の先頭か途中かを見てみよう。',
        checkQuestion: '「てふ」をまず「てう」に直したら、現代ではどんな伸ばし音に近づくかな？',
      },
      miniTeacherPromptHint: '例：「先頭じゃない『はひふへほ』をわいうえおに…」で書いてみよう',
      answerPath: {
        steps: [
          '「てふてふ」→「てうてう」→「ちょうちょう」（語中・語尾のふ→う、てう→ちょう）',
          '「思ひ出」→「おもいで」（語中のひ→い）',
        ],
        finalAnswerTex: '\\text{ちょうちょう／おもいで}',
      },
    },
  },

  // 中3 (3)
  {
    id: 'sample_jpn_j3_kanji_idioms',
    subjectId: 'japanese',
    unitId: 'jpn_j3_kanji_idioms',
    title: '二字熟語の構成を迷わず見分けるコツ',
    badge: '中3・比較表図解',
    problemText:
      '次の二字熟語を「上の字が下の字を修飾」と「下の字が目的語（〜を）」で見分けなさい。\n「読書」「白紙」',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '訓読みに直したときに「〜を」「〜に」のどちらを入れればいいか迷う。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j3_kanji_idioms',
      misconceptionDiagnosis: {
        empathyMessage:
          '漢字2文字のまま見つめていると違いが見えにくいよね！**「ひらがなの助詞」を間にはさむ** と一瞬で判別できるよ。',
        gapSummary:
          '2つの漢字を訓読みにして、**「〜い／〜な（修飾）」** なのか、**「〜を（動作＋目的語）」** なのかをチェックしよう。',
      },
      keyFocusPoints: [
        {
          title: '修飾は「どんな＋名詞？」',
          explanation: '上の字が性質や色を説明していて、自然な名詞句になるパターンだよ。',
        },
        {
          title: '動＋目的語は漢文の語順と同じ',
          explanation:
            '英語の read a book と同じ「動詞が前・目的語が後ろ」になっているのが最大の特徴なんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '熟語を「短い日本語のフレーズ」にほぐす',
          body: '圧縮されたファイル（熟語）を展開して、元の文のつながり（白い＋紙／書＋を＋読む）に戻してあげると、英語や漢文の語順まで見えてくるよ。',
        },
        visual: {
          title: '代表的な二字熟語パターン比較',
          body: '読み下したときの語順で比べよう。',
          diagram: {
            kind: 'compare_table',
            caption: '二字熟語の構成パターンの見分け方',
            columns: ['ほぐした形', '代表イメージ'],
            rows: [
              { label: '上から修飾', values: ['上の字が下の字を説明', 'どんな〜？（状態・色）'] },
              {
                label: '下から上へ（〜を）',
                values: ['上の動詞が下の対象へ', '英語と同じ「動詞＋目的語」'],
              },
            ],
          },
        },
        textbook: {
          title: '二字熟語の構成',
          body: '二字熟語には「同義・類義」「対義」「修飾」「主語・述語」「述語・目的語（レ点で返って読む形）」などの関係がある。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '2つの熟語をそれぞれ訓読みの「長い日本語」に書き換えてみよう。',
        checkQuestion: '後ろから前に戻って「〜を〜する」と読むのはどっちかな？',
      },
      miniTeacherPromptHint: '例：「訓読みでほぐしたとき、英語みたいに後ろを…」で書いてみよう',
      answerPath: {
        steps: [
          '「読書」＝書を読む（上の字が動詞、下の字が目的語）',
          '「白紙」＝白い紙（上の字が下の字を修飾）',
        ],
        finalAnswerTex: '\\text{読書＝目的語関係／白紙＝修飾関係}',
      },
    },
  },
  {
    id: 'sample_jpn_j3_essay_writing',
    subjectId: 'japanese',
    unitId: 'jpn_j3_essay_writing',
    title: '条件記述・意見文で点が伸びる4ステップ',
    badge: '中3・ステップ図解',
    problemText:
      '定期テストや入試の「条件つき意見文（100字前後）」を説得力ある構成にする手順を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '思った順に書いてしまい、最後で結論がズレたり字数が足りなくなる。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j3_essay_writing',
      misconceptionDiagnosis: {
        empathyMessage:
          '頭から書き始めると途中で迷子になるの、みんな同じだよ！設計図を3秒で作るだけで劇的に変わるんだ。',
        gapSummary:
          '日本語の意見文は **「最初に結論を言い切る → 理由・具体例 → 最後にもう一度まとめ」** の型に乗せると読みやすさが倍増するよ。',
      },
      keyFocusPoints: [
        {
          title: '設問の「条件チェックリスト」を先に作る',
          explanation:
            '指定された語句・文末（〜と考える 等）・字数の9割以上など、減点されやすい条件に先に印をつけよう。',
        },
        {
          title: '1文目に立場をはっきり置く',
          explanation: '最初に結論があると、採点者も読者も迷わず次の理由を受け止められるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: 'ハンバーガーのバンズで理由を挟む',
          body: '上のパン（最初の結論）と下のパン（まとめ）で、中身のお肉（理由・具体例）をはさむと、パッと見ただけで形が崩れずしっかり伝わる意見文になるよ。',
        },
        visual: {
          title: '条件記述を組み立てる4ステップ',
          body: '書く前のチェックから仕上げまでを流れで確認しよう。',
          diagram: {
            kind: 'step_flow',
            caption: '伝わる意見文・条件記述の型',
            steps: [
              { title: '1. 条件に印をつける', detail: '字数・必須語句・文末指定を確認' },
              { title: '2. 結論を先に書く', detail: '自分の立場を1文目で明確にする' },
              { title: '3. 理由と具体例', detail: '「なぜなら〜」で根拠を1つ添える' },
              { title: '4. まとめ＆見直し', detail: '条件漏れと誤字脱字を最後に確認' },
            ],
          },
        },
        textbook: {
          title: '論理的な意見文・記述の構成',
          body: '主張（結論）→根拠（理由・具体例）→まとめの三段・四段構成で記述し、設問の条件（字数・指定語・文末表現）との整合を必ず確認する。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction: '次に記述問題を見たら、書き始める前にまず「必須の条件」に丸をつけてみよう。',
        checkQuestion:
          '結論を最後に隠す書き方と、最初に言い切る書き方では、どちらが相手にすぐ伝わるかな？',
      },
      miniTeacherPromptHint: '例：「最初に結論、真ん中に理由と具体例、最後に…」で書いてみよう',
      answerPath: {
        steps: [
          '設問条件（字数・指定語・文末）を先に確認',
          '結論 → 理由・具体例 → まとめ の順に組み立て、最後に見直す',
        ],
        finalAnswerTex: '\\text{条件確認 → 結論 → 理由/具体例 → まとめ}',
      },
    },
  },
  {
    id: 'sample_jpn_j3_poetry',
    subjectId: 'japanese',
    unitId: 'jpn_j3_poetry',
    title: '短歌と俳句のルール・表現技法の違いは？',
    badge: '中3・比較表図解',
    problemText:
      '短歌と俳句の形式の違いを説明し、「体言止め」を使うとどんな効果が生まれるか答えなさい。',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '音数と季語のルール、さらに表現技法の効果の書き方があやふや。',
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: 'jpn_j3_poetry',
      misconceptionDiagnosis: {
        empathyMessage:
          '短い言葉の中に景色と気持ちをぎゅっと閉じ込める仕組みが見えると、鑑賞がぐっと面白くなるよ！',
        gapSummary:
          '短歌は **31音の自由なリズム**、俳句は **17音＋季語** が基本。文末を名詞でピタッと止める「体言止め」は **余韻や印象の強さ** を生み出すんだ。',
      },
      keyFocusPoints: [
        {
          title: '短歌と俳句は「音数」と「季語」で区別',
          explanation:
            '俳句はさらに短い17音だからこそ、季節の映像が一瞬で浮かぶ季語の力が欠かせないよ。',
        },
        {
          title: '体言止めは「カメラのシャッター」',
          explanation:
            '動詞や「です」で終わらせず名詞でスパッと止めることで、その景色が心に長く残るんだ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '動画（短歌）とスナップ写真（俳句）',
          body: '短歌は少し長めだから気持ちの動きまで描ける短い動画みたい。俳句は季語を入れた1枚の鮮やかな写真で、最後を名詞（体言止め）で切ると「パシャッ」と余韻が残るよ。',
        },
        visual: {
          title: '短歌と俳句の基本ルール比較',
          body: 'まずは形と約束ごとを横に並べて整理しよう。',
          diagram: {
            kind: 'compare_table',
            caption: '短歌と俳句の形式くらべ',
            columns: ['短歌', '俳句'],
            rows: [
              {
                label: '音数（リズム）',
                values: ['五・七・五・七・七（31音）', '五・七・五（17音）'],
              },
              { label: '季語の決まり', values: ['なくてもよい', '原則として必要'] },
            ],
          },
        },
        textbook: {
          title: '短歌・俳句と体言止め',
          body: '短歌は5-7-5-7-7の31音で季語は不要、俳句は5-7-5の17音で原則季語を含む。文末を名詞（体言）で終える体言止めは、余韻を残し対象を印象づける効果がある。',
          formulaTex: null,
        },
      },
      nextStepHint: {
        firstAction:
          '「静かな夜に雨が降る。」と「静かな夜、雨。」を声に出して余韻の違いを比べてみよう。',
        checkQuestion: '短い17音のほうにだけ「季節をひとことで伝える単語」が必須なのはどっちかな？',
      },
      miniTeacherPromptHint: '例：「短歌は31音、俳句は17音＋季語で、体言止めは…」で書いてみよう',
      answerPath: {
        steps: [
          '短歌は五・七・五・七・七（31音・季語不要）、俳句は五・七・五（17音・季語が必要）',
          '体言止めは文末を名詞で切ることで余韻を残し、その語を印象づける',
        ],
        finalAnswerTex: '\\text{31音(季語不要)／17音+季語。余韻と強調}',
      },
    },
  },
];
