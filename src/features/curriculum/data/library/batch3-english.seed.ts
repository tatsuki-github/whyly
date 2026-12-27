import {
  type CompactProblemInput,
  buildCompactSeed,
} from '@/features/curriculum/data/library/compact-seed';
import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

const eng = (item: CompactProblemInput): SampleProblemSeed => buildCompactSeed('english', item);

/**
 * Batch 3 English expansion: 16 units × 3 problems (kb / core / ta) = 48 problems.
 */
export const BATCH3_ENGLISH_SEED: readonly SampleProblemSeed[] = [
  // ===== 1. eng_j1_can (中1: 助動詞 can) =====
  eng({
    id: 'sample_eng_j1_can_kb',
    unitId: 'eng_j1_can',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'can の疑問文は先頭に出すだけ',
    badge: '中1・ステップ図解',
    problemText: '次の文を疑問文に直しなさい。\nHe can swim fast.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'Does he can swim fast? と do/does を足してしまった。',
    empathy: '主語が He だと、つい Does を先頭に出したくなっちゃうよね！',
    gap: '助動詞 can がある文は **does を呼ばず、can をそのまま主語の前へ出す** だけなんだ。',
    focus: [
      ['can は助っ人のリーダー', 'be動詞と同じく、自分で先頭へ動けるから do / does は不要だよ。'],
      ['後ろの動詞はずっと原形', '主語が三人称単数でも、can の後ろの動詞に s は付かないよ。'],
    ],
    analogy: [
      '自分でドアを開けられる係員',
      '一般動詞は自分では前に出られないけれど、can は自力で先頭に立てる頼もしい係員なんだ。',
    ],
    visual: {
      title: 'can の疑問文を作る2ステップ',
      body: '「見つける → 前へ移動」だけで完成するよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'can の疑問文の組み立て方',
        steps: [
          { title: '1. can を確認する', detail: '助動詞があるので do / does は出さない' },
          { title: '2. 主語の前へ移動', detail: '文頭を大文字にして最後に ? を置く' },
        ],
      },
    },
    textbook: [
      '助動詞 can の疑問文',
      'Can ＋ 主語 ＋ 動詞の原形 ＋ 〜? の語順で表し、末尾に疑問符を置く。主語が三人称単数でも動詞は原形のまま。',
      null,
    ],
    hint: [
      '文の中の助動詞 can に丸を付けて、do / does を足さずに動かしてみよう。',
      'その語を he の前へ移動して大文字で始め、最後に ? を付けるとどうなるかな？',
    ],
    miniHint: '例：「can は自分で前に出られるから does は…」で書いてみよう',
    steps: ['can を主語 He の前へ移動する', '文末に ? を付ける', 'Can he swim fast?'],
    finalAnswerTex: '\\text{Can he swim fast?}',
  }),
  eng({
    id: 'sample_eng_j1_can_core',
    unitId: 'eng_j1_can',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'Can you 〜? は能力と依頼のどっち？',
    badge: '中1・比較表図解',
    problemText:
      '次の英文の自然な日本語訳を選びなさい。\nCan you help me?\n(A) あなたは私を手伝うことができます。　(B) 私を手伝ってくれますか。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'can =「〜できる」とだけ覚えて直訳してしまった。',
    empathy: '単語帳で「can＝できる」って覚えると、会話のニュアンスに迷うよね！',
    gap: 'Can you 〜? は相手の能力をたずねるより、**「〜してくれますか」という依頼** として使うのが基本なんだ。',
    focus: [
      [
        '主語が you なら依頼のサイン',
        '相手に向かって「できますか？」と言うと、たいてい「やってほしい」のお願いになるよ。',
      ],
      [
        '主語が I なら許可のサイン',
        'Can I 〜? の形になると「〜してもいいですか？」と自分の行動の許可を聞くよ。',
      ],
    ],
    analogy: [
      '「これ開けられる？」の本音',
      '日本語でも固いフタを指して「これ開けられる？」と聞いたら、能力の質問じゃなく「開けて！」のお願いだよね。',
    ],
    visual: {
      title: 'can の3つの使い分け',
      body: '文の種類と主語をセットで確かめよう。',
      diagram: {
        kind: 'compare_table',
        caption: '助動詞 can の主な意味',
        columns: ['形', 'よくある意味'],
        rows: [
          { label: '肯定文', values: ['I can drive.', '能力（〜できる）'] },
          { label: 'Can you 〜?', values: ['Can you wait?', '依頼（〜してくれますか）'] },
          { label: 'Can I 〜?', values: ['Can I sit here?', '許可（〜してもいいですか）'] },
        ],
      },
    },
    textbook: [
      '助動詞 can の依頼・許可用法',
      'Can you ＋ 動詞の原形 〜? は親しい間柄での依頼、Can I ＋ 動詞の原形 〜? は許可を求める表現として広く用いられる。',
      null,
    ],
    hint: [
      'この文は誰に向かって、何をお願いしている場面かイメージしてみよう。',
      '直訳の「能力の確認」と「会話での依頼」のうち、どちらが自然な日本語かな？',
    ],
    miniHint: '例：「Can you 〜? は相手へのお願いだから…」で説明してみよう',
    steps: ['Can you 〜? は相手への依頼表現', '「私を手伝ってくれますか。」の (B) が自然'],
    finalAnswerTex: '\\text{(B)}',
  }),
  eng({
    id: 'sample_eng_j1_can_ta',
    unitId: 'eng_j1_can',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'Does she can 〜? がNGな理由を整理',
    badge: '中1・比較表図解',
    problemText: '次の誤った英文を正しく直しなさい。\nDoes she can speak Japanese?',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '主語が she の一般動詞の疑問文だから Does を付けてしまった。',
    empathy: '三単現の疑問文をしっかり覚えている人ほど引っかかりやすい問題だよ！',
    gap: '英語では **1つの文の助っ人の席は1つだけ**。can があるときは **does と同居できない** んだ。',
    focus: [
      [
        'can と do/does は同じ仲間',
        'どちらも先頭に出て疑問文を作る役目なので、どちらか1つで十分だよ。',
      ],
      ['後ろの動詞は原形のまま', 'speak は原形のまま残せばOK。s を足さないように注意しよう。'],
    ],
    analogy: [
      'キャプテンは1試合に1人だけ',
      'can も does も「疑問文のキャプテン」。2人同時に先頭へ並べると役割がかぶってごちゃつくんだ。',
    ],
    visual: {
      title: '疑問文のキャプテン比べ',
      body: '文に can が見えたら、do / does の出番はなしだよ。',
      diagram: {
        kind: 'compare_table',
        caption: '一般動詞だけ vs can ありの疑問文',
        columns: ['先頭の語', '後ろの動詞の形'],
        rows: [
          { label: 'can なし', values: ['Do / Does', '動詞の原形'] },
          { label: 'can あり', values: ['Can（does不要）', '動詞の原形'] },
        ],
      },
    },
    textbook: [
      '助動詞を含む疑問文',
      '法助動詞 can と do / does / did は同時に用いない。助動詞自体を主語の前に出して疑問文を構成する。',
      null,
    ],
    hint: [
      '文の中に does と can の2つが入っていることに気づけたかな？',
      '助動詞がすでにあるほうを残して、先頭へ出した疑問文に整えてみよう。',
    ],
    miniHint: '例：「can がある文では does を重ねずに…」で書いてみよう',
    steps: ['不要な Does を取り除く', 'can を先頭に出し大文字にする', 'Can she speak Japanese?'],
    finalAnswerTex: '\\text{Can she speak Japanese?}',
  }),

  // ===== 2. eng_j1_there_is (中1: There is / There are 構文) =====
  eng({
    id: 'sample_eng_j1_there_is_kb',
    unitId: 'eng_j1_there_is',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'There is と are は後ろの名詞で決まる',
    badge: '中1・比較表図解',
    problemText: '次の（　）に合う語を選びなさい。\nThere ( is / are ) two cats under the desk.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'There が先頭にあるからいつも is だと思ってしまった。',
    empathy: 'be動詞のすぐ前ばかり見ちゃうと、つい間違えやすいよね！',
    gap: 'There is / are の文では **本当の主語が be動詞の後ろにある** から、後ろの名詞が単数か複数かで決まるんだ。',
    focus: [
      [
        '先頭の There は目印だけ',
        '「そこに」という意味ではなく、「〜があります／います」の合図だよ。',
      ],
      [
        'すぐ後ろの名詞を数える',
        '単数や数えられない名詞なら単数扱い、2つ以上なら複数扱いの be動詞にするよ。',
      ],
    ],
    analogy: [
      'スポットライトが後ろの主役を照らす',
      '先頭の There は「はい、ここにいますよ！」というアナウンス。主役はその後ろに登場する名詞だよ。',
    ],
    visual: {
      title: '後ろの名詞で be動詞を判定',
      body: '「1つか、2つ以上か？」だけ見れば迷わないよ。',
      diagram: {
        kind: 'compare_table',
        caption: 'There is / are の選び方',
        columns: ['後ろの名詞', '例'],
        rows: [
          { label: '単数・不可算名詞', values: ['is', 'a dog / water'] },
          { label: '2つ以上（複数）', values: ['are', 'three dogs / many books'] },
        ],
      },
    },
    textbook: [
      'There is / are 構文の一致',
      'There is / are ＋ 主語 ＋ 場所 の語順で存在を表す。be動詞は直後に続く真主語の数（単数・複数）に一致させる。',
      null,
    ],
    hint: [
      '空欄のすぐ後ろにある名詞のかたまりは「two cats」で何匹いるかな？',
      '複数の名詞に合わせる be動詞は is と are のどちらになるかな？',
    ],
    miniHint: '例：「There の後ろの two cats が複数だから…」で書いてみよう',
    steps: ['真主語 two cats は複数', 'are を選ぶ'],
    finalAnswerTex: '\\text{are}',
  }),
  eng({
    id: 'sample_eng_j1_there_is_core',
    unitId: 'eng_j1_there_is',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'There is の後ろに the を置かない理由',
    badge: '中1・ステップ図解',
    problemText:
      '次のうち自然な英文はどちらですか？\n(A) There is the park near my house.　(B) There is a park near my house.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '公園は1つしかないから the park でも同じだと思った。',
    empathy: 'a と the の違い、日本語にないからすごくモヤモヤするよね！',
    gap: 'There is 〜 は **相手がまだ知らないものを新しく紹介する文** だから、特定のものを指す the ではなく **a / some など** を使うのが基本なんだ。',
    focus: [
      [
        'a は「初登場」のサイン',
        '聞き手が「どの公園か」をまだ知らない段階で、話題に持ち出す合図だよ。',
      ],
      [
        'the は「もう話題に出た」サイン',
        '特定済みなら The park is near my house. のように主語にして言うのが自然だよ。',
      ],
    ],
    analogy: [
      '物語の1行目と2行目',
      '「あるところに公園がありました（a park）→ その公園はとても広かった（the park）」と、順番にカメラを寄せるイメージだよ。',
    ],
    visual: {
      title: '初登場から特定までの流れ',
      body: '「新しく紹介する文」に合う冠詞を確認しよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'a から the へのバトンタッチ',
        steps: [
          { title: '1. 初めて出す（There is）', detail: 'a / an / some などで存在を紹介する' },
          { title: '2. 2回目以降（主語にする）', detail: 'the や it を使って詳しく説明する' },
        ],
      },
    },
    textbook: [
      'There 構文と新情報',
      'There is / are の真主語には通常、不特定の名詞（a / an / some / 数詞など）を置き、定冠詞 the や固有名詞は基本的に置かない。',
      null,
    ],
    hint: [
      '「家の近くに公園があるよ」と相手に初めて伝える場面を想像してみよう。',
      '初登場の「1つの公園」を表す冠詞を使っているのは (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「初めて話題に出すときは the ではなく…」で説明してみよう',
    steps: ['There is は新情報を紹介する構文', '不特定の a park を用いた (B) が自然'],
    finalAnswerTex: '\\text{(B)}',
  }),
  eng({
    id: 'sample_eng_j1_there_is_ta',
    unitId: 'eng_j1_there_is',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'Is there 〜? の答え方で it にしないコツ',
    badge: '中1・比較表図解',
    problemText:
      '次の対話の（　）に合う形を選びなさい。\nIs there a library near here? — Yes, ( there is / it is ).',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'a library が単数だから it で受けてしまった。',
    empathy: '単数名詞が見えると反射的に it を使いたくなる、定番のひっかけだよ！',
    gap: 'Is there 〜? は **「ある／ない（存在）」を聞く文** だから、答えもそのまま **there と be動詞** で受けるんだ。',
    focus: [
      [
        '質問の型に合わせて答える',
        'Is it 〜? なら it で、Is / Are there 〜? なら there と be動詞で返すのが原則だよ。',
      ],
      [
        'a library はまだ存在確認だけ',
        '特定の「それ」として指し示す前なので、it には置き換えないよ。',
      ],
    ],
    analogy: [
      'オウム返しのリズム',
      'Do you 〜? には I do、Can he 〜? には he can。質問の最初の2語をひっくり返すだけで答えが完成するんだ。',
    ],
    visual: {
      title: '質問の書き出しと応答の対応',
      body: '「どのペアで聞かれたか」だけ見ればミスゼロだよ。',
      diagram: {
        kind: 'compare_table',
        caption: '疑問文と短い答えの対応表',
        columns: ['質問の形', '肯定の答え'],
        rows: [
          { label: 'Is / Are there 〜?', values: ['存在の確認', 'Yes, there ＋ be動詞'] },
          { label: 'Was there 〜?', values: ['過去の存在', 'Yes, there was.'] },
          { label: 'Is it 〜?', values: ['特定の物の確認', 'Yes, it is.'] },
        ],
      },
    },
    textbook: [
      'There 構文の疑問文と応答',
      'Is / Are there 〜? の疑問文には there ＋ be動詞（肯定・否定）で応答する。代名詞 it や they では受けない。',
      null,
    ],
    hint: [
      '質問文の最初の2語が「Is it」か「Is there」かを見てみよう。',
      'その2語をひっくり返した形と一致しているのはどちらかな？',
    ],
    miniHint: '例：「Is there 〜? で聞かれたら it ではなく…」で書いてみよう',
    steps: ['Is there 〜? には there で応答する', 'there is を選ぶ'],
    finalAnswerTex: '\\text{there is}',
  }),

  // ===== 3. eng_j1_imperative_lets (中1: 命令文・Let's 〜・感嘆文) =====
  eng({
    id: 'sample_eng_j1_imperative_lets_kb',
    unitId: 'eng_j1_imperative_lets',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'be動詞の文を命令文にするときの変化',
    badge: '中1・ステップ図解',
    problemText: '次の文を「静かにしなさい。」という命令文に直しなさい。\nYou are quiet.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'Are quiet. や Quiet. にしてしまい、Be が出てこなかった。',
    empathy: '一般動詞ならそのまま先頭で済むのに、be動詞だと一瞬迷うよね！',
    gap: '命令文は **主語を取って動詞を原形にする** ルール。are / is / am の原形はすべて **Be** なんだ。',
    focus: [
      ['主語 You を消す', '命令は目の前の相手に向けて言うので、主語は書かないよ。'],
      ['are の元の姿は Be', '文頭なので大文字にして、後ろの形容詞 quiet をそのままつなぐよ。'],
    ],
    analogy: [
      '制服（are）を脱いで私服（Be）に戻る',
      'am・is・are は主語に合わせて着替えた姿。主語が消える命令文では、全員共通の元の姿 Be に戻るんだ。',
    ],
    visual: {
      title: 'be動詞の命令文を作る2ステップ',
      body: '「主語を消す → 原形 Be へ」の順でOKだよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'be動詞の命令文の作り方',
        steps: [
          { title: '1. 主語 You を消す', detail: '相手への指示なので主語を省く' },
          { title: '2. are を原形 Be に', detail: '文頭を大文字にして末尾にピリオド' },
        ],
      },
    },
    textbook: [
      'be動詞の命令文',
      'Be ＋ 形容詞・名詞 〜. の形で「〜しなさい／〜でありなさい」を表す。am / is / are はすべて原形 Be に戻す。',
      null,
    ],
    hint: [
      'まず主語 You を取って、動詞 are を「原形」にするとどの単語になるかな？',
      '文頭の文字を大文字にして、後ろに quiet を続けてみよう。',
    ],
    miniHint: '例：「are を原形に戻すと…」で説明してみよう',
    steps: ['主語 You を取る', 'are を原形 Be に変える', 'Be quiet.'],
    finalAnswerTex: '\\text{Be quiet.}',
  }),
  eng({
    id: 'sample_eng_j1_imperative_lets_core',
    unitId: 'eng_j1_imperative_lets',
    mextAspect: 'thinking',
    difficulty: 2,
    title: '感嘆文の What と How は直後を見る',
    badge: '中1・比較表図解',
    problemText: '次の（　）に What か How を入れなさい。\n(   ) a nice bag this is!',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'nice が見えたから How かなと迷ってしまった。',
    empathy: '後ろに形容詞 nice もあるから、What と How の見分けが紛らわしいよね！',
    gap: '決めるカギは **かたまりの中に「名詞」が入っているか**。a nice bag のように **a ＋ 形容詞 ＋ 名詞** なら What の担当なんだ。',
    focus: [
      [
        '名詞のかたまりは What',
        'a / an ＋ 形容詞 ＋ 名詞（または複数名詞）が続くときは What から始めるよ。',
      ],
      ['形容詞・副詞だけなら How', 'How big / How fast のように名詞を含まないときが How だよ。'],
    ],
    analogy: [
      '「何というカバン！」か「なんとすてきな！」か',
      '主役がモノ（名詞）なら「何（What）」、主役がようす（形容詞・副詞）だけなら「どれほど（How）」と日本語に直すと一発だよ。',
    ],
    visual: {
      title: '感嘆文 What / How の判定表',
      body: '文頭ではなく「強調したいかたまり」を比べよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'What と How の後ろに来る語順',
        columns: ['強調する形', '例文イメージ'],
        rows: [
          { label: 'What', values: ['(a/an)＋形容詞＋名詞', 'a cute dog / cool shoes'] },
          { label: 'How', values: ['形容詞・副詞だけ', 'tall / fast'] },
        ],
      },
    },
    textbook: [
      '感嘆文の語順',
      'What (a/an) ＋ 形容詞 ＋ 名詞 (＋ S ＋ V)! は名詞句を強調し、How ＋ 形容詞/副詞 (＋ S ＋ V)! は性質・程度を強調する。',
      null,
    ],
    hint: [
      '空欄の後ろにある「a nice bag」は、名詞 bag まで含んだかたまりかな？',
      '冠詞 a と名詞を含むかたまりを前に出す感嘆文は、どちらの疑問詞から始まるかな？',
    ],
    miniHint: '例：「a nice bag は名詞のかたまりだから…」で書いてみよう',
    steps: ['a nice bag は「a＋形容詞＋名詞」', 'What を入れる'],
    finalAnswerTex: '\\text{What}',
  }),
  eng({
    id: 'sample_eng_j1_imperative_lets_ta',
    unitId: 'eng_j1_imperative_lets',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '「〜しないようにしよう」の正しい語順',
    badge: '中1・比較表図解',
    problemText:
      "「図書館では話さないようにしよう」を表す自然な英文を選びなさい。\n(A) Let's don't talk in the library.　(B) Let's not talk in the library.",
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: "否定の命令文が Don't だから Let's don't にしてしまった。",
    empathy: "Don't talk を知っているからこそ、つい組み合わせちゃうんだよね！",
    gap: "Let's の否定は **don't を入れず、Let's のすぐ後ろに not を置く** だけなんだ。",
    focus: [
      ["Let's の後ろは not ＋ 原形", '提案を取り消すときは not を1語挟むだけでOKだよ。'],
      [
        "Don't は普通の命令文専用",
        "「走るな（禁止）」は Don't run、「走らないでおこう（提案）」は Let's not run と区別しよう。",
      ],
    ],
    analogy: [
      "Let's はすでに「提案のスイッチ」",
      "スイッチがもう入っているところに Don't の別スイッチを押すと競合しちゃう。not の札を1枚足すだけでスマートに伝わるよ。",
    ],
    visual: {
      title: '禁止と提案の否定くらべ',
      body: '「〜するな」と「〜するのはやめよう」を並べよう。',
      diagram: {
        kind: 'compare_table',
        caption: "命令文・Let's の否定形",
        columns: ['形', '意味'],
        rows: [
          { label: '普通の否定命令', values: ["Don't ＋ 原形", '〜してはいけない'] },
          { label: "Let's の否定", values: ["Let's not ＋ 原形", '〜しないでおこう'] },
        ],
      },
    },
    textbook: [
      "Let's の否定形",
      "Let's（Let us）の否定文は Let's not ＋ 動詞の原形 の語順を作る。Let's don't の形は用いない。",
      null,
    ],
    hint: [
      "Let's に don't を足した形は不自然だったことを思い出そう。",
      '「話さないでおこう」と提案する正しい並びは (A) と (B) のどちらかな？',
    ],
    miniHint: "例：「Let's の否定では don't ではなく…」で書いてみよう",
    steps: ["Let's の否定は Let's not ＋ 動詞の原形", '(B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),

  // ===== 4. eng_j1_prepositions_time_place (中1: 前置詞 in / on / at / by / for) =====
  eng({
    id: 'sample_eng_j1_prepositions_time_place_kb',
    unitId: 'eng_j1_prepositions_time_place',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '時の前置詞 at / on / in の広さイメージ',
    badge: '中1・比較表図解',
    problemText: '次の（　）に合う前置詞を選びなさい。\nThe concert starts ( in / on / at ) 7:00.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '日本語だと全部「〜に」だから、なんとなく in を入れてしまった。',
    empathy: '日本語は全部「に」で済むから、英語の3種類はややこしく感じるよね！',
    gap: '英語は時間の **「範囲の広さ」** で前置詞を分けるんだ。**狭い一点の時刻は at**、1日の枠（曜日・日付）は on、広い月・年・季節は in だよ。',
    focus: [
      [
        '点→面→箱の3段階',
        '時刻の点 → カレンダーの1日 → 長い月・年・季節の箱、と広がっていくイメージだよ。',
      ],
      [
        '場所の表現とも同じ感覚',
        '狭い地点・駅・番地は at、通りや面は on、国や都市は in でそろうよ。',
      ],
    ],
    analogy: [
      'カレンダーへのズームイン',
      '「2026年」という大きな箱（in）→「5月3日」の1マス（on）→「午前7時」の針の一点（at）と、だんだん小さくなるよ。',
    ],
    visual: {
      title: '時間の広さで前置詞を使い分け',
      body: '「点・日・広い枠」の3段階で整理しよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'at / on / in のスケール比較',
        columns: ['イメージ', '代表例'],
        rows: [
          { label: 'at', values: ['時刻の一点', '6:30 / noon / night'] },
          { label: 'on', values: ['曜日・日付', 'Friday / May 3'] },
          { label: 'in', values: ['月・年・季節', 'July / 2026 / summer'] },
        ],
      },
    },
    textbook: [
      '時を表す前置詞 at / on / in',
      '具体的な時刻の一点には at、曜日や日付などの特定の日には on、月・季節・年などの比較的長い期間には in を用いる。',
      null,
    ],
    hint: [
      '7:00 は「長い月や年」「特定の日」「時刻の一点」のうちどれに当てはまるかな？',
      'もっとも狭い一点を指す前置詞はどれか表と見比べてみよう。',
    ],
    miniHint: '例：「7:00 は時刻の一点だから…」で書いてみよう',
    steps: ['7:00 は具体的な時刻の一点', 'at を選ぶ'],
    finalAnswerTex: '\\text{at}',
  }),
  eng({
    id: 'sample_eng_j1_prepositions_time_place_core',
    unitId: 'eng_j1_prepositions_time_place',
    mextAspect: 'thinking',
    difficulty: 2,
    title: '期間（〜の間）と期限（〜までに）の使い分け',
    badge: '中1・比較表図解',
    problemText:
      '次の（　）に合う前置詞を選びなさい。\nI stayed in Osaka ( by / for / at ) three days.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'by も「〜まで」っぽくて for と迷ってしまった。',
    empathy: '数字が後ろにあると、どれも「時間」を表せそうに見えて迷うよね！',
    gap: '**「どれくらいの長さ続いたか（期間）」は for** で、**「いつまでに終えるか（期限の締め切り）」は by** なんだ。',
    focus: [
      [
        '後ろが「長さ」なら期間',
        'two hours / a week / three days のような時間幅と相性が抜群だよ。',
      ],
      [
        '後ろが「締切日」なら期限',
        'Monday / 5:00 のように「それより前に完了」を伝えるときに使うよ。',
      ],
    ],
    analogy: [
      'ストップウォッチ vs 締切スタンプ',
      '「3日間」はストップウォッチで測った長さ（for）。「金曜までに提出」はカレンダーの締切スタンプ（by）のイメージだよ。',
    ],
    visual: {
      title: 'for と by と at のちがい',
      body: '「時間の長さ・締切・一点」のどれかを判断しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '期間・期限・時点の前置詞',
        columns: ['表すこと', '代表例'],
        rows: [
          { label: 'for', values: ['期間（〜の間）', 'two hours / a week'] },
          { label: 'by', values: ['期限（〜までに）', 'noon / Friday'] },
          { label: 'at', values: ['時点（〜時に）', '6:00 / midnight'] },
        ],
      },
    },
    textbook: [
      '前置詞 for と by の用法',
      'for ＋ 期間 で「〜の間」、by ＋ 時点 で「〜までに（動作・完了の期限）」を表す。交通手段の by（by bus）とも区別する。',
      null,
    ],
    hint: [
      '空欄の後ろの three days は「締切の日」かな、それとも「滞在した長さ」かな？',
      '長さ（期間）と一緒に使う前置詞を3つの中から選んでみよう。',
    ],
    miniHint: '例：「three days は期間の長さだから…」で書いてみよう',
    steps: ['three days は期間（3日間）', 'for を選ぶ'],
    finalAnswerTex: '\\text{for}',
  }),
  eng({
    id: 'sample_eng_j1_prepositions_time_place_ta',
    unitId: 'eng_j1_prepositions_time_place',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'Saturday morning で in がNGな理由',
    badge: '中1・ステップ図解',
    problemText:
      '次の（　）に合う前置詞を選びなさい。\nWe have a soccer game ( in / on / at ) Saturday morning.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'morning が見えたから反射的に in を選んでしまった。',
    empathy: 'in the morning って何度も練習するから、つい反応しちゃうよね！',
    gap: 'ただの午前なら in the morning だけど、**特定の曜日や日付が付いて「1日の中の枠」になった瞬間、ルールは曜日・日付の on が優先** されるんだ。',
    focus: [
      [
        '「特定の1日」が先頭にあるか確認',
        '曜日や日付（July 4 など）がくっつくと、ただの朝よりずっと具体的になるよ。',
      ],
      [
        'this / next / last があれば不要',
        'this morning や next Saturday の前には前置詞を置かないのも大切なルールだよ。',
      ],
    ],
    analogy: [
      '「朝」と「土曜の朝」は別物',
      '「いつでもいい朝（in the morning）」と、カレンダーの1マスに赤丸を付けた「土曜の朝（on Saturday morning）」では具体度がちがうんだ。',
    ],
    visual: {
      title: 'morning の前の前置詞判定',
      body: '「曜日・日付が付くかどうか」で切り替えよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'morning / afternoon / evening の判定手順',
        steps: [
          { title: '1. 曜日・日付があるか', detail: 'Sunday / May 5 などが付くか確認' },
          { title: '2. なければ in', detail: 'ふつうの朝なら in the morning' },
          { title: '3. あれば日のルール優先', detail: '特定の1日の一部なので on を使う' },
        ],
      },
    },
    textbook: [
      '特定の日の午前・午後・夜',
      'morning / afternoon / evening 単独なら in the を伴うが、曜日・日付で特定される場合（例：on Friday afternoon）は前置詞 on を用いる。',
      null,
    ],
    hint: [
      '後ろの語句はただの「morning」かな、それとも曜日が付いた特定の朝かな？',
      '特定の曜日が前に付くときは「日」と「朝」のどちらのルールが優先されるかな？',
    ],
    miniHint: '例：「Saturday が付いて特定の日になるから…」で書いてみよう',
    steps: ['Saturday で特定された日の朝を表す', '日付・曜日のルールが優先され on'],
    finalAnswerTex: '\\text{on}',
  }),

  // ===== 5. eng_j1_past_progressive (中1: 過去進行形 was / were + ing) =====
  eng({
    id: 'sample_eng_j1_past_progressive_kb',
    unitId: 'eng_j1_past_progressive',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '過去進行形は「was / were ＋ 〜ing」',
    badge: '中1・ステップ図解',
    problemText:
      '次の（　）に合う語を選びなさい。\nThey ( was / were ) studying math at eight last night.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '過去だから was にしてしまい、主語の数を確かめ忘れた。',
    empathy: 'at eight last night の「過去」に気を取られて、主語を見落としやすいよね！',
    gap: '過去進行形は **「主語に合う過去の be動詞（was / were）＋ 動詞の ing 形」** のセットで作るんだ。',
    focus: [
      [
        '主語が単数か複数かを確認',
        'I / he / she / 単数名詞なら was、you / we / they / 複数名詞なら were だよ。',
      ],
      [
        'at eight last night は過去の一点',
        '「昨日の8時ちょうどにしていたところ」という背景を過去進行形で表すよ。',
      ],
    ],
    analogy: [
      '昨日の8時に撮った動画の一コマ',
      '過去形が「昨日の出来事のメモ」なら、過去進行形は「その瞬間にカメラで再生中だった映像」だよ。',
    ],
    visual: {
      title: '過去進行形を作る2ステップ',
      body: '「主語をチェック → 過去の be動詞を確認」するだけでOKだよ。',
      diagram: {
        kind: 'step_flow',
        caption: '過去進行形の組み立て',
        steps: [
          { title: '1. 主語の数を見る', detail: 'They は複数（2人以上）の主語' },
          { title: '2. 過去の be動詞＋ing', detail: '単数は was、複数は were を合わせる' },
        ],
      },
    },
    textbook: [
      '過去進行形の基本形',
      '主語 ＋ was / were ＋ 動詞の ing 形で、過去のある時点で進行中だった動作を表す。you および複数の主語には were を用いる。',
      null,
    ],
    hint: [
      '主語 They は1人かな、それとも複数（彼ら）かな？',
      '複数の主語に対応する過去の be動詞は was と were のどちらかな？',
    ],
    miniHint: '例：「主語 They は複数だから過去の be動詞は…」で書いてみよう',
    steps: ['They は複数の主語', '過去の be動詞 were を選ぶ'],
    finalAnswerTex: '\\text{were}',
  }),
  eng({
    id: 'sample_eng_j1_past_progressive_core',
    unitId: 'eng_j1_past_progressive',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'when の文で過去形と過去進行形を分ける',
    badge: '中1・年表図解',
    problemText:
      '次の（　）に合う形を選びなさい。\nI was reading a book when Ken ( called / was calling ) me.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '前半が進行形だから後半も同じ形にしてしまった。',
    empathy: '1つの文の中で時制が混ざると「どっちかにそろえなきゃ」って思うよね！',
    gap: '**「背景でずっと続いていた動作」は過去進行形**、そこに **「ポンッと起きた出来事（割り込み）」はふつうの過去形** で表すんだ。',
    focus: [
      ['続いている線＝進行形', '「本を読んでいたところ」はしばらく幅のある動作だよ。'],
      [
        '一瞬で起きた点＝過去形',
        '「ケンが電話をかけてきた」は読書の途中に割り込んだ一瞬の出来事だよ。',
      ],
    ],
    analogy: [
      '長いリボンの上にピンを1本刺す',
      '本を読んでいたのが長いリボン（進行形）、電話が鳴ったのがそこに刺さるピン（過去形）。組み合わせると場面が映画みたいに見えるよ。',
    ],
    visual: {
      title: '背景の動作と割り込みの出来事',
      body: '「ずっと続いていた方」と「途中で起きた方」を整理しよう。',
      diagram: {
        kind: 'timeline',
        caption: '背景の動作に出来事が割り込むイメージ',
        events: [
          {
            marker: '前〜後',
            title: 'ずっと続いている動作',
            detail: '幅のある背景＝過去進行形（was cooking 等）',
          },
          {
            marker: '途中で一瞬',
            title: '突然の出来事',
            detail: '割り込んだ点＝過去形（came home 等）',
          },
        ],
      },
    },
    textbook: [
      'when 節と過去進行形',
      '過去進行形の文に when 節を組み合わせる場合、進行していた長い動作を過去進行形、その最中に起こった出来事を過去形で表すことが多い。',
      null,
    ],
    hint: [
      '「本を読んでいた」のと「ケンが電話をしてきた」のでは、どちらが一瞬の出来事かな？',
      '途中で割り込んだ一瞬の出来事は、進行形とふつうの過去形のどちらで表すかな？',
    ],
    miniHint: '例：「電話をかけてきたのは途中に起きた出来事だから…」で書いてみよう',
    steps: ['背景で続いていたのが was reading', '途中で起きた出来事は過去形 called'],
    finalAnswerTex: '\\text{called}',
  }),
  eng({
    id: 'sample_eng_j1_past_progressive_ta',
    unitId: 'eng_j1_past_progressive',
    mextAspect: 'thinking',
    difficulty: 3,
    title: "過去進行形の否定に didn't を混ぜない",
    badge: '中1・比較表図解',
    problemText: "次の誤った英文を正しく直しなさい。\nHe didn't watching TV at eight last night.",
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: "過去の否定文だから反射的に didn't を入れてしまった。",
    empathy: "過去の否定文＝didn't って体が覚えていると、ついやっちゃうよね！",
    gap: "過去進行形には **もともと be動詞（was / were）が主役で入っている** から、否定文では **didn't ではなく wasn't / weren't** にするんだ。",
    focus: [
      [
        'watching があれば be動詞が必要',
        "動詞の ing 形だけを didn't の後ろに置くことはできないよ。",
      ],
      [
        '主語 He に合う過去形を確認',
        'He は単数なので、過去形の be動詞の否定形へ置き換えてみよう。',
      ],
    ],
    analogy: [
      'be動詞の車は自力でブレーキをかけられる',
      "過去形の一般動詞はブレーキ役 didn't を呼ぶけれど、be動詞は自分で not を付けて止まれるんだ。",
    ],
    visual: {
      title: '普通の過去形 vs 過去進行形の否定',
      body: '「動詞の形」を見れば使う否定の形が一目でわかるよ。',
      diagram: {
        kind: 'compare_table',
        caption: '過去の否定文の作り方比較',
        columns: ['否定の形', '後ろの動詞'],
        rows: [
          { label: 'ふつうの過去形', values: ["didn't", '動詞の原形（study）'] },
          { label: '過去進行形', values: ["wasn't / weren't", '動詞の ing 形（studying）'] },
        ],
      },
    },
    textbook: [
      '過去進行形の否定文',
      "主語 ＋ was / were ＋ not ＋ 動詞の ing 形で表す（短縮形 wasn't / weren't）。助動詞 did / didn't は用いない。",
      null,
    ],
    hint: [
      '後ろが原形 watch ではなく watching になっていることに注目しよう。',
      '主語 He と一緒に使う過去進行形の否定形に書き換えるとどうなるかな？',
    ],
    miniHint: "例：「進行形には be動詞を使うので didn't ではなく…」で書いてみよう",
    steps: [
      "He は単数なので didn't を wasn't に直す",
      "He wasn't watching TV at eight last night.",
    ],
    finalAnswerTex: "\\text{He wasn't watching TV at eight last night.}",
  }),

  // ===== 6. eng_j2_svoo_give (中2: 第4文型 give / show / tell + 人 + モノ) =====
  eng({
    id: 'sample_eng_j2_svoo_give_kb',
    unitId: 'eng_j2_svoo_give',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '第4文型は「動詞 ＋ 人 ＋ モノ」の順',
    badge: '中2・ステップ図解',
    problemText:
      '次の語句を正しく並べ替えて英文を完成させなさい。\nMy father ( a bike / me / gave ).',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「自転車を私に」の日本語の語順で gave a bike me と並べてしまった。',
    empathy: '日本語だと「モノ → 人」でも通じるから、英語の語順は迷いやすいよね！',
    gap: '第4文型（SVOO）で前置詞を使わずに並べるときは、必ず **「動詞 ＋ 人 ＋ モノ」** の順にするルールなんだ。',
    focus: [
      [
        '先に「受け取る人」を置く',
        'give / show / tell のすぐ後ろに「誰に（me / him / Ken）」を置くよ。',
      ],
      [
        'その次に「渡すモノ」を置く',
        'モノを先に置きたいときは、to や for を補って別の型（SVO）にする必要があるよ。',
      ],
    ],
    analogy: [
      '宅配便は「宛先 → 中身」の順で読む',
      '先に「誰あてか（人）」を言っておくと、聞く人が「あ、その人に渡す話なんだな」と頭の中で受け取りやすくなるよ。',
    ],
    visual: {
      title: '第4文型を並べる3ステップ',
      body: '前置詞がないときは「動詞 → 人 → モノ」だよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'SVOO の語順チェック',
        steps: [
          { title: '1. 動詞を置く', detail: 'sent（送った）を主語の後ろへ' },
          { title: '2. 人（相手）を置く', detail: '受け取る相手（him）を先に置く' },
          { title: '3. モノを置く', detail: '渡す中身（a letter）を続ける' },
        ],
      },
    },
    textbook: [
      '第4文型（SVOO）の基本語順',
      '主語 ＋ 動詞 ＋ 間接目的語（人）＋ 直接目的語（モノ）の順で「人にモノを〜する」を表す。give / show / tell / buy などが代表的。',
      null,
    ],
    hint: [
      'かっこ内に to や for の前置詞がないことをまず確かめよう。',
      '前置詞がないとき、gave の直後に先に置くのは「me（人）」と「a bike（モノ）」のどちらかな？',
    ],
    miniHint: '例：「前置詞がないときは動詞の後ろに人とモノを…」で書いてみよう',
    steps: ['動詞 gave を最初に置く', '人（me）→ モノ（a bike）の順に並べる', 'gave me a bike'],
    finalAnswerTex: '\\text{gave me a bike}',
  }),
  eng({
    id: 'sample_eng_j2_svoo_give_core',
    unitId: 'eng_j2_svoo_give',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'モノ→人の書き換えで to と for を分ける',
    badge: '中2・比較表図解',
    problemText: '次の（　）に to か for を入れなさい。\nShe showed the picture (   ) Ken.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「〜のために」か「〜に」か、感覚で何となく選んでいた。',
    empathy: 'to と for はどっちも「〜に」と訳せちゃうから、暗記だけだと抜けるよね！',
    gap: '**相手に届ける・伝える動詞（give / show / tell / send）は to**、**相手がいなくても先に準備できる動詞（buy / make / cook）は for** なんだ。',
    focus: [
      [
        'show は相手が目の前に必要',
        '「見せる」「渡す」「伝える」は矢印が相手に直接届く動作だから to と相性がいいよ。',
      ],
      [
        'buy / make は1人でもできる',
        '「買う」「作る」はまず1人でも完了でき、「相手のために」を付け足す感覚だから for だよ。',
      ],
    ],
    analogy: [
      'キャッチボール（to）と差し入れ作り（for）',
      '相手にボールを投げ渡す・画面を見せるのは一直線の to。キッチンでケーキを作ってあげるのは「誰かのために」の for だよ。',
    ],
    visual: {
      title: '動詞で決まる to と for の見分け',
      body: '「相手がいないとその動作ができるか？」でテストしよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'SVOO 書き換えの to と for',
        columns: ['イメージ', '代表動詞'],
        rows: [
          {
            label: 'to グループ',
            values: ['相手に届く・伝える動詞', 'give / send / tell / teach'],
          },
          { label: 'for グループ', values: ['1人でも先に準備できる', 'buy / make / cook / get'] },
        ],
      },
    },
    textbook: [
      '第4文型から第3文型への書き換え',
      'S ＋ V ＋ 人 ＋ モノ は S ＋ V ＋ モノ ＋ to/for ＋ 人 に言い換えられる。give / show / tell 等は to、buy / make / cook 等は for を用いる。',
      null,
    ],
    hint: [
      '動詞 showed（見せた）は「1人でも完結できる準備の動作」かな、それとも「相手に届ける動作」かな？',
      '届けるグループに組み合わせる前置詞を1語入れてみよう。',
    ],
    miniHint: '例：「show は相手に直接届ける動詞だから…」で書いてみよう',
    steps: ['show は相手に直接届ける動詞', '前置詞 to を選ぶ'],
    finalAnswerTex: '\\text{to}',
  }),
  eng({
    id: 'sample_eng_j2_svoo_give_ta',
    unitId: 'eng_j2_svoo_give',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '代名詞 it / them は「人→モノ」にできない',
    badge: '中2・ステップ図解',
    problemText:
      '次のうち自然な英文はどちらですか？\n(A) Please show me it.　(B) Please show it to me.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「動詞＋人＋モノ」に忠実すぎて show me it にした。',
    empathy: 'せっかく SVOO の語順を覚えたのに、例外っぽくてびっくりするよね！',
    gap: '英語は **軽くて短い代名詞（it / them）を動詞のすぐ後ろに置きたい** 性質があるんだ。だから **モノが it / them のときは、to / for を使って後ろへ回す** よ。',
    focus: [
      [
        '文の最後には大事な新情報を置く',
        'it や them は「もう分かっているモノ」なので、いちばん目立つ文末には置きたくないんだ。',
      ],
      [
        'to me / for me を文末に回す',
        'give it to her、buy it for him の形をそのまま口で覚えると迷わないよ。',
      ],
    ],
    analogy: [
      '「それ」は軽く前に置いて、宛先を最後へ',
      'もう話題に出ている「それ（it）」はさっと先に片づけて、「私に見せて」の「私に」で文を締めくくるリズムだよ。',
    ],
    visual: {
      title: 'モノが it / them のときの語順変換',
      body: '「代名詞かどうか」を一瞬でチェックしよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'it / them が目的語のときのルール',
        steps: [
          { title: '1. モノが it / them か確認', detail: 'a book でなく代名詞のときは要注意' },
          { title: '2. 動詞の直後に移動', detail: 'send it / buy them の形を先に作る' },
          { title: '3. to / for ＋ 人 を最後に', detail: '前置詞を補って文を整える' },
        ],
      },
    },
    textbook: [
      '第4文型と代名詞の語順制約',
      '直接目的語（モノ）が it や them などの人称代名詞である場合、SVOO ではなく「動詞 ＋ it/them ＋ to/for ＋ 人」の語順を用いる。',
      null,
    ],
    hint: [
      'この文の「モノ」は具体的な名詞ではなく、短い代名詞 it だね。',
      'it を動詞の直後に置いて、前置詞で人をつないでいるのは (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「モノが it のときは動詞のすぐ後ろに置いて…」で書いてみよう',
    steps: ['直接目的語が代名詞 it', '動詞＋it＋to＋人の (B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),

  // ===== 7. eng_j2_svoc_call (中2: 第5文型 call / make / name + O + C) =====
  eng({
    id: 'sample_eng_j2_svoc_call_kb',
    unitId: 'eng_j2_svoc_call',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '第5文型 call は「対象 → 名前」の語順',
    badge: '中2・ステップ図解',
    problemText: '次の語句を正しく並べ替えて英文を完成させなさい。\nWe call ( Ken / this dog ).',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「ケンとこの犬を呼ぶ」と考えず、語順が逆になった。',
    empathy: 'どちらも名詞だから、どっちを先に置くか最初は迷うよね！',
    gap: 'call ＋ O ＋ C は **「O（対象）を C（名前・呼び方）と呼ぶ」** の語順で、**O ＝ C** の関係になるんだ。',
    focus: [
      ['先に「呼ばれている元の対象」', '指をさしている目の前の相手（O）を動詞のすぐ後ろに置くよ。'],
      ['後ろに「付けた呼び名」', '名札に書くラベル（C）をその直後に並べるよ。'],
    ],
    analogy: [
      '商品にラベルシールを貼る順番',
      'まずテーブルに商品（O）を置いて、その上にラベル（C）を貼る。だから「モノ → 呼び名」の順番になるよ。',
    ],
    visual: {
      title: 'call の文を並べる2ステップ',
      body: '「指差す相手 → 名札の文字」の順に並べよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'call ＋ O ＋ C の作り方',
        steps: [
          { title: '1. 先に O（対象）', detail: '「何を？」にあたる this bird を置く' },
          { title: '2. 次に C（呼び名）', detail: '名札の内容（Piko）を後ろに置く' },
        ],
      },
    },
    textbook: [
      '第5文型（SVOC）の基本語順',
      'call / name ＋ O ＋ C で「O を C と呼ぶ／名づける」を表す。目的語 O と補語 C の間に O ＝ C の意味関係が成り立つ。',
      null,
    ],
    hint: [
      'We call の意味は「私たちは〜を…と呼ぶ」だよ。',
      '「呼ばれている対象」と「付けた名前」の順番にするとどう並ぶかな？',
    ],
    miniHint: '例：「先に対象を置いて後ろに呼び名だから…」で書いてみよう',
    steps: ['対象 this dog（O）を先に置く', '呼び名 Ken（C）を後ろに置く', 'this dog Ken'],
    finalAnswerTex: '\\text{this dog Ken}',
  }),
  eng({
    id: 'sample_eng_j2_svoc_call_core',
    unitId: 'eng_j2_svoc_call',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'SVOO と SVOC は「イコール関係」で見抜く',
    badge: '中2・比較表図解',
    problemText:
      '次の英文の文型と意味として正しいものはどちらですか？\nThe news made her happy.\n(A) SVOO（彼女に幸せをあげた）　(B) SVOC（彼女を幸せな状態にした）',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '後ろに2つ並んでいるから全部「人＋モノ」だと思ってしまった。',
    empathy: '動詞の後ろが2語並ぶところは SVOO と SVOC がそっくりに見えるよね！',
    gap: '見分け方は超シンプル。**後ろの2語の間に「is / ＝」を入れて意味が通るなら SVOC**、**「≠」なら SVOO** なんだ。',
    focus: [
      [
        '＝ を入れてテストする',
        '「She is happy.（彼女は幸せ）」が自然に通れば、状態を表す SVOC だよ。',
      ],
      [
        '名詞2つのときもテストできる',
        'She made me a cake.（私 ≠ ケーキ → SVOO）と She made him captain.（彼 ＝ キャプテン → SVOC）で判定！',
      ],
    ],
    analogy: [
      '「あげる」か「変身させる」か',
      '誰かに別々のモノを手渡すのが SVOO。相手の状態やラベルをイコールで変えるのが SVOC だよ。',
    ],
    visual: {
      title: '「＝」で判定する SVOO と SVOC',
      body: '後ろの2つの言葉の間に「is」を挟んで読んでみよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'SVOO と SVOC の見分けテスト',
        columns: ['間の関係', '代表例'],
        rows: [
          { label: 'SVOO', values: ['O1 ≠ O2（手渡し）', 'made me a cake（私≠ケーキ）'] },
          {
            label: 'SVOC',
            values: ['O ＝ C（状態・呼称）', 'made him proud（彼＝誇らしい気持ち）'],
          },
        ],
      },
    },
    textbook: [
      'SVOO と SVOC の識別',
      '動詞の後に2要素が並ぶとき、要素間に「O ＝ C（主語・述語）」の関係が成立すれば第5文型（SVOC）、成立しなければ第4文型（SVOO）である。',
      null,
    ],
    hint: [
      'her と happy の間に be動詞を入れて「She is happy.」と読むと自然かな？',
      '「彼女＝幸せ」が成り立つ文型と意味は (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「her と happy にイコールが成り立つから…」で書いてみよう',
    steps: ['She is happy. が成り立つ', '状態変化の SVOC を表す (B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),
  eng({
    id: 'sample_eng_j2_svoc_call_ta',
    unitId: 'eng_j2_svoc_call',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'make me 〜 に副詞 happily を置かない理由',
    badge: '中2・比較表図解',
    problemText: '次の（　）に合う語を選びなさい。\nThis song makes me ( happy / happily ).',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「幸せに」と日本語の「に」につられて happily を選んでしまった。',
    empathy: '日本語が「幸せ“に”する」だから、副詞 happily がぴったりに見えるよね！',
    gap: 'C（補語）の位置は **O（me）が「どんな状態か（＝）」を表す席** なので、名詞を説明する **形容詞** しか座れないんだ。',
    focus: [
      [
        '副詞は動作を説明する言葉',
        '「幸せそうに歌う（sing happily）」のように一般動詞にくっつくのが副詞だよ。',
      ],
      [
        'be動詞の後ろと同じ形にする',
        'I am happy. は言えても I am happily. は言えないよね。SVOC の C も同じルールだよ！',
      ],
    ],
    analogy: [
      'I am の後ろに置ける言葉だけ合格',
      '「私は〜な状態だ」とテストして自然な単語だけ、make me の後ろに入れる資格があるんだ。',
    ],
    visual: {
      title: '形容詞と副詞の座れる席',
      body: '「名詞・人の状態」か「動作のようす」かを比べよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'make O C の補語と副詞のちがい',
        columns: ['説明する相手', '代表例'],
        rows: [
          { label: '形容詞', values: ['人・モノの状態（＝）', 'keep the room warm'] },
          { label: '副詞（-ly）', values: ['動詞の動作のしかた', 'smile warmly'] },
        ],
      },
    },
    textbook: [
      '第5文型 make / keep の補語',
      'make / keep ＋ O ＋ C の補語 C には形容詞（または名詞）を用いる。副詞は補語になれないため happily のような形は不可。',
      null,
    ],
    hint: [
      '空欄は「動作のようす」かな、それとも「me（私）の状態」を表す席かな？',
      '「I am (   ).」の空欄にそのまま入れて自然な単語を選んでみよう。',
    ],
    miniHint: '例：「I am の後ろと同じ形容詞が必要だから…」で書いてみよう',
    steps: ['補語 C は me の状態を表すため形容詞が必要', 'happy を選ぶ'],
    finalAnswerTex: '\\text{happy}',
  }),

  // ===== 8. eng_j2_look_like (中2: look / sound / become + 形容詞) =====
  eng({
    id: 'sample_eng_j2_look_like_kb',
    unitId: 'eng_j2_look_like',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'sound / look / become の後ろは形容詞',
    badge: '中2・ステップ図解',
    problemText: '次の（　）に合う語を選びなさい。\nThat idea sounds ( great / greatly ).',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'sounds が一般動詞だから副詞の greatly を選んでしまった。',
    empathy: '「動詞を修飾するから副詞」って習ったばかりだと、つい -ly を付けちゃうよね！',
    gap: 'look / sound / become は **「＝（である）」の仲間（連結動詞）** だから、後ろには **主語の状態を表す形容詞** を置くんだ。',
    focus: [
      [
        'be動詞に置き換えてテスト',
        'That idea is (   ). の空欄に入れられる形なら、sound の後ろにもそのまま置けるよ。',
      ],
      [
        'look / feel / become も同じ仲間',
        '「〜に見える／聞こえる／感じる／なる」はすべて主語を説明する連結動詞だよ。',
      ],
    ],
    analogy: [
      'be動詞（＝）の着せ替えバージョン',
      'ただの「です（is）」のかわりに、「聞こえる（sounds）」「見える（looks）」とカメラのフィルターを付けたのがこの動詞たちだよ。',
    ],
    visual: {
      title: 'sound / look の後ろを決める2ステップ',
      body: '「is に変えて読む」だけで形容詞かどうか即判定できるよ。',
      diagram: {
        kind: 'step_flow',
        caption: '連結動詞の後ろの形チェック',
        steps: [
          { title: '1. be動詞に置き換える', detail: 'That idea is 〜 と頭の中で試す' },
          { title: '2. 形容詞をセット', detail: '主語と ＝ になる形（-ly なし）を置く' },
        ],
      },
    },
    textbook: [
      'SVC を作る連結動詞',
      'look / sound / taste / smell / feel / become などは補語として形容詞をとり、「（主語は）〜に見える／聞こえる／なる」を表す。',
      null,
    ],
    hint: [
      'sounds を is に変えて「That idea is (   ).」と読んでみよう。',
      '主語の状態を表すのに自然な形容詞は great と greatly のどちらかな？',
    ],
    miniHint: '例：「sounds は be動詞と同じで後ろに形容詞を…」で書いてみよう',
    steps: ['sound は主語＝補語を結ぶ連結動詞', '形容詞 great を選ぶ'],
    finalAnswerTex: '\\text{great}',
  }),
  eng({
    id: 'sample_eng_j2_look_like_core',
    unitId: 'eng_j2_look_like',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'look だけか look like かは「後ろの品詞」',
    badge: '中2・比較表図解',
    problemText: '次の（　）に like か ×（不要）を入れなさい。\nShe looks (   ) a doctor.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「〜に見える」なら全部 look だけで済むと思った。',
    empathy: '日本語はどちらも「〜に見える」と同じ訳になるから迷うよね！',
    gap: '後ろが **形容詞だけなら look**、**名詞（a doctor など）が続くなら look like** と前置詞 like が必要なんだ。',
    focus: [
      [
        'like は「〜のような」の前置詞',
        '名詞とつなぐ橋の役目なので、a / the / 所有格 ＋ 名詞 の前に置くよ。',
      ],
      [
        '名詞がない形容詞なら橋は不要',
        'happy / tired / young のように名詞ではない語には like を入れないよ。',
      ],
    ],
    analogy: [
      '名詞をつなぐジョイントパーツ',
      '「医者（名詞）」をくっつけるときだけ、あいだに like という接続コネクタを1つ挟むイメージだよ。',
    ],
    visual: {
      title: 'look と look like の使い分け',
      body: '空欄のすぐ後ろが「形容詞」か「名詞」かを見よう。',
      diagram: {
        kind: 'compare_table',
        caption: '後ろの品詞で決まる like の有無',
        columns: ['後ろの品詞', '代表例'],
        rows: [
          { label: 'look（なし）', values: ['形容詞', 'happy / young / tired'] },
          { label: 'look like', values: ['名詞（句）', 'a teacher / my sister'] },
        ],
      },
    },
    textbook: [
      'look ＋ 形容詞 と look like ＋ 名詞',
      '「〜に見える」を表す際、直後に形容詞を置く場合は look、名詞（句）を置く場合は前置詞 like を伴って look like を用いる。sound なども同様。',
      null,
    ],
    hint: [
      '空欄のすぐ後ろにある「a doctor」は形容詞かな、それとも名詞のかたまりかな？',
      '名詞とつなぐときに必要な1語を入れるか、何も入れないか判断してみよう。',
    ],
    miniHint: '例：「a doctor は名詞のかたまりだから…」で書いてみよう',
    steps: ['a doctor は名詞句', 'look の後ろに前置詞 like が必要'],
    finalAnswerTex: '\\text{like}',
  }),
  eng({
    id: 'sample_eng_j2_look_like_ta',
    unitId: 'eng_j2_look_like',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '形容詞 heavy の前に like を入れない',
    badge: '中2・比較表図解',
    problemText: '次の（　）に like が入るか 不要 かを答えなさい。\nYour bag looks (   ) heavy.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「重そうに見える」を「重いみたいに見える」と考えて like を入れてしまった。',
    empathy: '日本語だと「〜みたい」が入るから、つい like を足したくなるよね！',
    gap: '英語の like（〜のような）は **前置詞だから後ろに「名詞」しか置けない**。**形容詞だけの直前には置けない** んだ。',
    focus: [
      [
        'heavy は状態を表す形容詞',
        'a / an や名詞本体が付いていないので、look の直後にそのまま置けるよ。',
      ],
      [
        '名詞が付いたら一気に変わる',
        'もし a heavy bag（重いカバン）という名詞句に変わるなら、今度は前置詞が必要になるよ。',
      ],
    ],
    analogy: [
      '名詞専用のコンセント',
      '前置詞 like は名詞プラグ専用。形容詞という別の形のプラグは直接 look に差し込むのが本来のつなぎ方だよ。',
    ],
    visual: {
      title: '同じ「重い」でも名詞の有無で変化',
      body: '「名詞があるかどうか」だけ落ち着いて確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '形容詞単独 vs 名詞句の違い',
        columns: ['後ろの形', '正しいつながり'],
        rows: [
          { label: '形容詞だけ', values: ['heavy / warm', 'looks そのまま'] },
          { label: '名詞のかたまり', values: ['a heavy box', 'looks like ＋ 名詞'] },
        ],
      },
    },
    textbook: [
      '前置詞 like の制限',
      '前置詞 like は目的語に名詞（句）・代名詞・動名詞を取るため、形容詞単独の直前には置かない。',
      null,
    ],
    hint: [
      '空欄の後ろは「heavy」の1語だけ。a や名詞本体はあるかな？',
      '形容詞の直前に前置詞の like を置けるかどうか確かめてみよう。',
    ],
    miniHint: '例：「heavy は形容詞だけで名詞がないから…」で書いてみよう',
    steps: ['heavy は形容詞（名詞句ではない）', '前置詞 like は入れない（不要）'],
    finalAnswerTex: '\\text{不要}',
  }),

  // ===== 9. eng_j2_comparative_patterns (中2: 比較の応用) =====
  eng({
    id: 'sample_eng_j2_comparative_patterns_kb',
    unitId: 'eng_j2_comparative_patterns',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '2つを比べる Which is 〜? は比較級',
    badge: '中2・ステップ図解',
    problemText: '次の（　）に合う形を選びなさい。\nWhich is ( bigger / biggest ), Osaka or Kyoto?',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「いちばん大きいのはどっち？」と訳して最上級を選んでしまった。',
    empathy: '日本語だと2つでも「どっちが“いちばん”？」って聞きたくなるから引っかかるよね！',
    gap: '英語では **比べる相手が2つのときは必ず比較級（-er / more）** を使うんだ。最上級（-est / most）は **3つ以上** からだよ。',
    focus: [
      [
        'or で並ぶ個数を数える',
        'Osaka or Kyoto なら2つだけ。だから「より大きい方」の比較級になるよ。',
      ],
      [
        'the が付いていないのもヒント',
        '最上級の形容詞には基本的に the がセットになることが多いよ。',
      ],
    ],
    analogy: [
      '2人の勝負に「優勝メダル」はない感覚',
      'A と B のタイマン勝負は「より大きい（-er）」。3人以上集まった大会ではじめて「最大（the -est）」が決まるんだ。',
    ],
    visual: {
      title: '比較級か最上級かを見抜く2ステップ',
      body: '「何個くらべているか」を指で数えよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'Which is 〜? の形判定',
        steps: [
          { title: '1. 選択肢を数える', detail: 'A or B の2つか、3つ以上か確認' },
          { title: '2. 2つなら比較級', detail: '3つ以上のときだけ the＋最上級' },
        ],
      },
    },
    textbook: [
      'Which を使った2者比較',
      '2つの対象を比べる選択疑問文では Which is ＋ 比較級, A or B? の形を用いる。最上級は3つ以上の対象を比べる場合に用いる。',
      null,
    ],
    hint: [
      'Osaka or Kyoto は全部でいくつの都市を比べているかな？',
      '2つの対象を比べるときに使うのは比較級と最上級のどちらかな？',
    ],
    miniHint: '例：「2つの都市を比べているから最上級ではなく…」で書いてみよう',
    steps: ['比べる対象は Osaka と Kyoto の2つ', '比較級 bigger を選ぶ'],
    finalAnswerTex: '\\text{bigger}',
  }),
  eng({
    id: 'sample_eng_j2_comparative_patterns_core',
    unitId: 'eng_j2_comparative_patterns',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'one of the 最上級＋「複数名詞」の理由',
    badge: '中2・ステップ図解',
    problemText:
      '次の（　）に合う形を選びなさい。\nThis is one of the ( tallest building / tallest buildings ) in the city.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '先頭が one（1つ）だから名詞も単数にしてしまった。',
    empathy: 'one が目に入ると、つい単数にしたくなっちゃう気持ちすごくわかるよ！',
    gap: 'この表現は **「もっとも高い建物“たち”の中の1つ」** という意味。**いくつかあるグループ（複数名詞）から1つ選ぶ** から、名詞は必ず **複数形** にするんだ（多くの場合は -s）。',
    focus: [
      ['of the 後ろは「母集団」', '1つしかないものの中からは「そのうちの1つ」とは言えないよね。'],
      [
        'tallest は1語、名詞にだけ s',
        '最上級の形容詞には s は付かず、後ろの数えられる名詞を複数形にするよ。',
      ],
    ],
    analogy: [
      '「トップ5の中の1つ」は5個あるから言える',
      '「いちばん背の高い選手たちのうちの1人」と、まず候補グループを複数並べて、そこから1つを指差すイメージだよ。',
    ],
    visual: {
      title: 'one of the ＋ 最上級 ＋ 複数名詞',
      body: '「グループ全体 → その中の1つ」の構造を確認しよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'パーツごとの役割分解',
        steps: [
          { title: '1. one of 〜', detail: '「〜の中からの1つ」を意味する' },
          { title: '2. the ＋ 最上級', detail: '「もっとも〜な」で候補をしぼる' },
          { title: '3. 複数名詞（必須）', detail: '候補は複数あるため複数形（多くは -s）' },
        ],
      },
    },
    textbook: [
      'one of the ＋ 最上級 ＋ 複数名詞',
      '「もっとも〜なものの1つ」を表す重要表現。of の後ろの集合は複数の対象を指すため、名詞は必ず複数形にする。',
      null,
    ],
    hint: [
      '「もっとも高い建物たちのうちの1つ」と日本語に分解して考えてみよう。',
      '候補グループを表す building は単数と複数のどちらにすれば自然かな？',
    ],
    miniHint: '例：「複数の候補のうちの1つを表すから名詞は…」で書いてみよう',
    steps: ['of の後ろは複数ある候補の集合', '複数形を含む tallest buildings を選ぶ'],
    finalAnswerTex: '\\text{tallest buildings}',
  }),
  eng({
    id: 'sample_eng_j2_comparative_patterns_ta',
    unitId: 'eng_j2_comparative_patterns',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'best が混ざった比較の誤文を見抜く',
    badge: '中2・比較表図解',
    problemText:
      '次の誤った英文を正しく直しなさい。\nWhich subject do you like best, math or English?',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'like best という熟語に慣れていて間違いに気づけなかった。',
    empathy: '「何がいちばん好き？」の like best をよく使うから、見落としやすいひっかけだよ！',
    gap: '後ろが **math or English の2教科だけ** なので、**like best（最上級）ではなく like better（比較級）** に直す必要があるんだ。',
    focus: [
      ['well → better → best の変化', '「好き（like well）」の比較級と最上級は不規則に変わるよ。'],
      [
        '文末の or を見落とさない',
        '問題文の後ろまで読んで「2つか3つ以上か」を確認するクセを付けよう。',
      ],
    ],
    analogy: [
      'テストで最後まで読むチェック習慣',
      '前半の like 〜 だけ見てOKにせず、文末の「math or English（2個）」を赤丸で囲めば一瞬で違和感に気づけるよ。',
    ],
    visual: {
      title: 'like well の比較級・最上級',
      body: '「2つ」か「3つ以上」かで語尾を切り替えよう。',
      diagram: {
        kind: 'compare_table',
        caption: '教科・好きなものの比較表現',
        columns: ['使う語', '文末の例'],
        rows: [
          { label: '2つを比較', values: ['like better', 'math or English'] },
          { label: '3つ以上を比較', values: ['like best', 'of all / in Japan'] },
        ],
      },
    },
    textbook: [
      '副詞 well の比較級・最上級',
      'like A better than B（Aの方が好き）、Which 〜 do you like better, A or B?（2者比較）では比較級 better を用い、3者以上で best を用いる。',
      null,
    ],
    hint: [
      '文の最後にある教科が全部でいくつあるか数えてみよう。',
      '2つだけの比較に合わない最上級の1語を、比較級に書き換えてみよう。',
    ],
    miniHint: '例：「math と English の2つだけだから best を…」で書いてみよう',
    steps: [
      '2教科の比較なので best を比較級 better に直す',
      'Which subject do you like better, math or English?',
    ],
    finalAnswerTex: '\\text{Which subject do you like better, math or English?}',
  }),

  // ===== 10. eng_j2_reading_email_notice (中2: 案内文・メール読解と5W1H) =====
  eng({
    id: 'sample_eng_j2_reading_email_notice_kb',
    unitId: 'eng_j2_reading_email_notice',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '案内文は5W1Hラベルから場所を拾う',
    badge: '中2・比較表図解',
    problemText:
      '次の案内文を読んで、会場（Where）を英語で答えなさい。\n[School Music Festival]\nDate: Saturday, October 12\nTime: 1:00 p.m. - 3:30 p.m.\nPlace: School Gym',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '日時と場所が並んでいて、どの行を抜き出せばいいか迷った。',
    empathy: '英語の案内文は単語がずらっと並んでいると一瞬で頭が忙しくなるよね！',
    gap: '案内文は全部訳す前に、**Date＝いつ / Time＝何時 / Place＝どこ** の見出しラベルと 5W1H を結びつければ一発で拾えるんだ。',
    focus: [
      [
        'Where は Place（場所）を探す',
        '日付や時間の数字の行はいったん飛ばして、場所を表す見出しに直行しよう。',
      ],
      [
        '見出しの後ろをそのまま抜き出す',
        '不要な語を足さずに、コロンの後ろの固有名詞・施設名を正確に写そう。',
      ],
    ],
    analogy: [
      'チケットの欄をピンポイントで見る',
      'ライブや映画のチケットで「会場」を知りたいとき、最初から最後まで読まずに「会場：〇〇」の枠だけ探すのと同じだよ。',
    ],
    visual: {
      title: '案内文の見出しと 5W1H 対応表',
      body: '「どの見出しがどの疑問詞か」をセットで覚えよう。',
      diagram: {
        kind: 'compare_table',
        caption: '英語のお知らせラベル整理',
        columns: ['英語の見出し', '対応する 5W1H'],
        rows: [
          { label: 'Date / Time', values: ['日付・時刻', 'When（いつ）'] },
          { label: 'Place / Room', values: ['場所・会場', 'Where（どこ）'] },
          { label: 'Fee / Bring', values: ['費用・持ち物', 'How much / What'] },
        ],
      },
    },
    textbook: [
      '案内文のスキャニング読解',
      '実用文（お知らせ・ポスター）では、質問の疑問詞（When / Where / Who / What）に対応する見出し語（Date / Time / Place 等）から必要な情報を抽出する。',
      null,
    ],
    hint: [
      '質問が聞いているのは「Where（どこ）」なので、案内文のどの見出しを見ればいいかな？',
      'その見出しのコロンの後ろに書いてある英語をそのまま確認しよう。',
    ],
    miniHint: '例：「Where は場所を聞くので Place の行を…」で書いてみよう',
    steps: ['Where に対応する見出し Place を探す', 'School Gym を抜き出す'],
    finalAnswerTex: '\\text{School Gym}',
  }),
  eng({
    id: 'sample_eng_j2_reading_email_notice_core',
    unitId: 'eng_j2_reading_email_notice',
    mextAspect: 'thinking',
    difficulty: 2,
    title: '予定変更メールは「元の予定」と区別する',
    badge: '中2・ステップ図解',
    problemText:
      '次のメールを読んで、ピクニックの新しい開催曜日を英語1語で答えなさい。\n"Our picnic was scheduled for Saturday, but because of the rain, we will have it on Sunday at the park instead."',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '最初に出てきた曜日をそのまま答えてしまった。',
    empathy: 'メールに曜日が2つ出てくると、最初に見えた方をつい選んじゃうよね！',
    gap: '**was scheduled for 〜（元の予定）と but ... will 〜 instead（代わりに〜する）** の流れを追えば、**新しい予定** を確実に拾えるんだ。',
    focus: [
      [
        'but / instead が変更の合図',
        '逆接や「代わりに」という言葉の後ろが、本当に守るべき最新情報だよ。',
      ],
      ['時制の変化にも注目', 'was（当初は〜だった）より、will（これから〜する）の方に注目しよう。'],
    ],
    analogy: [
      '消した予定に二重線を引く',
      '「土曜だったけど（取消線）→ 代わりに日曜！」と頭の中で書き換えると、もうひっかからないよ。',
    ],
    visual: {
      title: '変更メールを読む3ステップ',
      body: '逆接と「代わりに」の合図を丸で囲んで読もう。',
      diagram: {
        kind: 'step_flow',
        caption: '予定変更の読み解き手順',
        steps: [
          { title: '1. 元の予定を確認', detail: 'was scheduled for 〜 は変更前の古い情報' },
          { title: '2. 変更の合図を探す', detail: 'but / instead の後ろに線が引ける' },
          { title: '3. 新しい予定を確定', detail: 'will have it on 〜 を採用する' },
        ],
      },
    },
    textbook: [
      'メール読解における予定変更の把握',
      '通知・メール文では but / however / instead などの語および過去形（was）と未来表現（will）の対比から最新の予定を特定する。',
      null,
    ],
    hint: [
      'メールの中にある「but」と「instead」が何を切り替えているか見てみよう。',
      '「will have it on ...」の後ろに書かれている新しい曜日を1語で見つけよう。',
    ],
    miniHint: '例：「but や instead の後ろにある新しい予定の曜日が…」で書いてみよう',
    steps: ['Saturday は rain で変更前の予定', 'will ... instead の後ろの Sunday を選ぶ'],
    finalAnswerTex: '\\text{Sunday}',
  }),
  eng({
    id: 'sample_eng_j2_reading_email_notice_ta',
    unitId: 'eng_j2_reading_email_notice',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '開催日・締切・例外日の3つを切り分ける',
    badge: '中2・年表図解',
    problemText:
      '次の案内文を読んで、通常の申込締切日として正しいものを選びなさい。\n"The trip is on May 18. Please bring 500 yen and your form by May 10. If you are absent on May 10, give them to Mr. Tanaka on May 11."\n(A) May 18　(B) May 10　(C) May 11',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '日付が3つも並んでいて、どれが締切か迷ってしまった。',
    empathy: '日付が3つ以上出てくると、頭の中で混ざっちゃうよね！',
    gap: '日付を **時系列（早い順）に並べて「それぞれの役目」をラベル付け** すると、開催日・締切日・例外日が一発で分かれるんだ。',
    focus: [
      [
        'by ＋ 日付 は締切のサイン',
        'bring ... by 〜 の文が「通常いつまでに出すか」を表しているよ。',
      ],
      [
        'If you are absent は例外条件',
        '欠席した場合だけの救済日だから、通常の締切日とは区別しよう。',
      ],
    ],
    analogy: [
      'カレンダーに色の違う付箋を3枚貼る',
      '「締切」「欠席者のみ」「旅行当日」と付箋を貼れば、質問された日にちだけを迷わず指差せるよ。',
    ],
    visual: {
      title: '3つの日付を時系列に並べて整理',
      body: '文中の順番ではなく「カレンダーの順」に整理しよう。',
      diagram: {
        kind: 'timeline',
        caption: 'イベント案内の日付と役割',
        events: [
          {
            marker: 'いちばん早い',
            title: '通常の提出締切',
            detail: 'by（〜までに）と一緒に書かれる日',
          },
          {
            marker: 'その翌日',
            title: '欠席時の例外日',
            detail: 'If you are absent の条件つきの日',
          },
          { marker: 'いちばん後', title: 'イベント当日', detail: 'The trip is on 〜 で示される日' },
        ],
      },
    },
    textbook: [
      '実用文における時系列と条件分岐の読解',
      '複数の日付が含まれる案内文では、前置詞 by（期限）や接続詞 if（例外条件）を手がかりに各日付の役割を時系列上で整理する。',
      null,
    ],
    hint: [
      '「Please bring 500 yen and your form by ...」という文の日付を見てみよう。',
      '欠席時の例外日や旅行当日を除いた、通常の締切日は (A)〜(C) のどれかな？',
    ],
    miniHint: '例：「by の後ろが通常の提出締切日だから…」で書いてみよう',
    steps: ['May 18 は旅行当日、May 11 は欠席時の例外日', 'by の後ろにある May 10 の (B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),

  // ===== 11. eng_j3_present_perfect_prog (中3: 現在完了進行形 have been + ing) =====
  eng({
    id: 'sample_eng_j3_present_perfect_prog_kb',
    unitId: 'eng_j3_present_perfect_prog',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '現在完了進行形の3語セットを組み立てる',
    badge: '中3・ステップ図解',
    problemText:
      '「彼女は2時間ピアノを弾き続けています」となるように、空欄に3語を入れなさい。\nShe (   ) (   ) (   ) the piano for two hours.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'She has playing にして been を落としてしまった。',
    empathy: '語が3つ並ぶから、真ん中の been が抜け落ちやすいんだよね！',
    gap: '現在完了進行形は **「have / has ＋ been ＋ 動詞の ing 形」** の3点セット。**主語が She なので has** を忘れないでね。',
    focus: [
      [
        '現在完了と進行形の合体公式',
        'have＋過去分詞 と be＋ing を足し算すると、真ん中が been になって合体するよ。',
      ],
      ['主語の三単現を確認', 'She / He / 単数名詞なら have ではなく has から始めるよ。'],
    ],
    analogy: [
      '過去から今へつながる「再生ボタン」',
      '2時間前にスタートして、今もまだピアノを弾き続けている様子を1本の線＋動きで表すのがこの3語セットだよ。',
    ],
    visual: {
      title: '現在完了進行形を作る3ステップ',
      body: '「主語に合う have/has → been → ing」の順だよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'have / has been 〜ing の合体手順',
        steps: [
          { title: '1. have か has を確認', detail: '三人称単数なら has、ほかは have' },
          { title: '2. 真ん中に been', detail: 'be動詞の過去分詞を必ず挟む' },
          { title: '3. 動詞を ing 形に', detail: '動作の動詞を進行の形に変えて完成' },
        ],
      },
    },
    textbook: [
      '現在完了進行形の語順',
      '主語 ＋ have / has ＋ been ＋ 動詞の ing 形で、過去から現在まで絶えず続いている動作の継続を表す。',
      '\\text{have / has} + \\text{been} + \\text{V-ing}',
    ],
    hint: [
      '主語 She に合うのは have と has のどちらかな？',
      '現在完了と進行形をつなぐ真ん中の1語と、play の ing 形を並べてみよう。',
    ],
    miniHint: '例：「has と been と ing 形をつなげると…」で書いてみよう',
    steps: ['She に合わせて has', '真ん中に been、後ろに playing', 'has been playing'],
    finalAnswerTex: '\\text{has been playing}',
  }),
  eng({
    id: 'sample_eng_j3_present_perfect_prog_core',
    unitId: 'eng_j3_present_perfect_prog',
    mextAspect: 'thinking',
    difficulty: 2,
    title: '現在完了と進行形の使い分け（動作 vs 状態）',
    badge: '中3・比較表図解',
    problemText:
      '次の（　）に合う形を選びなさい。\nI have ( known / been knowing ) Ken for five years.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「5年間ずっと知っている」だから進行形っぽいと思った。',
    empathy: '「ずっと〜している」と聞くと全部進行形にしたくなっちゃうよね！',
    gap: '現在進行形と同じく、**状態動詞（know / like / have など）は「現在完了進行形」にできない** んだ。だから継続でも **普通の現在完了（have＋過去分詞）** を使うよ。',
    focus: [
      [
        '途中で「ストップ！」できるかテスト',
        'study や run は止められる動作だけど、know（知っている）は頭の状態なので進行形にしないよ。',
      ],
      [
        '動作の継続はどちらでもOKな場合も',
        '雨や勉強などの動作動詞は、今も続けている勢いを強調したいときに進行形が活躍するよ。',
      ],
    ],
    analogy: [
      '「知っている」はオン／オフのスイッチ',
      '「今、知っている最中だよ！」とは言わないよね。スイッチが入ったままの状態は普通の現在完了で十分伝わるんだ。',
    ],
    visual: {
      title: '動作動詞と状態動詞の継続表現',
      body: '「途中で止められる動作か？」が最大の判定テストだよ。',
      diagram: {
        kind: 'compare_table',
        caption: '継続を表すときの形の違い',
        columns: ['動詞のタイプ', '使う形'],
        rows: [
          { label: '動作動詞', values: ['run / rain / wait', 'have been ＋ ing 可'] },
          { label: '状態動詞', values: ['know / like / want', 'have / has ＋ 過去分詞のみ'] },
        ],
      },
    },
    textbook: [
      '現在完了進行形にできない動詞',
      'know / like / love / believe / belong / have（所有）などの状態動詞は進行形にせず、継続の意味でも have ＋ 過去分詞で表す。',
      null,
    ],
    hint: [
      'know（知っている）は「途中でストップ！」と止められる動作かな、それとも状態かな？',
      '状態動詞の継続を表すのに自然な形は、known と been knowing のどちらかな？',
    ],
    miniHint: '例：「know は状態動詞で進行形にしないから…」で書いてみよう',
    steps: ['know は状態動詞なので進行形不可', '普通の現在完了 known を選ぶ'],
    finalAnswerTex: '\\text{known}',
  }),
  eng({
    id: 'sample_eng_j3_present_perfect_prog_ta',
    unitId: 'eng_j3_present_perfect_prog',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'has been having this bike の誤りを直す',
    badge: '中3・年表図解',
    problemText:
      '次の英文が文法的に誤っている理由を説明して正しく直しなさい。\nTom has been having this bike since 2023.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「2023年からずっと持っている」だから進行形で問題ないと思った。',
    empathy: '「持つ」は動作にも見えるから、入試でもよく狙われる超定番のひっかけだよ！',
    gap: '「所有している（持っている）」の意味の **have は状態動詞**。だから **進行形にはせず、has ＋ 過去分詞（had）** の現在完了にするんだ。',
    focus: [
      [
        'have の2つの意味を見分ける',
        '「昼食を食べる（have lunch）」は動作だけど、「所有している（have a bike）」は状態だよ。',
      ],
      ['since 2023 はそのままでOK', '2023 は開始した時点なので、since との組み合わせは正しいよ。'],
    ],
    analogy: [
      '「持っている状態」はカメラの静止画',
      '「自転車を所有している」は動き回るアクションじゃないよね。静止した状態はずっと続く過去分詞の担当だよ。',
    ],
    visual: {
      title: '2023年から現在までの状態継続',
      body: '「所有」の継続は、現在完了（have＋過去分詞）でつなぐよ。',
      diagram: {
        kind: 'timeline',
        caption: 'since 2023 から現在までのイメージ',
        events: [
          { marker: '2023年', title: '所有の開始', detail: 'since 2023 が始まりの点を表す' },
          { marker: '現在', title: 'ずっと所有中', detail: '状態動詞なので has＋過去分詞で表す' },
        ],
      },
    },
    textbook: [
      '所有を表す have の現在完了',
      '所有（持っている）を意味する have は状態動詞のため進行形・現在完了進行形にはできない。主語 Tom に合わせて has had を用いる。',
      null,
    ],
    hint: [
      'ここでの having this bike は「食べる」動作かな、それとも「所有している」状態かな？',
      '所有の状態動詞を普通の現在完了（has ＋ 過去分詞）に直すとどうなるかな？',
    ],
    miniHint: '例：「所有の have は状態動詞なので進行形にせず…」で書いてみよう',
    steps: [
      '所有の have は状態動詞で進行形にできない',
      'has been having を has had に直す',
      'Tom has had this bike since 2023.',
    ],
    finalAnswerTex: '\\text{Tom has had this bike since 2023.}',
  }),

  // ===== 12. eng_j3_infinitive_svoc (中3: want / tell / ask + 人 + to 不定詞) =====
  eng({
    id: 'sample_eng_j3_infinitive_svoc_kb',
    unitId: 'eng_j3_infinitive_svoc',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'want ＋ 人 ＋ to 原形 の語順を作る',
    badge: '中3・ステップ図解',
    problemText:
      '次の語句を正しく並べ替えて英文を完成させなさい。\nI want ( clean / you / to ) your room.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'want to の組み合わせが頭から離れず want to you にしてしまった。',
    empathy: 'ずっと want to 〜 で覚えてきたから、間に人が入ると違和感あるよね！',
    gap: '「（人）に〜してほしい」と言うときは、**want と to のあいだに「〜する人（目的格）」を挟む** んだ。',
    focus: [
      [
        '主語と行動する人を分ける',
        'I want you（私はあなたに望む）＋ to clean your room（部屋を掃除することを）の2段構造だよ。',
      ],
      [
        'tell / ask もまったく同じ型',
        'tell ＋ 人 ＋ to 原形、ask ＋ 人 ＋ to 原形も同じ語順で使えるよ。',
      ],
    ],
    analogy: [
      'お願いの矢印を「人」に向けてから行動を渡す',
      'いきなり行動を並べるのではなく、「あなたに（you）→ これを（to clean）」と宛先を先に挟むイメージだよ。',
    ],
    visual: {
      title: 'want ＋ 人 ＋ to 原形 の3ステップ',
      body: '「誰に？」を want のすぐ後ろに挟み込もう。',
      diagram: {
        kind: 'step_flow',
        caption: 'want / ask / tell の語順',
        steps: [
          { title: '1. 人（目的格）を挟む', detail: 'you / him / me など行動する人' },
          { title: '2. to を置く', detail: '次の動作へつなぐ矢印の語' },
          { title: '3. 動詞の原形を続ける', detail: 'help のように原形のまま置く' },
        ],
      },
    },
    textbook: [
      'want / ask / tell ＋ O ＋ to 不定詞',
      '「O に〜してほしい／頼む／言う」は、動詞の直後に目的語 O（人・目的格）を置き、その後に to ＋ 動詞の原形を続ける。',
      null,
    ],
    hint: [
      '部屋を掃除する「人」にあたる単語を、まず want のすぐ後ろへ置いてみよう。',
      'その人の後ろに to と動詞の原形をつなぐとどんな並びになるかな？',
    ],
    miniHint: '例：「want の直後にまず人（you）を入れて…」で書いてみよう',
    steps: ['人（you）→ to → 原形（clean）の順', 'you to clean'],
    finalAnswerTex: '\\text{you to clean}',
  }),
  eng({
    id: 'sample_eng_j3_infinitive_svoc_core',
    unitId: 'eng_j3_infinitive_svoc',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'to 以下の動作をするのは誰かを見抜く',
    badge: '中3・比較表図解',
    problemText:
      '次の英文で「一生懸命勉強する人」は誰ですか？\nMy mother told me to study hard.\n(A) My mother　(B) me (I)',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '文頭の主語が My mother だから勉強するのもお母さんだと思った。',
    empathy: '登場人物が2人いる文だと、どちらが動くのか一瞬こんがらがるよね！',
    gap: 'told / asked / wanted の後ろに **人 ＋ to 動詞** があるとき、**to 以下の動作をするのは「すぐ前にいる人（O）」** なんだ。',
    focus: [
      [
        '文全体の動作と to の動作を分ける',
        '「言った（told）」のは主語のお母さん、「勉強する（to study）」のは相手の me だよ。',
      ],
      [
        'want to 〜 のときとのちがい',
        'I want to study. なら人が挟まっていないから、主語と同じ「私」が勉強するよ。',
      ],
    ],
    analogy: [
      '「（人）→（動作）」のネクサス関係',
      'me と to study の2つだけで「私は勉強する」というミニ文が隠れているイメージだよ。',
    ],
    visual: {
      title: '動詞ごとに「動く人」を整理',
      body: '「主語が動く文」と「目的語が動く文」を比べよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'to 不定詞の意味上の主語',
        columns: ['形', 'to 以下をする人'],
        rows: [
          { label: '人なし', values: ['I want to go.', '文頭の主語（I）'] },
          { label: '人あり', values: ['I told Ken to go.', '直前の人（Ken）'] },
        ],
      },
    },
    textbook: [
      'SVO ＋ to 不定詞の意味関係',
      'tell / ask / want ＋ O ＋ to V では、目的語 O が to 不定詞の意味上の主語となり、「S が O に V するよう言う／頼む／望む」を表す。',
      null,
    ],
    hint: [
      '文の中で「told（言った）」の主語と、「to study」の直前にいる人をそれぞれ見つけよう。',
      'to study hard という動作をするのは (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「to 不定詞のすぐ前にいる人がその動作をするから…」で書いてみよう',
    steps: ['to study の意味上の主語は直前の me', '(B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),
  eng({
    id: 'sample_eng_j3_infinitive_svoc_ta',
    unitId: 'eng_j3_infinitive_svoc',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'to 不定詞を否定するときの not の位置',
    badge: '中3・ステップ図解',
    problemText:
      '次の（　）に合う語順を選びなさい。\nMy teacher told me ( to not run / not to run ) in the hallway.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'to run はそのままにして、run の直前に not を入れてしまった。',
    empathy: '動詞を否定するクセがあると、run のすぐ前に not を置きたくなるよね！',
    gap: 'to 不定詞を否定するときは **「not ＋ to ＋ 動詞の原形」** の語順が基本ルール。**not は to のすぐ前** に置くんだ。',
    focus: [
      [
        'to ＋ 原形のかたまりを割らない',
        '「走ること」のかたまりの先頭に not をポンッと置いて「走らないこと」にするよ。',
      ],
      [
        '文全体を否定するのと意味が違う',
        "didn't tell me to run（走れとは言わなかった）と told me not to run（走るなと言った）は別物だよ。",
      ],
    ],
    analogy: [
      '禁止ステッカーは「to 〜」の箱の外に貼る',
      '「走る」という箱を開けて中に not を入れるのではなく、箱のフタのすぐ前に「×（not）」を貼るイメージだよ。',
    ],
    visual: {
      title: '「〜しないように言う」の組み立て',
      body: '「tell 人」＋「not to 原形」の2ブロックで見よう。',
      diagram: {
        kind: 'step_flow',
        caption: '否定の to 不定詞の語順',
        steps: [
          { title: '1. 動詞＋人 を置く', detail: 'asked him（彼に頼んだ）を先に作る' },
          { title: '2. not を先に置く', detail: 'to のすぐ前に not を配置する' },
          { title: '3. to ＋ 原形 を続ける', detail: 'to talk loudly などで完成' },
        ],
      },
    },
    textbook: [
      '否定の to 不定詞',
      'to 不定詞を否定するときは、not（または never）を to の直前に置いて not to ＋ 動詞の原形 とする。',
      null,
    ],
    hint: [
      '「走るな（走らないように）」という意味にするには、not は to の前と後ろのどちらに置くかな？',
      'to ＋ 原形のかたまりをくずさない並びを選んでみよう。',
    ],
    miniHint: '例：「to 不定詞の否定は not を to の直前に…」で書いてみよう',
    steps: ['否定の to 不定詞は not to ＋ 動詞の原形', 'not to run を選ぶ'],
    finalAnswerTex: '\\text{not to run}',
  }),

  // ===== 13. eng_j3_how_to_it_for (中3: 疑問詞 + to不定詞 と It is 〜 for 人 to …) =====
  eng({
    id: 'sample_eng_j3_how_to_it_for_kb',
    unitId: 'eng_j3_how_to_it_for',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '「〜のしかた」は 疑問詞 ＋ to 原形',
    badge: '中3・ステップ図解',
    problemText: "次の（　）に合う形を選びなさい。\nI don't know ( how to swim / how swimming ).",
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'swimming も名詞っぽく見えるから how swimming と迷ってしまった。',
    empathy: '動名詞も「〜すること」だから、how の後ろに置けそうに見えるよね！',
    gap: '「泳ぎ方（どうやって泳ぐか）」のように方法・対象をまとめるときは、**疑問詞 ＋ to ＋ 動詞の原形** の形だけを使うんだ。',
    focus: [
      [
        '疑問詞ごとに意味が変わる',
        'what to do（何をすべきか）、where to go（どこへ行くか）、when to start（いつ始めるか）も同じ型だよ。',
      ],
      [
        'how の後ろに ing は置かない',
        '疑問詞とセットになれるのは to 不定詞。動名詞は組み合わさないルールだよ。',
      ],
    ],
    analogy: [
      '疑問詞と to 原形は「名詞のかたまり」のペア',
      '「どうやって＋泳ぐか」を1つのパッケージにして、know の目的語（知っている中身）の席へドンッと置けるんだ。',
    ],
    visual: {
      title: '疑問詞＋to 不定詞を作る2ステップ',
      body: '疑問詞のすぐ後ろに「to ＋ 原形」をつなぐだけだよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'how to 〜 などの組み立て方',
        steps: [
          { title: '1. 疑問詞を決める', detail: '方法なら how、モノなら what 等' },
          { title: '2. to ＋ 動詞の原形', detail: 'ing 形にせず to 原形をつなぐ' },
        ],
      },
    },
    textbook: [
      '疑問詞 ＋ to 不定詞',
      'how / what / where / when ＋ to ＋ 動詞の原形 の形で名詞句を作り、文の主語・目的語などとして用いる。',
      null,
    ],
    hint: [
      '疑問詞 how の後ろにつなぐのは to 不定詞かな、それとも ing 形かな？',
      '「泳ぎ方」を表す定番の型を選んでみよう。',
    ],
    miniHint: '例：「疑問詞の後ろは to ＋ 動詞の原形だから…」で書いてみよう',
    steps: ['疑問詞の後ろは to 不定詞を使う', 'how to swim を選ぶ'],
    finalAnswerTex: '\\text{how to swim}',
  }),
  eng({
    id: 'sample_eng_j3_how_to_it_for_core',
    unitId: 'eng_j3_how_to_it_for',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'It is 〜 for 人 to の前置詞を確かめる',
    badge: '中3・比較表図解',
    problemText:
      '「私にとって毎日走ることは大切です」の（　）に合う前置詞を入れなさい。\nIt is important ( for / to ) me to run every day.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「私にとって」の「に」につられて to me と入れてしまった。',
    empathy: '後ろにも to run があるから、to が2回続きそうになって紛らわしいよね！',
    gap: 'It is ＋ 重要度・難易度の形容詞 の文では、**「誰にとって（意味上の主語）」を示す前置詞は for**、その次の **「〜すること」が to 不定詞** なんだ。',
    focus: [
      ['for 人の後ろは目的格', 'for I ではなく for me / for him / for us のように目的格を使うよ。'],
      [
        'It は仮の主語',
        '本当の主語は後ろの「to run every day」。長くて頭でっかちにならないように後ろへ送っているんだ。',
      ],
    ],
    analogy: [
      '「〜にとって」の受け皿を for で先に作る',
      'It is important とまず結論を言い、for me で「誰の話か」を添え、最後に to run で本当の主役を種明かしする流れだよ。',
    ],
    visual: {
      title: 'It is 〜 for 人 to の役割分担',
      body: '「仮の主語・評価・誰にとって・本当の主語」の4パーツで見よう。',
      diagram: {
        kind: 'compare_table',
        caption: 'It is 構文の各パーツ比較',
        columns: ['英語の部品', '役割'],
        rows: [
          { label: 'It', values: ['仮の主語', 'あとで種明かし'] },
          { label: 'for ＋ 人（目的格）', values: ['for her / for us', '誰にとってかを示す'] },
          { label: 'to ＋ 原形', values: ['to study / to swim', '本当の主語'] },
        ],
      },
    },
    textbook: [
      '形式主語 It と意味上の主語 for',
      'It is ＋ 形容詞（important / easy / hard 等）＋ for ＋ 人（目的格）＋ to 不定詞 で「人にとって〜することは…だ」を表す。',
      null,
    ],
    hint: [
      '空欄は「私にとって」という「誰にとって」の枠を作る前置詞だよ。',
      'to run の前に入る意味上の主語の前置詞は for と to のどちらかな？',
    ],
    miniHint: '例：「人にとってを表す意味上の主語は…」で書いてみよう',
    steps: ['important の文で意味上の主語を導くのは for', 'for を選ぶ'],
    finalAnswerTex: '\\text{for}',
  }),
  eng({
    id: 'sample_eng_j3_how_to_it_for_ta',
    unitId: 'eng_j3_how_to_it_for',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'kind の後ろが for でなく of になる理由',
    badge: '中3・比較表図解',
    problemText: '次の（　）に of か for を入れなさい。\nIt is kind ( of / for ) you to help me.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'It is 〜 to の文だから全部 for でいけると思った。',
    empathy: 'for 人 to の公式をしっかり覚えた人ほど、この入試ひっかけに驚くよね！',
    gap: '形容詞が **「人柄・性格（kind / nice / clever など）」** を表すときは、**「You are kind.（あなたは親切だ）」が言えるので of** を使うんだ。',
    focus: [
      [
        'You are ＋ 形容詞 が通るかテスト',
        '「You are kind.」は自然 → of。「You are important.」は変（行動が大切）→ for。',
      ],
      [
        '文の気持ちで判断する',
        '「私にとって〜は難しい（行動の評価）」と「〜するなんて親切だね（人の性格の評価）」の違いだよ。',
      ],
    ],
    analogy: [
      '点数がつくのは「行為」か「人柄」か',
      '問題が「難しい（hard）」はコトへの感想だから for。手伝う人が「親切（kind）」は人へのほめ言葉だから of なんだ。',
    ],
    visual: {
      title: 'of と for を1秒で見分けるテスト',
      body: '「You are 〜.」と言い換えて自然かどうかだけ試そう。',
      diagram: {
        kind: 'compare_table',
        caption: 'It is 構文の for と of の違い',
        columns: ['形容詞のグループ', 'You are テスト'],
        rows: [
          { label: 'for（行為の評価）', values: ['easy / hard / important', '意味がずれる'] },
          { label: 'of（人柄の評価）', values: ['kind / nice / polite', '自然に通る'] },
        ],
      },
    },
    textbook: [
      'It is ＋ 人の性質の形容詞 ＋ of ＋ 人 ＋ to V',
      'kind / nice / wise / careless など人の性格・性質を評価する形容詞の後ろでは、意味上の主語を for ではなく of で導く。',
      null,
    ],
    hint: [
      '形容詞 kind は「手伝うという行動の難しさ」かな、それとも「あなたの性格」かな？',
      '「You are kind.」が自然に言えるときの意味上の主語は of と for のどちらかな？',
    ],
    miniHint: '例：「kind は人の性格を表す形容詞だから…」で書いてみよう',
    steps: ['kind は人柄・性格を評価する形容詞', 'of を選ぶ'],
    finalAnswerTex: '\\text{of}',
  }),

  // ===== 14. eng_j3_subjunctive (中3: 仮定法過去 If I were / I wish) =====
  eng({
    id: 'sample_eng_j3_subjunctive_kb',
    unitId: 'eng_j3_subjunctive',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'If I were 〜 で「現実と違う今」を表す',
    badge: '中3・比較表図解',
    problemText: '次の（　）に合う語を選びなさい。\nIf I ( am / were ) a bird, I could fly to you.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '主語が I だから am、もし過去形にするなら was だと思った。',
    empathy: 'I の後ろに were が来るの、最初はルール違反みたいに見えて驚くよね！',
    gap: '「実際には鳥じゃないけれど、**もし今そうだったら**」というあり得ない仮定では、**動詞を過去形にずらす（be動詞は原則 were）** のが仮定法過去なんだ。',
    focus: [
      [
        '過去形＝現実からの「距離」',
        '昔のことだから過去形にするのではなく、「今の現実とは違う世界」へ一歩引く合図だよ。',
      ],
      [
        '後ろの助動詞も過去形にそろえる',
        'If 節が過去形なら、後ろの文も could / would ＋ 原形 のセットにするよ。',
      ],
    ],
    analogy: [
      '「もしもスイッチ」で形を1段階だけずらす',
      '現実の「am」をそのまま使うと「本当に鳥かも」に見えちゃう。わざと「were」へずらすことで「これは妄想だよ！」と知らせるんだ。',
    ],
    visual: {
      title: '「現在の事実」と「仮定法過去」のズレ',
      body: '「今あり得ない話」は動詞を過去形へずらして表すよ。',
      diagram: {
        kind: 'compare_table',
        caption: '時制は過去形、意味は現在の仮定',
        columns: ['内容', '使う動詞の形'],
        rows: [
          {
            label: '現実（現在）',
            values: ['私は鳥ではない', '現在形（am not / cannot）'],
          },
          {
            label: '妄想（仮定）',
            values: ['もし鳥なら飛べるのに', '過去形へ1段ずらす（were / could）'],
          },
        ],
      },
    },
    textbook: [
      '仮定法過去の基本形',
      'If ＋ 主語 ＋ 過去形（be動詞は人称にかかわらず were が基本）, 主語 ＋ would / could ＋ 動詞の原形 で、現在の事実に反する仮定を表す。',
      null,
    ],
    hint: [
      '「私は鳥だ」は今の現実かな、それとも現実にはあり得ない仮定かな？',
      '後ろの文に could fly が使われていることもヒントにして選んでみよう。',
    ],
    miniHint: '例：「現在の事実に反する仮定だから be動詞は…」で書いてみよう',
    steps: ['現在の事実に反する仮定法過去', 'be動詞は were を選ぶ'],
    finalAnswerTex: '\\text{were}',
  }),
  eng({
    id: 'sample_eng_j3_subjunctive_core',
    unitId: 'eng_j3_subjunctive',
    mextAspect: 'thinking',
    difficulty: 2,
    title: '過去形なのに「今の話」になる理由',
    badge: '中3・比較表図解',
    problemText:
      '次の英文の意味として正しいものはどちらですか？\nIf I had enough money, I would buy a new camera.\n(A) もし昔十分なお金があったら、買っただろう。\n(B) もし今十分なお金があれば、買うのに。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'had も would も過去形だから昔の話だと思ってしまった。',
    empathy: '過去形が2つ並んでいると「昔の話」って訳したくなるよね！',
    gap: '仮定法過去の **had / would** は昔を表すためではなく、**「今の現実とは反対だよ」というサイン**。だから訳は **必ず「現在（もし今〜なら…のに）」** になるんだ。',
    focus: [
      [
        '隠れた本音を読み取る',
        'この文の裏には「実際には今、十分なお金がないから買えない」という現在の事実が隠れているよ。',
      ],
      [
        '普通の if 文とのちがい',
        'If it rains（現在形）は「本当に降るかも」。If I had（過去形）は「今はないけどもしあれば」だよ。',
      ],
    ],
    analogy: [
      '過去形はタイムマシンじゃなく「フィクションの印」',
      '英語の過去形には「時間が遠い（昔）」だけでなく、「現実から遠い（もしもの妄想）」というもう1つの仕事があるんだ。',
    ],
    visual: {
      title: '普通の条件文 vs 仮定法過去',
      body: '「過去形の形 ＝ 今の妄想」とペアで整理しよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'if 文の形と意味する時間',
        columns: ['現実の可能性', '訳す時期'],
        rows: [
          { label: 'If ＋ 現在形', values: ['あり得る話', '今・未来の条件'] },
          { label: 'If ＋ 過去形', values: ['現実と反対の仮定', '現在の話（もし今〜なら）'] },
        ],
      },
    },
    textbook: [
      '仮定法過去の時制と意味',
      '仮定法過去（If S ＋ 過去形, S ＋ would/could ＋ 原形）は形こそ過去だが、意味は「現在の事実に反する仮定・願望」を表す。',
      null,
    ],
    hint: [
      'had と would ＋ 原形 のセットは「昔の話」かな、それとも「現在の事実に反する仮定」かな？',
      '現実には「今お金がない」という気持ちに合う日本語訳は (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「仮定法過去は形が過去でも意味は…」で書いてみよう',
    steps: ['had ... would buy は仮定法過去', '現在の話として訳す (B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),
  eng({
    id: 'sample_eng_j3_subjunctive_ta',
    unitId: 'eng_j3_subjunctive',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'I wish の後ろで can を過去形にずらす',
    badge: '中3・比較表図解',
    problemText:
      '「今ピアノが弾けたらなあ（実際は弾けない）」の（　）に合う語を選びなさい。\nI wish I ( can / could ) play the piano.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「今のこと」だから現在形の can を入れてしまった。',
    empathy: 'I wish が現在形だから、つい後ろも can にそろえたくなっちゃうよね！',
    gap: 'I wish 〜 は **「今の現実とは違うけれど、〜だったらなあ」と叶わない願いを表す表現**。だから後ろの節には **仮定法過去（過去形）** を入れるんだ。',
    focus: [
      [
        'wish は現実とのギャップを言う動詞',
        '「実際に弾けるか分からない」ではなく「今は弾けない」という前提で後悔・願望を言うよ。',
      ],
      [
        'hope との使い分けも押さえる',
        'あり得る希望なら I hope I can 〜、今あり得ない願いなら I wish I could 〜 になるよ。',
      ],
    ],
    analogy: [
      'hope は「晴れるといいな」、wish は「空を飛べたらな」',
      '起こりそうな希望（hope）は現実の現在形、現実離れした願い（wish）は1段ずらした過去形を使うんだ。',
    ],
    visual: {
      title: 'I hope と I wish の後ろの形',
      body: '「実現しそうか、今と反対か」で時制を切り替えよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'hope と wish の使い分け',
        columns: ['現実との関係', '後ろの動詞'],
        rows: [
          { label: 'I hope', values: ['これからあり得る', '現在形（can / will）'] },
          { label: 'I wish', values: ['今の現実と反対', '過去形（were / could 等）'] },
        ],
      },
    },
    textbook: [
      'I wish ＋ 仮定法過去',
      'I wish ＋ 主語 ＋ 過去形（be動詞は were、can は could）で、「（今）〜であればよいのに（実際は違う）」という現在の反実仮想の願望を表す。',
      null,
    ],
    hint: [
      '「実際は弾けない」という今の現実に反する願いには、現在形と過去形のどちらを置くかな？',
      'I wish の後ろの仮定法過去に合う助動詞を選んでみよう。',
    ],
    miniHint: '例：「I wish は今の現実と反対の願いだから後ろを…」で書いてみよう',
    steps: ['I wish の後ろは仮定法過去（過去形）', 'could を選ぶ'],
    finalAnswerTex: '\\text{could}',
  }),

  // ===== 15. eng_j3_make_let_help (中3: 原形不定詞 make / let / help + 人 + 原形) =====
  eng({
    id: 'sample_eng_j3_make_let_help_kb',
    unitId: 'eng_j3_make_let_help',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'make / let ＋ 人 の後ろは to なし原形',
    badge: '中3・ステップ図解',
    problemText:
      '次の（　）に合う形を選びなさい。\nMy parents let me ( go / to go ) to the concert.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'want / tell 人 to の感覚で to go を選んでしまった。',
    empathy: 'さっきまで「人＋to 原形」を練習していたから、to を付けたくなっちゃうよね！',
    gap: '使役動詞 **make / let** の後ろは **to を付けずに動詞の原形（原形不定詞）をそのまま置く** 特別なルールなんだ。',
    focus: [
      [
        'make / let ＋ 人 ＋ 原形',
        '間に to が入らないので、テンポよく「let me go」のようにつながるよ。',
      ],
      ['help だけ両対応で特別', 'help ＋ 人 ＋ (to) 原形 は to があってもなくても正解になるよ。'],
    ],
    analogy: [
      'Let it go の「go」には to がない',
      "有名なフレーズ「Let me know（知らせてね）」「Let's go」を思い出せば、to が邪魔になる感覚が一発でわかるよ。",
    ],
    visual: {
      title: 'to が要らない原形不定詞の2ステップ',
      body: '動詞が make / let だと気づいたら to を外そう。',
      diagram: {
        kind: 'step_flow',
        caption: 'make / let の語順チェック',
        steps: [
          { title: '1. 動詞が make / let か確認', detail: '「〜させる／させてくれる」の合図' },
          { title: '2. 人 ＋ 動詞の原形（toなし）', detail: '直後に to を挟まずに原形を並べる' },
        ],
      },
    },
    textbook: [
      '使役動詞 make / let と原形不定詞',
      'make / let ＋ O ＋ 動詞の原形 で、to を伴わない原形不定詞を取る。help は help ＋ O ＋ (to) 動詞の原形 でどちらも可。',
      null,
    ],
    hint: [
      'この文の動詞 let は want / ask の仲間かな、それとも使役動詞の仲間かな？',
      'let me のすぐ後ろには to を付けるか外すか、有名なフレーズも思い浮かべてみよう。',
    ],
    miniHint: '例：「使役動詞 let の後ろは to を付けずに…」で書いてみよう',
    steps: ['let は to を取らない使役動詞', '原形 go を選ぶ'],
    finalAnswerTex: '\\text{go}',
  }),
  eng({
    id: 'sample_eng_j3_make_let_help_core',
    unitId: 'eng_j3_make_let_help',
    mextAspect: 'thinking',
    difficulty: 2,
    title: 'make（強制）と let（許可）のニュアンス',
    badge: '中3・比較表図解',
    problemText:
      '「母は私に部屋を掃除させた」に合う動詞を選びなさい。\nMy mother ( made / let ) me clean my room.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'どちらも「〜させた」と訳せてしまって違いが分からなかった。',
    empathy: '両方とも日本語だと「〜させる」って書かれることがあるから迷うよね！',
    gap: '**自分がやりたくなくても「そうさせる（強制）」のが make**、**「やりたいことを許してあげる（許可）」のが let** なんだ。',
    focus: [
      [
        '気持ちの矢印がどっち向きか',
        '嫌々でも義務でやる掃除や宿題は強制、行きたいコンサートや旅行は許可だよ。',
      ],
      ['help は「一緒に手伝う」', '助ける・手伝うニュアンスなら help を使い分けよう。'],
    ],
    analogy: [
      '背中を押すのが make、ドアを開けるのが let',
      'やりたがらない子の背中を押して掃除させるのが make。出たがる子に「いいよ」とドアを開けて通すのが let だよ。',
    ],
    visual: {
      title: 'make / let / help の3つの違い',
      body: '「相手の気持ち（義務か希望か）」で使い分けよう。',
      diagram: {
        kind: 'compare_table',
        caption: '原形不定詞を取る3動詞の意味',
        columns: ['ニュアンス', '典型的な場面'],
        rows: [
          { label: 'make', values: ['強制（〜させる）', '宿題・掃除・笑わせる'] },
          { label: 'let', values: ['許可（させてくれる）', '遊びに行く・試す'] },
          { label: 'help', values: ['支援（手伝う）', '運ぶのを手伝う'] },
        ],
      },
    },
    textbook: [
      'make / let / help の意味上の違い',
      'make は強制・原因（嫌でもそうさせる／感情を起こさせる）、let は許可（したいことを許す）、help は支援（動作を助ける）を表す。',
      null,
    ],
    hint: [
      '「部屋を掃除させた」は本人の希望を許した場面かな、それとも義務でやらせた場面かな？',
      '強制のニュアンスを持つ動詞は made と let のどちらかな？',
    ],
    miniHint: '例：「義務で掃除をさせた強制のニュアンスだから…」で書いてみよう',
    steps: ['義務・強制の「〜させた」は make', '過去形 made を選ぶ'],
    finalAnswerTex: '\\text{made}',
  }),
  eng({
    id: 'sample_eng_j3_make_let_help_ta',
    unitId: 'eng_j3_make_let_help',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'made me to cry がNGな理由を整理',
    badge: '中3・比較表図解',
    problemText: '次の誤った英文を正しく直しなさい。\nThe sad movie made me to cry.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'ask / tell / want と混ぜて made me の後ろに to を残してしまった。',
    empathy: '中3で「人＋to原形」と「人＋原形」を同時に習うから、絶対に混ざりやすいよね！',
    gap: '**want / ask / tell は to が必須**、**make / let（能動態）は to が絶対NG**。この2グループをセットで分けておけばもう間違えないんだ。',
    focus: [
      [
        'make me ＋ 原形 は感情にも使う',
        '「私を泣かせた」「笑わせた」など、気持ちの反応を起こさせたときも同じ原形不定詞だよ。',
      ],
      ['cry は原形のまま残す', '直前の余分な1語だけ抜けば、すっと自然な英文になるよ。'],
    ],
    analogy: [
      '「to あり組」と「to なし組」の2チーム',
      '「頼む・言う・望む」は間に to の橋が必要だけど、「させる・させてくれる」は距離が近いから直接くっつけるんだ。',
    ],
    visual: {
      title: 'to が要る動詞 vs 要らない動詞',
      body: 'テスト前にこの2グループだけ確認すれば無敵だよ。',
      diagram: {
        kind: 'compare_table',
        caption: '人＋不定詞の to の有無',
        columns: ['to の有無', '代表動詞'],
        rows: [
          { label: 'to 必須', values: ['必ず to ＋ 原形', 'want / ask / tell'] },
          { label: 'to 不要（原形・能動態）', values: ['能動態では to を置かない', 'make / let'] },
          { label: 'どちらでもOK', values: ['(to) ＋ 原形', 'help'] },
        ],
      },
    },
    textbook: [
      '原形不定詞と to 不定詞の対比',
      'want / ask / tell は O ＋ to V を取るが、能動態の make / let は O ＋ V（原形）を取り to を入れない。',
      null,
    ],
    hint: [
      'made me の後ろに、余計に入っている1語が隠れていないか探してみよう。',
      'その語を取り除いたスッキリした英文を書いてみよう。',
    ],
    miniHint: '例：「make ＋ 人 の後ろは to を入れず原形にするから…」で書いてみよう',
    steps: ['余分な to を取り除く', 'The sad movie made me cry.'],
    finalAnswerTex: '\\text{The sad movie made me cry.}',
  }),

  // ===== 16. eng_j3_reading_speech_logic (中3: 長文・スピーチ読解) =====
  eng({
    id: 'sample_eng_j3_reading_speech_logic_kb',
    unitId: 'eng_j3_reading_speech_logic',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '論理のつなぎ語 However / Therefore 等',
    badge: '中3・比較表図解',
    problemText:
      '次のスピーチ抜粋の（　）に合う接続表現を選びなさい。\n"Many students want to learn English. (   ), some of them feel shy about speaking it."\nHowever / Therefore / For example',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '前後の単語だけ見て、話の向き（順接か逆接か）を考えなかった。',
    empathy: '長文の空欄は、単語の意味より「話がそのまま進むか、カーブするか」が大事なんだよね！',
    gap: '前は **「学びたい（＋）」**、後ろは **「話すのが恥ずかしい（−）」** と **向きが反対になっているので、逆接のつなぎ語** を入れるんだ。',
    focus: [
      ['前後を ＋ と − のマークで判定', '同じ向きなら順接・具体例、反対向きなら逆接のサインだよ。'],
      [
        '文頭のカンマに注目',
        'However, / Therefore, / For example, は文と文の方向を示す交通標識だよ。',
      ],
    ],
    analogy: [
      '道路のカーブ標識を読む',
      '話がまっすぐ結論へ向かうのが Therefore、脇道で具体例を出すのが For example、反対方向へUターンするのが However だよ。',
    ],
    visual: {
      title: '論理接続表現の3パターン',
      body: '「話の向きが同じか、反対か、具体化か」を比べよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'スピーチでよく出る論理マーカー',
        columns: ['話の進み方', '代表的なつなぎ語'],
        rows: [
          { label: '逆接（反対）', values: ['＋ → − に反転', 'However,'] },
          { label: '結論（順接）', values: ['理由 → 結論へ直進', 'Therefore,'] },
          { label: '具体例', values: ['一般論 → 1つの例', 'For example,'] },
        ],
      },
    },
    textbook: [
      'ディスコースマーカー（論理接続語）',
      'However（しかしながら：逆接）、Therefore（したがって：結論・順接）、For example（たとえば：例示）は段落の論理構造を示す。',
      null,
    ],
    hint: [
      '前の文は「学びたい（前向き）」、後ろの文は「恥ずかしい（課題・反対）」だね。',
      '話の向きが反対へ折れるときに使うつなぎ語を3つの中から選んでみよう。',
    ],
    miniHint: '例：「前後の文の内容が反対向きだから…」で書いてみよう',
    steps: ['「学びたい」と「恥ずかしい」は対比・逆接関係', 'However を選ぶ'],
    finalAnswerTex: '\\text{However}',
  }),
  eng({
    id: 'sample_eng_j3_reading_speech_logic_core',
    unitId: 'eng_j3_reading_speech_logic',
    mextAspect: 'thinking',
    difficulty: 2,
    title: '指示語 This experience が指す範囲を特定',
    badge: '中3・ステップ図解',
    problemText:
      '次のスピーチ文で This experience が指す内容として正しいものを選びなさい。\n"Last summer, I visited a small village and talked with local farmers. This experience changed my view of food."\n(A) 夏休みに家で過ごしたこと　(B) 村を訪れて地元の農家と話したこと',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '直前の local farmers だけを見て、文全体の体験を見落とした。',
    empathy: '指示語は「直前の名詞1語」だけじゃないときもあって、見抜きが大事だよね！',
    gap: 'this / that ＋ 名詞（experience など）は、**直前の1文全体（体験・出来事）をひとまとめにして受ける** ことが多いんだ。',
    focus: [
      [
        '直後の単語をヒントにする',
        'experience（経験）が付いているから、単なる人（farmers）ではなく「行動・出来事」の全体を指すよ。',
      ],
      [
        '文の頭に言い換えて代入する',
        '「〜したことが、食への見方を変えた」とつなげて意味が自然に通るか試してみよう。',
      ],
    ],
    analogy: [
      '長い1文を「ジップロック」でひとまとめにする',
      '前の文の出来事をまるごと袋に詰めて、「この経験（This experience）」とラベルを貼って次の文へ渡しているイメージだよ。',
    ],
    visual: {
      title: '指示語の内容を特定する3ステップ',
      body: '「ラベルの名詞」を見て、前の文のどこまで入れるか決めよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'This ＋ 名詞 の読解手順',
        steps: [
          { title: '1. 名詞の種類を見る', detail: 'experience なら出来事・行動の全体' },
          { title: '2. 直前の文を探す', detail: '同じ意味にあたる動作をまるごと拾う' },
          { title: '3. 後ろの文へ代入', detail: '意味が自然につながるか確かめる' },
        ],
      },
    },
    textbook: [
      '指示語句（This / That ＋ 名詞）の照応',
      'this / that ＋ 抽象名詞（experience / idea / problem 等）は、直前の文や節の内容全体を要約して受け、次の文の展開へとつなぐ。',
      null,
    ],
    hint: [
      '「この経験」と言われたとき、直前の文にはどんな行動が書かれているかな？',
      '「食への見方を変えた」理由として自然な選択肢は (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「This experience は直前の文の行動全体を…」で書いてみよう',
    steps: ['This experience は直前の文全体の行動を要約', '(B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),
  eng({
    id: 'sample_eng_j3_reading_speech_logic_ta',
    unitId: 'eng_j3_reading_speech_logic',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '昔と今の変化（At first → 〜）を見抜く',
    badge: '中3・年表図解',
    problemText:
      '次のスピーチ抜粋の（　）に合う接続表現を選びなさい。\n"At first, I thought volunteering was only for adults. (   ), after I joined a park cleanup, I learned that students can also make a difference."\n(A) For example　(B) However　(C) Therefore',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「参加した結果わかった」と順接に見えて Therefore を選んでしまった。',
    empathy: 'after I joined 〜 が原因に見えるから、つい「したがって」に引っかかるよね！',
    gap: '「最初は大人だけのものだと思った（At first）」から **「学生にもできると気づいた」へ考えが180度変わっている** んだ。この対比の主軸は **逆接** だよ。',
    focus: [
      [
        'At first, 〜 は「変化の予告」',
        'スピーチで「最初は〜と思っていた」が出たら、ほぼ確実に「でも実際は違った」と続くよ。',
      ],
      [
        '具体例か転換かを比べる',
        '「大人だけ」の具体例ではなく、まったく逆の気づきが書かれていることを確認しよう。',
      ],
    ],
    analogy: [
      'スピーチ王道の「ビフォー → アフター」',
      '最初の思い込みをひっくり返すときに一番効くのは、カーブの標識（逆接）なんだ。',
    ],
    visual: {
      title: 'At first から気づきへの転換流れ',
      body: '「昔の思い込み」と「体験後の考え」が同じ向きか比べよう。',
      diagram: {
        kind: 'timeline',
        caption: 'スピーチにおける考えの変化',
        events: [
          {
            marker: 'At first',
            title: '思い込み（過去）',
            detail: 'ボランティアは大人のものだと思っていた',
          },
          {
            marker: '転換',
            title: '考えが反対へ',
            detail: 'ここで話の向きを切り替えるつなぎ語が必要',
          },
          { marker: '参加後', title: '新しい気づき', detail: '学生でも変化を起こせると学んだ' },
        ],
      },
    },
    textbook: [
      'スピーチ構成と時間・対比の展開',
      'At first 〜 で過去の認識や先入観を提示したあと、逆接の接続語を用いて体験後の認識変化を対比させる構成は頻出パターンである。',
      null,
    ],
    hint: [
      '「大人だけのものだと思っていた」と「学生にもできると学んだ」は、同じ向きの考えかな？',
      '思い込みをくつがえす逆接のつなぎ語は (A)〜(C) のどれかな？',
    ],
    miniHint: '例：「At first の思い込みと後の気づきが反対だから…」で書いてみよう',
    steps: ['「大人だけ」から「学生もできる」へ認識が逆転', '逆接の However の (B) を選ぶ'],
    finalAnswerTex: '\\text{(B)}',
  }),
];
