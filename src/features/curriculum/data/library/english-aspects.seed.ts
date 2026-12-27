import {
  type CompactProblemInput,
  buildCompactSeed,
} from '@/features/curriculum/data/library/compact-seed';
import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';

const eng = (item: CompactProblemInput): SampleProblemSeed => buildCompactSeed('english', item);

/**
 * English expansion: 17 units × 2 aspects (knowledge basic + thinking applied) = 34 problems
 * (bringing English from 17 -> 51 problems).
 */
export const ENGLISH_ASPECTS_SEED: readonly SampleProblemSeed[] = [
  // 1. eng_j1_be_vs_do
  eng({
    id: 'sample_eng_j1_be_vs_do_kb',
    unitId: 'eng_j1_be_vs_do',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'be動詞の疑問文の基本ルール',
    badge: '中1・ステップ図解',
    problemText: '次の文を疑問文に直しなさい。\nShe is a student.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'Does she is a student? と do を付けてしまった。',
    empathy: 'be動詞と一般動詞を混ぜちゃうの、中1の最初に誰もが通るポイントだよ！',
    gap: '文に be動詞（am / is / are）がすでにあるときは、**do を使わずに be動詞を前へ出すだけ** なんだ。',
    focus: [
      ['主役が be動詞か確認', 'am / is / are が見えていたら do / does は絶対に出番なしだよ。'],
      ['文頭を大文字・末尾を ? に', '主語と be動詞を入れ替えるだけで完成だよ。'],
    ],
    analogy: [
      '自分で扉を開けられる係員',
      'be動詞は自力で先頭に立てるリーダー。一般動詞は自分では前に出られないから助っ人（do）を呼ぶイメージだよ。',
    ],
    visual: {
      title: 'be動詞の疑問文を作る2ステップ',
      body: '「見つける → 前へ出す」だけで完了！',
      diagram: {
        kind: 'step_flow',
        caption: 'be動詞の疑問文の作り方',
        steps: [
          { title: '1. am/is/are を確認', detail: 'be動詞がある文には do を足さない' },
          { title: '2. 主語の前へ移動', detail: '大文字にして最後に ? を付ける' },
        ],
      },
    },
    textbook: [
      'be動詞の疑問文',
      'be動詞を含む文の疑問文は、be動詞を主語の前に移動させて作り、文末に疑問符を置く。',
      null,
    ],
    hint: [
      '文の中にある be動詞（is）に丸を付けてみよう。',
      'その語を主語 she のすぐ前へ移動して大文字で始めると、どんな英文になるかな？',
    ],
    miniHint: '例：「be動詞は自分で前に出られるから do は…」で説明してみよう',
    steps: ['is を主語 She の前に出す', 'Is she a student?'],
    finalAnswerTex: '\\text{Is she a student?}',
  }),
  eng({
    id: 'sample_eng_j1_be_vs_do_ta',
    unitId: 'eng_j1_be_vs_do',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'be動詞と一般動詞が「1つの文で同居NG」な理由',
    badge: '中1・比較表図解',
    problemText:
      '次の英文が文法的に誤っている理由を説明し、「ふだんサッカーをする」という意味で正しく直しなさい。\nI am play soccer.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「私は〜です」の意味だと思って I am をいつも先頭に書いてしまった。',
    empathy: '「I = am」ってセットで覚えちゃうから、つい前に出しちゃうよね！',
    gap: '英語の1つの文の **述語（V）の席は1つだけ**。普通は be動詞か一般動詞の **どちらか片方だけ** 置くんだ。',
    focus: [
      ['動作を表すときは一般動詞', 'play（する）があるなら、もう am はいらないよ。'],
      [
        '「今している」なら ing が必須',
        'もし am を残したいなら、動作を進行形に変える必要があるよ。',
      ],
    ],
    analogy: [
      '運転席は1つだけ',
      'be動詞も一般動詞も「動詞」という運転手。1台の車の運転席に2人同時に座ることはできないんだ。',
    ],
    visual: {
      title: '「状態」と「動作」の使い分け',
      body: '文の中心にしたい動詞を1つだけ選ぼう。',
      diagram: {
        kind: 'compare_table',
        caption: 'be動詞と一般動詞の役割比較',
        columns: ['表すこと', '代表例'],
        rows: [
          { label: 'be動詞', values: ['イコール（状態・場所）', 'I am happy.'] },
          { label: '一般動詞', values: ['動き・気持ち', 'I play tennis.'] },
        ],
      },
    },
    textbook: [
      '単文の動詞構成',
      '英語の基本文では述語動詞の枠に be動詞か一般動詞のいずれか一方を置く（進行形・受動態を除く）。',
      null,
    ],
    hint: [
      'この文には am と play の2つの動詞が並んでいることに注目しよう。',
      '「ふだんサッカーをする」と言いたいなら、どちらの動詞を残せば自然かな？',
    ],
    miniHint: '例：「ふつうの文には動詞を2つ並べないから…」で書いてみよう',
    steps: ['不要な am を取る（今している途中なら I am playing soccer.）', 'I play soccer.'],
    finalAnswerTex: '\\text{I play soccer.}',
  }),

  // 2. eng_j1_third_singular
  eng({
    id: 'sample_eng_j1_third_singular_kb',
    unitId: 'eng_j1_third_singular',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'Does を出したあと動詞の s を取る理由',
    badge: '中1・ステップ図解',
    problemText: '次の文を疑問文に直しなさい。\nHe likes music.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'Does he likes music? と s を残してしまった。',
    empathy: '三単現の s は「1つの文に1回だけ」と覚えておけばミスがゼロになるよ！',
    gap: '疑問文で先頭に **does を出した時点で、s のマークは does に引っ越し済み** だから、後ろの動詞は原形に戻すんだ。',
    focus: [
      ['主語が I/you 以外の単数1人・1つ', '現在の話なら一般動詞に s / es が付くよ。'],
      ['Does / doesn’t の後ろは原形', 's を2回付けると二重表示になってしまうよ。'],
    ],
    analogy: [
      '王冠（s）を助っ人に渡す',
      '一般動詞がかぶっていた「s」の王冠を、先頭の Does が受け取ってかぶってくれる。だから元の動詞はスッキリ原形になるよ。',
    ],
    visual: {
      title: '三単現の疑問文を作る2ステップ',
      body: 's が先頭の Does へ移動する動きを覚えよう。',
      diagram: {
        kind: 'step_flow',
        caption: 'Does への s の引っ越し',
        steps: [
          { title: '1. 先頭に Does を置く', detail: '主語が三人称単数の現在のとき' },
          { title: '2. 動詞を原形に戻す', detail: 'likes の s を外して ? を付ける' },
        ],
      },
    },
    textbook: [
      '三人称単数現在の疑問文',
      'Does ＋ 主語 ＋ 動詞の原形 ＋ 〜? の形にし、一般動詞に付いていた -s/-es は取り除く。',
      null,
    ],
    hint: [
      '先頭に置く助動詞は Do と Does のどちらになるかな？',
      'その助動詞を出したあと、後ろの likes は元の形に戻せるかな？',
    ],
    miniHint: '例：「s の印は Does に移ったから後ろは…」で書いてみよう',
    steps: ['先頭に Does を置く', 'likes を原形 like に戻す', 'Does he like music?'],
    finalAnswerTex: '\\text{Does he like music?}',
  }),
  eng({
    id: 'sample_eng_j1_third_singular_ta',
    unitId: 'eng_j1_third_singular',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'and でつないだ主語は複数！s が要らない判定',
    badge: '中1・比較表図解',
    problemText: '次の（　）に合う形を選びなさい。\nKen and Mike ( play / plays ) baseball.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '直前の Mike が1人だから plays を選んでしまった。',
    empathy: '直前の単語だけ見ちゃうと引っかかる、定番の主語チェック問題だよ！',
    gap: '主語が **「A and B」の2人組（＝ they と同じ複数）** のときは、三人称「単数」のルールは当てはまらないんだ。',
    focus: [
      [
        '主語を代名詞1語に置き換える',
        'Tom and Yuki → they、My sister → she のように変換してみよう。',
      ],
      ['he / she / it のときだけ s', 'they・we・I・you に置き換わるなら動詞は原形のままだよ。'],
    ],
    analogy: [
      '名札のかたまりを1つの箱で見る',
      '直前の1人の名前じゃなく、動詞の前全体を一括で指差しすると「あ、2人組＝they だ」と一瞬でわかるよ。',
    ],
    visual: {
      title: '代名詞に置き換える三単現判定',
      body: '「he/she/it になるか？」が唯一の判定基準だよ。',
      diagram: {
        kind: 'compare_table',
        caption: '主語のかたまりと三単現の s',
        columns: ['代名詞換算', '動詞の語尾'],
        rows: [
          { label: 'My brother', values: ['he（単数）', 's が必要'] },
          { label: 'Tom and Yuki', values: ['they（複数）', '原形のまま'] },
        ],
      },
    },
    textbook: [
      '三人称単数主語の判定',
      '等位接続詞 and で結ばれた主語は複数扱い（they 相当）となり、現在形の動詞に -s を付けない。',
      null,
    ],
    hint: [
      '「Ken and Mike」の2人をひとまとめにして代名詞に変えると何になるかな？',
      'それが複数なら、動詞には s を付けるべきか外すべきかな？',
    ],
    miniHint: '例：「主語は2人組で複数扱いだから…」で書いてみよう',
    steps: ['主語は2人組（they と同等の複数）', '原形 play を選ぶ'],
    finalAnswerTex: '\\text{play}',
  }),

  // 3. eng_j1_progressive
  eng({
    id: 'sample_eng_j1_progressive_kb',
    unitId: 'eng_j1_progressive',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '現在進行形「be + 〜ing」の作り方',
    badge: '中1・ステップ図解',
    problemText:
      '次の文を「今〜しているところです」の意味の文に書き換えなさい。\nThey run in the park.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'They running にして be動詞を落としたり、runing と n を1つにした。',
    empathy: '「be動詞」と「つづり（n を重ねる）」の2つを順番に確認すれば完璧だよ！',
    gap: '**現在**進行形は必ず **am / is / are ＋ 動詞の ing 形** の2点セットで、「1音節（またはアクセントのある）短母音＋子音字1文字」で終わる動詞は最後の子音を重ねるんだ。',
    focus: [
      ['主語に合う be動詞をセット', 'I→am、単数→is、you / 複数→are と使い分けるよ。'],
      [
        '短母音＋子音1文字は末尾を重ねる',
        '「1音節（またはアクセントのある）短母音＋子音1文字」で終わる動詞は末尾をダブルにするルールだよ（open / visit のようにアクセントが前にある語は重ねないよ）。',
      ],
    ],
    analogy: [
      'スナップ写真をパシャッと撮る表現',
      '「be動詞」がカメラの枠、「ing」が動いている瞬間。どちらか欠けると写真にならないイメージだよ。',
    ],
    visual: {
      title: '現在進行形を作る2ステップ',
      body: '「be動詞を追加 → ing のつづり確認」で完成！',
      diagram: {
        kind: 'step_flow',
        caption: '現在進行形の組み立て',
        steps: [
          { title: '1. 主語に合う be動詞', detail: '単数なら is、複数なら are を動詞の前に置く' },
          { title: '2. 動詞を ing 形へ', detail: 'swim 等は末尾の子音を重ねて ing' },
        ],
      },
    },
    textbook: [
      '現在進行形の語形変化',
      '主語＋be動詞（am/is/are）＋動詞の ing 形で進行中の動作を表す。run / swim / sit などは末尾の子音字を重ねる。',
      null,
    ],
    hint: [
      '主語 They に対応する be動詞は何を置けばいいかな？',
      '動詞 run に ing を付けるとき、最後の文字 n はどうなるか思い出せるかな？',
    ],
    miniHint: '例：「be動詞＋ing のセットにして、末尾の子音を…」で書いてみよう',
    steps: ['are ＋ running', 'They are running in the park.'],
    finalAnswerTex: '\\text{They are running in the park.}',
  }),
  eng({
    id: 'sample_eng_j1_progressive_ta',
    unitId: 'eng_j1_progressive',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '状態動詞を進行形にしない理由',
    badge: '中1・比較表図解',
    problemText:
      '次のうち、現在進行形として自然な英文はどちらですか？\n(A) She is reading a book.　(B) She is knowing him.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「今知っている最中」の意味だと思って (B) もOKだと思った。',
    empathy: '日本語の「〜している」に引っ張られる、英語で超大事な感覚だよ！',
    gap: '英語の進行形は **途中で始めたり止めたりできる「動作」だけ**。**知っている・好きなどの「状態動詞」は進行形にしない** んだ。',
    focus: [
      [
        '途中で「ストップ！」できるか試す',
        '「走る・食べる」は途中で止められる動作だけど、「好き・欲しい」は止められない状態だよ。',
      ],
      ['代表の状態動詞をチェック', 'know / like / have（持っている）はふつう現在形で表すよ。'],
    ],
    analogy: [
      'ON/OFFスイッチのある活動 vs ずっと灯る状態',
      '読書やジョギングは「今から開始・終了」ができる。でも「彼を知っている」は1秒ごとにON/OFFしないよね。',
    ],
    visual: {
      title: '動作動詞と状態動詞の比較',
      body: '「今すぐ開始・停止できるか？」で判定しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '進行形にできる動詞・できない動詞',
        columns: ['途中で止められるか', '進行形'],
        rows: [
          { label: '動作動詞 (play/run)', values: ['止められる', '○（OK）'] },
          { label: '状態動詞 (like/want)', values: ['止められない（状態）', '×（現在形を使う）'] },
        ],
      },
    },
    textbook: [
      '状態動詞と進行形',
      'know, like, love, want など一定期間継続する状態を表す動詞は、原則として進行形にはしない。',
      null,
    ],
    hint: [
      'read と know のうち、「はい、今から3分だけやって止めてね」と言えるのはどっちかな？',
      '動作を表している文は (A) と (B) のどちらかな？',
    ],
    miniHint: '例：「状態動詞は途中で止められないから進行形に…」で書いてみよう',
    steps: ['read は動作動詞で進行形可', 'know は状態動詞のため不自然（She knows him.）'],
    finalAnswerTex: '\\text{(A)}',
  }),

  // 4. eng_j1_past_tense
  eng({
    id: 'sample_eng_j1_past_tense_kb',
    unitId: 'eng_j1_past_tense',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '不規則動詞の過去形と疑問文（Did）',
    badge: '中1・ステップ図解',
    problemText: '次の文を疑問文に直しなさい。\nHe went to Kyoto yesterday.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'Did he went と過去形のまま残してしまった。',
    empathy: '過去形でも Does とまったく同じ！「Did を出したら動詞は原形」だよ。',
    gap: '先頭の **Did がすでに過去を表している** から、後ろの **過去形の動詞は原形に戻す** んだ。',
    focus: [
      ['過去の合図は文頭の Did', '後ろの動詞も過去形のままにすると過去が二重になってしまうよ。'],
      ['不規則動詞のペアを戻せるように', 'see ↔ saw、eat ↔ ate、buy ↔ bought はセットで覚えよう。'],
    ],
    analogy: [
      'タイムマシンのボタンを押す役目',
      '文頭の Did が「昔の話だよ！」と全員に知らせてくれるから、動詞まで過去形に着替える必要はないよ。',
    ],
    visual: {
      title: '一般動詞の過去疑問文2ステップ',
      body: '「Did を先頭 → 動詞を原形に戻す」だけ！',
      diagram: {
        kind: 'step_flow',
        caption: '過去疑問文の組み立て',
        steps: [
          { title: '1. 先頭に Did を置く', detail: '主語が何人でも過去はすべて Did' },
          { title: '2. 過去形を原形に戻す', detail: '不規則動詞（ate → eat など）も原形に' },
        ],
      },
    },
    textbook: [
      '一般動詞の過去の疑問文',
      'Did ＋ 主語 ＋ 動詞の原形 ＋ 〜? の形にし、主語による形の違い（三単現など）はない。',
      null,
    ],
    hint: [
      'went の元の形（原形）は何という単語だったかな？',
      '先頭に Did を置いてその原形と並べるとどんな疑問文になるかな？',
    ],
    miniHint: '例：「Did が過去を表すから動詞を原形に…」で書いてみよう',
    steps: ['先頭に Did、went を go に戻す', 'Did he go to Kyoto yesterday?'],
    finalAnswerTex: '\\text{Did he go to Kyoto yesterday?}',
  }),
  eng({
    id: 'sample_eng_j1_past_tense_ta',
    unitId: 'eng_j1_past_tense',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'last night があるのに be動詞か Did か迷うとき',
    badge: '中1・比較表図解',
    problemText: '次の文を否定文に直しなさい。\nThey were busy last week.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'They didn’t were busy としてしまった。',
    empathy: '過去になると全部 Did を付けたくなっちゃうよね！まず動詞の種類だけ見よう。',
    gap: 'were は **be動詞（are の過去形）** なので、**did は使わずに were の直後に not を置くだけ** なんだ。',
    focus: [
      [
        'was / were を見つけたら be動詞',
        '現在と同じで、否定は後ろに not、疑問は前へ出すルールだよ。',
      ],
      ['一般動詞の過去だけ did', 'busy（忙しい）は形容詞なので、動詞は were 1つだけだよ。'],
    ],
    analogy: [
      '過去の制服に着替えた同じリーダー',
      'are が過去用の「were」に着替えただけ。自分で not を持てるリーダーの性格は変わらないよ。',
    ],
    visual: {
      title: '過去の否定文：be動詞 vs 一般動詞',
      body: '「were があるか」を一瞬で見よう。',
      diagram: {
        kind: 'compare_table',
        caption: '過去形の否定の作り方',
        columns: ['使う語', '後ろの形'],
        rows: [
          { label: 'be動詞 (was/were)', values: ['was/were + not', '形容詞・名詞など'] },
          { label: '一般動詞', values: ['did not (didn’t)', '動詞の原形'] },
        ],
      },
    },
    textbook: [
      'be動詞の過去否定文',
      'was / were の直後に not を置く（短縮形 wasn’t / weren’t）。didn’t は用いない。',
      null,
    ],
    hint: [
      'この文の動詞 were は be動詞と一般動詞のどちらかな？',
      'be動詞の否定文はどの位置に not を入れるか確認してみよう。',
    ],
    miniHint: '例：「were は be動詞だから didn’t は使わず…」で書いてみよう',
    steps: ['were の直後に not を置く', 'They were not busy last week.'],
    finalAnswerTex: '\\text{They were not (weren’t) busy last week.}',
  }),

  // 5. eng_j2_future
  eng({
    id: 'sample_eng_j2_future_kb',
    unitId: 'eng_j2_future',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'be going to の後ろは必ず動詞の原形',
    badge: '中2・ステップ図解',
    problemText:
      '次の文を「彼女は明日テニスをする予定です」の意味にしなさい。\nShe is going ( play / to play ) tennis tomorrow.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'to を飛ばしたり、plays にしてしまった。',
    empathy: '決まったセットの塊で覚えると、語順も語尾もブレなくなるよ！',
    gap: '予定を表す未来表現は **be going to ＋ 動詞の原形** の4点セットで使うんだ。',
    focus: [
      ['to を絶対に落とさない', 'going と動詞の間には必ず to が必要だよ。'],
      ['to の直後は原形', '主語が She でも、to の後ろは三単現の s も過去形も付かないよ。'],
    ],
    analogy: [
      '「〜しに行くところ」のレール',
      'is going（向かっている）→ to（目的地へ）→ play（する）。レールが1本につながったイメージだよ。',
    ],
    visual: {
      title: 'be going to の語順チェック',
      body: '「主語 → be動詞 → going to → 原形」の順だよ。',
      diagram: {
        kind: 'step_flow',
        caption: 'be going to の組み立て',
        steps: [
          { title: '1. 主語＋be動詞', detail: 'She なら is を置く' },
          { title: '2. going to を続ける', detail: 'to の抜けがないか確認' },
          { title: '3. 動詞の原形を置く', detail: 's や ed の付かない元の形' },
        ],
      },
    },
    textbook: [
      'be going to の未来表現',
      '主語＋be動詞＋going to＋動詞の原形で、すでにある予定や確実視される未来を表す。',
      null,
    ],
    hint: [
      'going のすぐ後ろに何が抜けやすいか見てみよう。',
      'その後ろに続く動詞は原形で良さそうかな？',
    ],
    miniHint: '例：「be going to の直後は動詞の…」で書いてみよう',
    steps: ['be going to ＋ 動詞の原形', 'to play を選ぶ'],
    finalAnswerTex: '\\text{to play}',
  }),
  eng({
    id: 'sample_eng_j2_future_ta',
    unitId: 'eng_j2_future',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'will と be going to のニュアンスの違い',
    badge: '中2・比較表図解',
    problemText:
      '電話が鳴った瞬間に「私が出るよ！」と言うとき、より自然な表現は will と be going to のどちらですか？',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'どちらも「〜するつもり」だからまったく同じだと思っていた。',
    empathy: 'ネイティブがどう使い分けているか分かると、英語がグッと生き生きしてくるよ！',
    gap: 'その場でパッと決めた意志には **will**、前から立てていた計画には **be going to** が自然なんだ。',
    focus: [
      ['その場の思いつき・反応 → will', '「あ、手伝うよ！」「出るよ！」は事前の予定ではないよね。'],
      [
        '前から決まっていた予定 → be going to',
        '「来週旅行する予定」のようにすでに準備があるときに使うよ。',
      ],
    ],
    analogy: [
      '反射神経 vs カレンダーの予定',
      '電話が鳴って反射的に手を挙げるのが will、カレンダーに最初から書き込んであるのが be going to だよ。',
    ],
    visual: {
      title: 'will と be going to の使い分け',
      body: '「いつ決めたか？」で見分けるのがコツ！',
      diagram: {
        kind: 'compare_table',
        caption: '2つの未来表現のニュアンス',
        columns: ['決めたタイミング', '向いている場面'],
        rows: [
          { label: 'will', values: ['今その瞬間', 'その場の決断・申し出'] },
          { label: 'be going to', values: ['前から予定済', '旅行計画・明らかな兆し'] },
        ],
      },
    },
    textbook: [
      'will と be going to の違い',
      'will は発話時の意志や単純未来、be going to は事前の意図・計画や現在の状況からの予測を表す。',
      null,
    ],
    hint: [
      '電話が鳴って「出るよ！」と決めたのは、昨日から予定していたことかな、それとも今この瞬間かな？',
      '今その場の決断に合う表現はどっちかな？',
    ],
    miniHint: '例：「今その場で決めた意志には…を使う」で書いてみよう',
    steps: ['発話時の即座の意志には will が自然（I’ll get it.）'],
    finalAnswerTex: '\\text{will}',
  }),

  // 6. eng_j2_infinitive
  eng({
    id: 'sample_eng_j2_infinitive_kb',
    unitId: 'eng_j2_infinitive',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'to 不定詞の「3つの用法」を見抜く合図',
    badge: '中2・比較表図解',
    problemText: '次の文の to read はどの用法ですか？\nI went to the library to read books.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「本を読むこと」と無理やり名詞的に訳してしまった。',
    empathy: '日本語訳を3つあてはめて「どの単語を飾っているか」を見ると一発だよ！',
    gap: 'to 不定詞は **「名詞的（こと）」「形容詞的（ための）」「副詞的（ために／して）」** の3つを、文の中での働きから見分けられるんだ。',
    focus: [
      [
        '文の骨組みから独立しているか',
        'to の手前の文だけで成り立つか試してみよう（理由・目的を足しているだけのこともあるよ）。',
      ],
      ['3つの訳をテスト', 'こと（名詞）・ための（形容詞）・ために（副詞）を当てて確認しよう。'],
    ],
    analogy: [
      '「なんで行ったの？」への答えカード',
      '駅へ走った（骨格）＋ 何しに？（バスに乗る**ため**に）。動詞の動きの目的を説明するカードが副詞的用法だよ。',
    ],
    visual: {
      title: 'to 不定詞の3用法チェック表',
      body: '「訳し方」と「かかり先」をセットで覚えよう。',
      diagram: {
        kind: 'compare_table',
        caption: '不定詞の3用法の見分け方',
        columns: ['代表的な訳', 'よく来る位置'],
        rows: [
          { label: '名詞的', values: ['〜すること', '主語や want/like の後ろ'] },
          { label: '形容詞的', values: ['〜するための', '名詞のすぐ後ろ'] },
          { label: '副詞的', values: ['〜するために／して', '文が完結した後の目的・原因'] },
        ],
      },
    },
    textbook: [
      'to 不定詞の3用法と目的の副詞的用法',
      '動詞の後ろに置かれて「〜するために」と動作の目的を表す to＋動詞の原形は副詞的用法である。',
      null,
    ],
    hint: [
      '「I went to the library.」だけで文として成り立つか確認しよう。',
      '後ろの to read books は「こと」「ための」「ために」のどれで訳すと自然かな？',
    ],
    miniHint: '例：「行った目的（〜するために）を説明しているから…」で書いてみよう',
    steps: ['「本を読むために図書館へ行った」で動詞 went の目的を説明', '副詞的用法'],
    finalAnswerTex: '\\text{副詞的用法（目的）}',
  }),
  eng({
    id: 'sample_eng_j2_infinitive_ta',
    unitId: 'eng_j2_infinitive',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'something＋形容詞＋to不定詞の語順が逆っぽくなる理由',
    badge: '中2・ステップ図解',
    problemText: '「何か冷たい飲み物」を英語の語順に並べ替えなさい（cold, to drink, something）。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'cold something to drink と日本語の語順どおりに並べてしまった。',
    empathy: '形容詞と不定詞の両方が -thing を飾るとき、テストで超よく狙われる語順だよ！',
    gap: '**something / anything の仲間は、形容詞も to 不定詞も「後ろ」から飾る** から、**something → 形容詞 → to 不定詞** の順になるんだ。',
    focus: [
      ['-thing は形容詞を後ろに置く', 'ふつうは cold water だけど、something は必ず後ろへ回すよ。'],
      [
        'to 不定詞は一番後ろのまとめ役',
        '短い1語の形容詞を先に置き、長い to 不定詞の塊を末尾へ逃がす英語のリズムだよ。',
      ],
    ],
    analogy: [
      '軽い荷物を前、長い荷物を後ろ',
      '中心（something）のすぐ隣に短い形容詞（hot）を置いて、長い説明（to eat）を最後尾に回すと聞き取りやすいんだ。',
    ],
    visual: {
      title: 'something の語順3ステップ',
      body: '「中心 → 1語の形容詞 → to 不定詞」を順番に置こう。',
      diagram: {
        kind: 'step_flow',
        caption: '-thing ＋ 形容詞 ＋ 不定詞',
        steps: [
          { title: '1. something を先頭へ', detail: '-thing 系は後ろから飾られる特別ルール' },
          { title: '2. 1語の形容詞', detail: 'hot / interesting / sweet など' },
          { title: '3. to 不定詞を最後へ', detail: 'to eat / to read などの説明句' },
        ],
      },
    },
    textbook: [
      '不定代名詞の後置修飾',
      'something / anything / nothing などは、形容詞および不定詞の形容詞的用法のいずれも直後に置く。',
      null,
    ],
    hint: [
      '3つの語の中でいちばん最初に置く中心の名詞（代名詞）はどれかな？',
      '次に短い形容詞、最後に to のついた句を並べるとどうなるかな？',
    ],
    miniHint: '例：「something は形容詞も不定詞も後ろから…」で書いてみよう',
    steps: ['something ＋ cold ＋ to drink'],
    finalAnswerTex: '\\text{something cold to drink}',
  }),

  // 7. eng_j2_gerund
  eng({
    id: 'sample_eng_j2_gerund_kb',
    unitId: 'eng_j2_gerund',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '前置詞の後ろには必ず動名詞（ing）',
    badge: '中2・ステップ図解',
    problemText: '次の（　）に合う形を選びなさい。\nThank you for ( help / helping ) me.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'for の後ろに原形や to help を置いてしまった。',
    empathy: '前置詞（for / in / at / about など）の直後は「ing の指定席」って覚えると最強だよ！',
    gap: '前置詞の後ろは **名詞（こと）しか置けない** ので、動詞を入れたいときは必ず **動名詞（〜ing）** に変身させるんだ。',
    focus: [
      [
        'for / in / of / about を見つけたら要注意',
        'これらの直後は原形でも to 不定詞でもなく ing だよ。',
      ],
      ['「Thank you for 〜ing」は丸ごと口ぐせに', '日常会話でも頻出の鉄板フレーズだよ。'],
    ],
    analogy: [
      '「名詞専用レーン」の入場パス',
      '前置詞の後ろは名詞しか通れないゲート。動詞に「ing」という通行証を貼って名詞に変身させて通すよ。',
    ],
    visual: {
      title: '前置詞＋動詞の処理2ステップ',
      body: '「前置詞に丸 → 動詞に ing」で100%正解！',
      diagram: {
        kind: 'step_flow',
        caption: '前置詞の後ろの動詞変化',
        steps: [
          { title: '1. 前置詞を見つける', detail: 'for / in / at / of / without など' },
          { title: '2. 動詞を ing 形に', detail: '名詞の働きにしてつなげる' },
        ],
      },
    },
    textbook: [
      '前置詞の目的語としての動名詞',
      '前置詞の直後には名詞相当語句を置くため、動詞が来る場合は動名詞（-ing）を用い、to 不定詞は置かない。',
      null,
    ],
    hint: [
      '空欄のすぐ前にある単語 for は何という品詞かな？',
      'その直後に動詞を置きたいとき、どの形に変身させるルールだったかな？',
    ],
    miniHint: '例：「前置詞の後ろは名詞しか置けないから…」で書いてみよう',
    steps: ['for は前置詞なので動名詞 helping を選ぶ'],
    finalAnswerTex: '\\text{helping}',
  }),
  eng({
    id: 'sample_eng_j2_gerund_ta',
    unitId: 'eng_j2_gerund',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'stop to talk と stop talking で意味が激変する理由',
    badge: '中2・比較表図解',
    problemText:
      '「雨が降ってきたので歩くのをやめた」には stop to walk と stop walking のどちらを使いますか？',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'どちらも「歩くのをやめる」だと思って to walk を選んでしまった。',
    empathy: '高校入試でも大人気！意味が真逆になるおもしろいペアだよ。',
    gap: '**stop ＋ 〜ing は「していた動作をやめる」**、**stop ＋ to〜 は「〜するために立ち止まる」** で、矢印の向きが逆なんだ。',
    focus: [
      ['〜ing は「これまでの行為」', '今までやっていたことをストップするときは動名詞を使うよ。'],
      ['to〜 は「これからの目的」', '別のことをするために今の動きを止めて立ち止まるイメージだよ。'],
    ],
    analogy: [
      '再生ボタンを止める vs 次の曲へ進むために止まる',
      'ing は今流れている動作の停止、to はこの先したい動作（目的）の合図だよ。',
    ],
    visual: {
      title: 'stop の後ろで変わる意味',
      body: '「今やっていたこと」か「これからすること」か見よう。',
      diagram: {
        kind: 'compare_table',
        caption: 'stop ＋ ing vs stop ＋ to 原形',
        columns: ['意味', '時間の向き'],
        rows: [
          { label: 'stop ~ing', values: ['〜するのをやめる', '今していた動作'] },
          { label: 'stop to ~', values: ['〜するために止まる', 'これからの目的'] },
        ],
      },
    },
    textbook: [
      'stop の目的語と副詞的不定詞',
      'stop の目的語に動名詞を取ると動作の中断を表し、to 不定詞が続くと目的を表す副詞的用法となる。',
      null,
    ],
    hint: [
      '「歩くのをやめた」は、今していた動作を中断した意味かな、それともこれから歩くために立ち止まった意味かな？',
      '中断の意味に合うのはどちらの形かな？',
    ],
    miniHint: '例：「していたことをやめるのは ing、これからするのは…」で書いてみよう',
    steps: ['今までしていた歩行をやめた意味なので動名詞を使う', 'stop walking'],
    finalAnswerTex: '\\text{stop walking}',
  }),

  // 8. eng_j2_comparison
  eng({
    id: 'sample_eng_j2_comparison_kb',
    unitId: 'eng_j2_comparison',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'as 〜 as の中は原級！er を付けない',
    badge: '中2・ステップ図解',
    problemText: '次の（　）に合う形を選びなさい。\nKen is as ( tall / taller ) as Mike.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '比べている文だと思って taller を入れてしまった。',
    empathy: '「比べる＝er」の思い込み、すごくわかる！でも as〜as は「同じくらい」だよ。',
    gap: '**as ＋ 元の形（原級） ＋ as** で「同じくらい〜」を表すから、er も est も付けないんだ。',
    focus: [
      [
        '前後を同じ as でサンドイッチ',
        '同じ高さであることを表すから、形もそのままの原級を使うよ。',
      ],
      ['「同じくらいじゃない」は not as〜as', '否定形も中は原級のままで OK だよ。'],
    ],
    analogy: [
      '天秤がつり合っているときは普通の重さ',
      '差をつけるなら「より（er）」「一番（est）」。同じなら余計な飾りのいらない「原級」だよ。',
    ],
    visual: {
      title: '比較3パターンの形チェック',
      body: '「同じ＝原級」「2つで差＝er」「3つ以上＝est」の3つ！',
      diagram: {
        kind: 'step_flow',
        caption: 'as 〜 as の作り方',
        steps: [
          { title: '1. 同じくらいか確認', detail: 'as ... as の形なら差はない' },
          { title: '2. 中は元の形（原級）', detail: 'er や more / est は一切付けない' },
        ],
      },
    },
    textbook: [
      '同等比較（as + 原級 + as）',
      '2つの対象が同程度であることを示す場合は、as と as の間に形容詞・副詞の原級を置く。',
      null,
    ],
    hint: [
      'as 〜 as は「より大きい」と「同じくらい」のどちらの意味かな？',
      '差をつけないとき、中の形容詞は元の形かな、それとも er 付きかな？',
    ],
    miniHint: '例：「as と as の間は同じくらいだから…」で書いてみよう',
    steps: ['as ＋ 原級 ＋ as なので tall を選ぶ'],
    finalAnswerTex: '\\text{tall}',
  }),
  eng({
    id: 'sample_eng_j2_comparison_ta',
    unitId: 'eng_j2_comparison',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '最上級の in と of の使い分けルール',
    badge: '中2・比較表図解',
    problemText: '次の（　）に in か of を入れなさい。\nHe is the fastest runner (   ) the three.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「〜の中で」は全部 in だと思って in を選んでしまった。',
    empathy: '両方とも日本語だと「〜の中で」になるから、英語ならではの切り分けを知れば一発だよ！',
    gap: '**in は「場所・グループ（単数）」**、**of は「数・all・複数（同種どうし）」** の前に置くのがルールなんだ。',
    focus: [
      [
        'in ＋ 範囲・場所（単数）',
        'in my class / in Japan のように1つの枠や場所を示すときに使うよ。',
      ],
      [
        'of ＋ 数・all（複数）',
        'of the three / of all のように「その中の1人」と並べて比べるときに使うよ。',
      ],
    ],
    analogy: [
      '「部屋の中」か「3人のうち」か',
      '「箱（場所）」なら in、「みんな（複数）」を数えるなら of とイメージすると一瞬で選べるよ。',
    ],
    visual: {
      title: '最上級での in と of 比較',
      body: '「場所・1つの枠」か「数・複数」か見よう。',
      diagram: {
        kind: 'compare_table',
        caption: '最上級＋範囲の前置詞',
        columns: ['後ろに来る語', '代表例'],
        rows: [
          { label: 'in', values: ['場所・組織（単数）', 'in my class / in Japan'] },
          { label: 'of', values: ['数・all（複数）', 'of the three / of all'] },
        ],
      },
    },
    textbook: [
      '最上級における in と of の選択',
      '比較範囲が単数の場所・集合なら in、数詞や all などの複数要素なら of を用いる。',
      null,
    ],
    hint: [
      '空欄の後ろにある「the three」は場所・組織かな、それとも具体的な人数・数かな？',
      '数や複数を後ろに置くときの前置詞は in と of のどちらかな？',
    ],
    miniHint: '例：「場所やクラスは in、数字や all は…」で書いてみよう',
    steps: ['the three は数（複数要素）なので of を選ぶ'],
    finalAnswerTex: '\\text{of}',
  }),

  // 9. eng_j3_passive
  eng({
    id: 'sample_eng_j3_passive_kb',
    unitId: 'eng_j3_passive',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '受動態「be + 過去分詞」の時制チェック',
    badge: '中3・ステップ図解',
    problemText:
      '次の文を「この橋は去年建てられました」という意味にしなさい。\nThis bridge (   ) built last year.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'is built と現在形にしてしまったり、was を抜かした。',
    empathy: '「built」だけ見て安心しがちだけど、**時制は前の be動詞が担当** しているよ！',
    gap: '受動態は **be動詞（時制） ＋ 過去分詞（受け身）**。時の言葉に合わせて **be動詞を現在形か過去形に切り替える** んだ。',
    focus: [
      [
        '主語の単数/複数と時制を確認',
        'This bridge（単数）＋ last year（過去）→ 選べる be動詞は1つだよ。',
      ],
      ['過去分詞はずっと同じ形', '現在でも過去でも built は変化しないよ。'],
    ],
    analogy: [
      '役割分担した2人のチーム',
      'be動詞が「いつ（現在/過去）」を知らせる時計係、過去分詞が「〜された」を表す意味係だよ。',
    ],
    visual: {
      title: '受動態の be動詞を決める2ステップ',
      body: '「主語の数」と「時の言葉」を両方見よう。',
      diagram: {
        kind: 'step_flow',
        caption: '受動態の時制合わせ',
        steps: [
          { title: '1. 単数か複数か', detail: 'This bridge は単数扱い' },
          { title: '2. いつの話か', detail: 'last year があるので過去形の be動詞' },
        ],
      },
    },
    textbook: [
      '受動態の過去形',
      '過去の受け身は was / were ＋ 過去分詞で表す。行為者を示す場合は後ろに by〜 を添える。',
      null,
    ],
    hint: [
      '文末の last year から、いつの話か確かめよう。',
      '主語 This bridge は単数なので、過去の be動詞は was と were のどちらかな？',
    ],
    miniHint: '例：「受動態の時制は be動詞で変えるから…」で書いてみよう',
    steps: ['単数かつ過去（last year）なので was を入れる'],
    finalAnswerTex: '\\text{was}',
  }),
  eng({
    id: 'sample_eng_j3_passive_ta',
    unitId: 'eng_j3_passive',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'by を省く受動態と「能動との意味逆転」注意',
    badge: '中3・比較表図解',
    problemText:
      '「この部屋は毎日掃除されます」を英語にするとき、This room cleans every day. ではダメな理由を説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '「〜される」のに be動詞を入れ忘れてしまった。',
    empathy:
      'be動詞が1語抜けるだけで「部屋が勝手に掃除している」というおもしろい意味になっちゃうよ！',
    gap: '主語（This room）が動作を **「する側」ではなく「される側」** なので、必ず **be動詞＋過去分詞** の受け身にする必要があるんだ。',
    focus: [
      ['主語が「する」か「される」か確認', '部屋は掃除を「する」のではなく「される」立場だよね。'],
      [
        '行為者が誰でもいいときは by なし',
        '「誰が」が重要じゃない文は by people などを書かなくて OK だよ。',
      ],
    ],
    analogy: [
      '主語が矢印の「発射側」か「命中側」か',
      '矢を放つ人が主語なら能動態。矢を受ける的（部屋）が主語に来たら、受け身のマーク（be＋過去分詞）を忘れずに！',
    ],
    visual: {
      title: '能動態と受動態の主語の関係',
      body: '「主語は動作をされる側か？」を必ず確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '能動態 vs 受動態の主語',
        columns: ['主語の立場', '動詞の形'],
        rows: [
          { label: '能動態', values: ['動作をする側', 'cleans（そのまま）'] },
          { label: '受動態', values: ['動作をされる側', 'be + cleaned'] },
        ],
      },
    },
    textbook: [
      '受動態の必然性と by の省略',
      '主語が動作の対象である場合は受動態を用いる。行為者が一般の人々や不明・自明であるときは by〜 を省く。',
      null,
    ],
    hint: [
      'This room は掃除を「する側」かな、それとも「される側」かな？',
      '受け身にするために clean の前後に何が必要になるかな？',
    ],
    miniHint: '例：「部屋は掃除される側だから be動詞＋…」で書いてみよう',
    steps: ['部屋が主語で動作される側なので This room is cleaned every day. とする'],
    finalAnswerTex: '\\text{This room is cleaned every day.}',
  }),

  // 10. eng_j3_present_perfect
  eng({
    id: 'sample_eng_j3_present_perfect_kb',
    unitId: 'eng_j3_present_perfect',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '現在完了形の「継続」で since と for を使い分け',
    badge: '中3・比較表図解',
    problemText: '次の（　）に since か for を入れなさい。\nI have lived here (   ) five years.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「〜の間」と「〜から」が入れ替わって迷った。',
    empathy: '後ろに来るのが **「期間の合計」か「スタート時点」か** で一瞬で見抜けるよ！',
    gap: '**for ＋ 期間の長さ（5年間）**、**since ＋ 開始時点（2020年・子どもの頃から）** のペアで使うんだ。',
    focus: [
      [
        'for は「どれくらいの長さ？」',
        'two hours / three days / five years のような長さの数字と相性抜群だよ。',
      ],
      ['since は「いつから始まった？」', 'last week / 2021 / I was ten のような一点と組むよ。'],
    ],
    analogy: [
      'タイマーの「時間」かカレンダーの「開始日」か',
      'ストップウォッチの経過時間（5年分）が for、カレンダーに丸を付けたスタート日（2021年）が since だよ。',
    ],
    visual: {
      title: 'for と since の使い分け',
      body: '「長さ」か「出発点」かを表で整理しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '現在完了（継続）のキーワード',
        columns: ['後ろの形', '意味'],
        rows: [
          { label: 'for', values: ['期間の長さ（例: 3 days）', '〜の間ずっと'] },
          { label: 'since', values: ['開始時点（例: last year）', '〜からずっと'] },
        ],
      },
    },
    textbook: [
      '現在完了形・継続用法の for / since',
      'for は継続した期間の長さ、since は継続が始まった時点を後ろに導く。',
      null,
    ],
    hint: [
      'five years は「いつ始まったかという一点」かな、それとも「続いた長さ」かな？',
      '長さの前に置く前置詞はどちらかな？',
    ],
    miniHint: '例：「for は期間の長さ、since は始まった…」で書いてみよう',
    steps: ['five years は期間の長さなので for を選ぶ'],
    finalAnswerTex: '\\text{for}',
  }),
  eng({
    id: 'sample_eng_j3_present_perfect_ta',
    unitId: 'eng_j3_present_perfect',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '現在完了で yesterday を使えない理由',
    badge: '中3・比較表図解',
    problemText:
      '次の英文が文法的に誤っている理由を説明して直しなさい。\nI have visited Nara yesterday.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「昨日行ったことがある」でも良さそうに思えてしまった。',
    empathy: 'ここ、現在完了の「核心」をつく超良問だよ！',
    gap: '現在完了は **「今につながっている」表現** だから、yesterday のように **「今と切り離された過去の一点」とは一緒に使えない** んだ。',
    focus: [
      [
        'yesterday / ago / last 〜 は過去形専用',
        'はっきり過去の時点を名指ししたときは、素直に過去形を使うよ。',
      ],
      [
        '現在完了は「今どうか」が主役',
        'have の形が入っている通り、今の状態や経験とつながる表現だよ。',
      ],
    ],
    analogy: [
      '今につながった橋 vs 終わった日記の1ページ',
      '現在完了は「過去から今までの橋」。yesterday は「昨日で閉じた日記のページ」だから、1つの文で同時に使えないんだ。',
    ],
    visual: {
      title: '現在完了と過去形の組み合わせチェック',
      body: '「過去の一点の言葉があるか？」を真っ先に確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '使える時の言葉の比較',
        columns: ['視点', '一緒に使う語句'],
        rows: [
          { label: '過去形', values: ['過去の一点（切断）', 'yesterday / last week / ago'] },
          { label: '現在完了形', values: ['今とのつながり', 'since / for / already / ever'] },
        ],
      },
    },
    textbook: [
      '現在完了形と明確な過去時制語の共起制限',
      'yesterday, last 〜, 〜 ago, When ...? など過去の特定時点を示す語句とは現在完了形を用いず、過去形を使用する（※ただし起点を示す since 〜 ago の形を除く）。',
      null,
    ],
    hint: [
      '文末の yesterday は「今につながっている期間」かな、それとも「はっきり終わった過去の一点」かな？',
      'yesterday を残すなら、動詞部分をどの時制に直せば自然かな？',
    ],
    miniHint: '例：「現在完了は今とつながるから yesterday みたいな…」で書いてみよう',
    steps: ['yesterday は明確な過去の一点なので過去形を使う', 'I visited Nara yesterday.'],
    finalAnswerTex: '\\text{I visited Nara yesterday.}',
  }),

  // 11. eng_j3_participle
  eng({
    id: 'sample_eng_j3_participle_kb',
    unitId: 'eng_j3_participle',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '現在分詞（ing）と過去分詞（p.p.）の「する／される」判定',
    badge: '中3・比較表図解',
    problemText:
      '「ケンによって書かれた手紙」で正しい形を選びなさい。\na letter ( writing / written ) by Ken',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'by を見落として ing の方を選んでしまった。',
    empathy: '飾られる名詞（a letter）に「自分で書くの？書かれるの？」と聞くだけで一発だよ！',
    gap: '名詞が動作を **「する側」なら現在分詞（〜ing）**、**「される側」なら過去分詞** を使うんだ。',
    focus: [
      ['名詞と分詞の主語関係を見る', '手紙は自分でペンを持たず、ケンによって「書かれる側」だよ。'],
      [
        'by 〜 が後ろにあれば受け身の強い合図',
        '「誰々によって〜された」ときたら過去分詞の確率大だよ。',
      ],
    ],
    analogy: [
      'モノにインタビューしてみる',
      '「手紙さん、あなたは自分で書いてるの？それとも書かれるの？」と聞けばすぐに見抜けるよね。',
    ],
    visual: {
      title: '分詞の後置修飾チェック',
      body: '「名詞がするか・されるか」で1秒判定！',
      diagram: {
        kind: 'compare_table',
        caption: '現在分詞 vs 過去分詞の選び方',
        columns: ['名詞との関係', '例'],
        rows: [
          { label: '現在分詞 (~ing)', values: ['〜している（能動）', 'a boy running fast'] },
          { label: '過去分詞 (p.p.)', values: ['〜された（受動）', 'a book read by many people'] },
        ],
      },
    },
    textbook: [
      '分詞による後置修飾',
      '分詞が他の語句を伴う場合、名詞の直後に置き、能動関係なら現在分詞、受動関係なら過去分詞を用いる。',
      null,
    ],
    hint: [
      '飾られている名詞 a letter は、動作を「する側」かな、「される側」かな？',
      '「〜された」の意味に合うのは writing と written のどちらかな？',
    ],
    miniHint: '例：「手紙は書かれる側だから過去分詞の…」で書いてみよう',
    steps: ['手紙は書かれる側（受動関係）なので過去分詞 written'],
    finalAnswerTex: '\\text{written}',
  }),
  eng({
    id: 'sample_eng_j3_participle_ta',
    unitId: 'eng_j3_participle',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '分詞1語なら「前」、2語以上なら「後ろ」の語順',
    badge: '中3・ステップ図解',
    problemText:
      '「眠っている赤ちゃん」と「ベッドで眠っている赤ちゃん」で、sleeping を置く位置の違いを説明しなさい。',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '両方とも名詞の前に全部入れてしまった。',
    empathy: '英語が嫌うのは「名詞にたどり着く前が長すぎること」なんだよ！',
    gap: '修飾する分詞が **1語だけなら名詞の前**、**場所などを伴って2語以上になったら名詞の後ろ** に回すルールなんだ。',
    focus: [
      [
        '英語は結論（名詞）を早く聞きたい',
        'a sleeping baby はすぐ baby に着くけど、長くなると聞きづらいよ。',
      ],
      [
        '後ろに逃がしても意味は同じ',
        'a baby + (sleeping on the bed) のようにあとで詳しく説明するよ。',
      ],
    ],
    analogy: [
      'タイトルは短く、詳しい説明はあとがきへ',
      '1語のラベルなら名前に貼れるけど、長い文章のラベルは後ろにまとめてぶら下げるイメージだよ。',
    ],
    visual: {
      title: '分詞の位置を決める2ステップ',
      body: '「語数を数える」だけで位置が確定するよ。',
      diagram: {
        kind: 'step_flow',
        caption: '前置修飾と後置修飾のルール',
        steps: [
          { title: '1. 1語だけなら前', detail: 'a sleeping baby のように直前へ置く' },
          { title: '2. 2語以上なら後ろ', detail: 'a baby sleeping on the bed と後ろへ' },
        ],
      },
    },
    textbook: [
      '分詞の前置修飾と後置修飾',
      '分詞単独で修飾するときは名詞の前、他の語句を伴う分詞句で修飾するときは名詞の直後に置く。',
      null,
    ],
    hint: [
      '「眠っている」だけと「ベッドで眠っている」で、分詞のかたまりが1語か2語以上か数えよう。',
      '2語以上になったとき、名詞 baby の前と後ろのどちらに置くと自然かな？',
    ],
    miniHint: '例：「1語なら前、2語以上の長い説明なら…」で書いてみよう',
    steps: ['1語：a sleeping baby（前）', '2語以上：a baby sleeping on the bed（後ろ）'],
    finalAnswerTex: '\\text{1語は前・2語以上は後ろ}',
  }),

  // 12. eng_j3_relative_pronoun
  eng({
    id: 'sample_eng_j3_relative_pronoun_kb',
    unitId: 'eng_j3_relative_pronoun',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '関係代名詞 who / which の基本の選び方',
    badge: '中3・比較表図解',
    problemText: '次の（　）に who か which を入れなさい。\nI have a dog (   ) runs very fast.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '生き物だから who を使いたくなった。',
    empathy: 'ペットは家族みたいだから迷うよね！文法上は「人か、人以外か」で切るんだ。',
    gap: '関係代名詞は先行詞（直前の名詞）が **「人」なら who**、**「動物やモノ（人以外）」なら which**（両方OKな that もあり）を使うよ。',
    focus: [
      ['先行詞は「人」か「人以外」か', 'dog は動物なので、基本ルールでは人以外グループだよ。'],
      [
        '後ろの動詞の s もチェック',
        'a dog が単数だから runs に s が付いているのも連動しているよ。',
      ],
    ],
    analogy: [
      '「人用ドア」と「モノ・動物用ドア」',
      '直前の名札が「人間」なら who のドア、「人間以外」なら which のドアを通すイメージだよ。',
    ],
    visual: {
      title: '先行詞で見分ける関係代名詞',
      body: '直前の名詞が「人間かどうか」だけ確認しよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'who / which / that の対応表',
        columns: ['先行詞の種類', '使える語'],
        rows: [
          { label: '人', values: ['人間（boy, teacher 等）', 'who / that'] },
          { label: '人以外', values: ['モノ・動物（book, dog 等）', 'which / that'] },
        ],
      },
    },
    textbook: [
      '関係代名詞 who / which / that',
      '主格の関係代名詞は、先行詞が人のとき who、人以外（物・動物）のとき which を用いる。中学で扱う制限用法（カンマなし・前置詞の直後を除く）では、that は両方に使える。',
      null,
    ],
    hint: [
      '空欄のすぐ前にある名詞 a dog は「人」かな、それとも「人以外」かな？',
      'who と which のうち、そちらに対応する語はどれかな？',
    ],
    miniHint: '例：「動物は文法上『人以外』なので…」で書いてみよう',
    steps: ['先行詞 a dog は人以外（動物）なので which'],
    finalAnswerTex: '\\text{which}',
  }),
  eng({
    id: 'sample_eng_j3_relative_pronoun_ta',
    unitId: 'eng_j3_relative_pronoun',
    mextAspect: 'thinking',
    difficulty: 3,
    title: '目的格の関係代名詞が「省略できる」合図の見抜き方',
    badge: '中3・ステップ図解',
    problemText:
      '次の英文のどこに関係代名詞が省略されているか指摘し、意味を答えなさい。\nThis is the book I bought yesterday.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: '名詞が2つ（the book と I）並んでいて文の構造が崩れて見えた。',
    empathy: '長文読解で「名詞のすぐあとに主語＋動詞」が見えたら、そこが省略のサインだよ！',
    gap: '英語では **「名詞 ＋（主語 ＋ 動詞）」** と並んだとき、そのすき間に **目的格の関係代名詞（which / that 等）が隠れている** んだ。',
    focus: [
      [
        '名詞が2回並んだすき間をチェック',
        'the book の直後に I bought が来ているから、そこでひと区切りだよ。',
      ],
      [
        '後ろから前の名詞へ矢印で飾る',
        '「私が昨日買った」→「本」の順に訳せばスッキリ意味が通るよ。',
      ],
    ],
    analogy: [
      '透明な接着剤でくっついている2つの文',
      '「This is the book.」と「I bought it yesterday.」を which なしで直結してスッキリ話しているイメージだよ。',
    ],
    visual: {
      title: '省略された関係代名詞を読む手順',
      body: '「名詞＋SV のすき間」にカッコを入れよう。',
      diagram: {
        kind: 'step_flow',
        caption: '接触節の読み解き方',
        steps: [
          { title: '1. 名詞＋主語＋動詞を探す', detail: 'the book の直後に I bought がある' },
          { title: '2. 後ろの塊をカッコで括る', detail: '(私が昨日買った) が前の名詞を修飾' },
          { title: '3. 日本語に後ろから訳す', detail: '「これは私が昨日買った本です」' },
        ],
      },
    },
    textbook: [
      '目的格の関係代名詞の省略',
      '目的格の関係代名詞（who/which/that）は省略可能であり、「名詞＋S＋V」の並び（接触節）が生じる。',
      null,
    ],
    hint: [
      '文の中で「名詞」の直後にいきなり「別の主語＋動詞」が始まっている場所はどこかな？',
      'その間に「which / that」を補って後ろから訳すと、どんな意味になりそうかな？',
    ],
    miniHint: '例：「名詞のすぐ後ろに主語＋動詞が並んだら…」で書いてみよう',
    steps: ['the book と I の間に which/that が省略', '意味：これは私が昨日買った本です'],
    finalAnswerTex: '\\text{book と I の間（私が昨日買った本）}',
  }),

  // 13. eng_j1_pronouns_plural
  eng({
    id: 'sample_eng_j1_pronouns_plural_kb',
    unitId: 'eng_j1_pronouns_plural',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '名詞の複数形（s / es / y→ies）の基本',
    badge: '中1・比較表図解',
    problemText: '次の名詞を複数形に直しなさい。\nbox / city',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'boxs / citys のようにただ s を付けてしまった。',
    empathy: '語尾の発音のしやすさで変化パターンが決まっているんだよ！',
    gap: '**s / x / sh / ch と一部の o（tomatoes 等）で終わる語は -es**（※piano / photo / radio などは -s）、**子音字＋y は y を i に変えて -es** を付けるルールなんだ。',
    focus: [
      ['box は x で終わるので -es', '「ボックスズ」と言いやすくするために e がはさまるよ。'],
      [
        '子音字＋y か母音字＋y かを見る',
        'boy の前は母音 o なのでそのまま s だけど、city の前は子音 t だよ。',
      ],
    ],
    analogy: [
      '発音しにくい所にクッションを入れる',
      '「クスズ」と詰まるから e を入れて「クシズ」にする。英語のスペル変化は口を動かしやすくする工夫なんだ。',
    ],
    visual: {
      title: '複数形の主な変化ルール',
      body: '「語尾1文字（または2文字）」を見れば一発だよ。',
      diagram: {
        kind: 'compare_table',
        caption: '複数形の変化パターン',
        columns: ['作り方', '代表例'],
        rows: [
          { label: 's/x/sh/ch 語尾', values: ['+ es', 'buses, watches'] },
          { label: '子音字 + y', values: ['y → ies', 'babies, libraries'] },
        ],
      },
    },
    textbook: [
      '名詞の規則的複数形',
      '-s, -x, -sh, -ch で終わる語は -es、子音字＋y で終わる語は y を i に変えて -es を付ける。',
      null,
    ],
    hint: [
      'box の最後の文字 x と、city の最後「t + y」をそれぞれ表のルールに当てはめよう。',
      '2つを複数形に直すとどんなつづりになりそうかな？',
    ],
    miniHint: '例：「x は発音のため es、子音＋y は…」で書いてみよう',
    steps: ['box → boxes', 'city → cities'],
    finalAnswerTex: '\\text{boxes / cities}',
  }),
  eng({
    id: 'sample_eng_j1_pronouns_plural_ta',
    unitId: 'eng_j1_pronouns_plural',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'my と mine（「〜の」と「〜のもの」）の決定的な違い',
    badge: '中1・比較表図解',
    problemText: '次の（　）に my か mine のどちらが入りますか？\nThis bag is (   ).',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「私の」だから my だけで終わりにしてしまった。',
    empathy: '後ろに名詞があるかないかを見るだけで、100% 迷わなくなるよ！',
    gap: '**my は後ろに必ず名詞が要る** 形容詞のような語。**名詞までまとめて1語で「私のもの」と言うときが mine** なんだ。',
    focus: [
      [
        '空欄の後ろに名詞があるか確認',
        '後ろがピリオドなら「名詞なし」なので所有代名詞の出番だよ。',
      ],
      ['my bag ＝ mine', '同じ名詞のくり返しを避ける便利な短縮ワードだよ。'],
    ],
    analogy: [
      '「私の〜（途中）」vs「私のもの（完結）」',
      '「このペンはあなたの。」と途切れて終わらないよう、名詞ごと包んだ所有代名詞でピシッと文を締めるよ。',
    ],
    visual: {
      title: '所有格 vs 所有代名詞の比較',
      body: '「すぐ後ろに名詞があるか？」だけチェックしよう。',
      diagram: {
        kind: 'compare_table',
        caption: 'my と mine の使い分け',
        columns: ['後ろの名詞', '例'],
        rows: [
          { label: 'my / your', values: ['必ず必要', 'This is my bag.'] },
          { label: 'mine / yours', values: ['置かない（単体）', 'This pen is yours.'] },
        ],
      },
    },
    textbook: [
      '所有格と所有代名詞',
      '所有格は名詞を修飾し単独では用いない。所有代名詞は「所有格＋名詞」の意味を1語で表す。',
      null,
    ],
    hint: [
      '空欄のすぐ後ろに「bag」などの名詞が書かれているかな、それともピリオドで終わっているかな？',
      '単体で「私のもの」と文を締めくくれるのは my と mine のどちらかな？',
    ],
    miniHint: '例：「後ろに名詞がないときは my じゃなくて…」で書いてみよう',
    steps: ['空欄の後ろに名詞がないので所有代名詞 mine'],
    finalAnswerTex: '\\text{mine}',
  }),

  // 14. eng_j1_wh_questions
  eng({
    id: 'sample_eng_j1_wh_questions_kb',
    unitId: 'eng_j1_wh_questions',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'How old / How many など「2語セットの疑問詞」',
    badge: '中1・比較表図解',
    problemText:
      '「何冊の本」をたずねるとき、How many ( book / books ) do you have? の正しい方はどちらですか？',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '1冊かもしれないから単数の book にしてしまった。',
    empathy: '答えが1冊だったとしても、**How many の後ろはいつでも複数形** だよ！',
    gap: '**How many ＋ 名詞の複数形** を1つのまとまりとして文頭に置くのが英語のルールなんだ。',
    focus: [
      [
        '数える名詞は How many ＋ 複数形',
        'たとえ「1冊」と返ってきても質問する側は複数形にするよ。',
      ],
      ['How many ＋ 名詞 までまとめて先頭', 'How many do you have books? のように離さないよ。'],
    ],
    analogy: [
      'いくつあるか箱を開ける前の質問',
      '箱の中に何個入っているかまだ分からないから、まず「何個たち（複数）？」と聞くのが英語の習慣だよ。',
    ],
    visual: {
      title: 'How 系疑問詞のセット比較',
      body: 'セットで覚えると語順ミスがゼロになるよ。',
      diagram: {
        kind: 'compare_table',
        caption: 'よく使う How ＋ 語句',
        columns: ['意味', '後ろの形'],
        rows: [
          { label: 'How many', values: ['いくつの（数）', '名詞の複数形'] },
          { label: 'How old', values: ['何歳か', 'be動詞＋主語'] },
        ],
      },
    },
    textbook: [
      'How many を用いた疑問文',
      '数をたずねるときは「How many ＋ 可算名詞の複数形 ＋ 疑問文の語順」で作る。',
      null,
    ],
    hint: [
      'How many のすぐ後ろに来る名詞は単数形だったかな、複数形だったかな？',
      'book と books のどちらを選ぶべきかな？',
    ],
    miniHint: '例：「How many の後ろはいつでも…」で書いてみよう',
    steps: ['How many の直後は可算名詞の複数形 books'],
    finalAnswerTex: '\\text{books}',
  }),
  eng({
    id: 'sample_eng_j1_wh_questions_ta',
    unitId: 'eng_j1_wh_questions',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'Who plays tennis? だけ do / does が消える理由',
    badge: '中1・ステップ図解',
    problemText:
      '「誰がテニスをしますか？」を Who does play tennis? とせず Who plays tennis? にする理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '疑問詞の後ろには必ず do/does が要ると思って入れた。',
    empathy: 'ここ、疑問詞の中でいちばん「なるほど！」と気持ちよくなる例外だよ！',
    gap: 'この文では **Who そのものが「主語（誰が）」の席に座っている** ので、**普通の肯定文と同じ語順（S＋V）で三単現の s もそのまま付く** んだ。',
    focus: [
      [
        'Who が「誰が（主語）」か「誰を（目的語）」か',
        '主語が分からないときは、主語を Who に入れ替えるだけで完成するよ。',
      ],
      [
        '複数と決まっていなければ三人称単数扱い',
        'Who plays / Who is のように原則は単数形で受けるよ（Who are they? のように複数を受ける場合もある）。',
      ],
    ],
    analogy: [
      '犯人の席を「？」に入れ替えただけ',
      'Ken plays tennis. の Ken の場所をそのまま Who に張り替えるだけで質問が完成する。語順を動かす必要がないんだよ。',
    ],
    visual: {
      title: '主語をたずねる疑問文の作り方',
      body: '「主語を Who に置換 → ？を付ける」の2ステップ！',
      diagram: {
        kind: 'step_flow',
        caption: 'Who が主語の文の語順',
        steps: [
          { title: '1. 主語の場所が Who', detail: 'Ken の代わりに Who を置く' },
          { title: '2. そのまま単数形の動詞', detail: 'does を出さず plays のままにする' },
        ],
      },
    },
    textbook: [
      '疑問詞が主語の疑問文',
      'who / what 自体が主語になるとき、肯定の文では do/does/did を用いず、平叙文の語順で複数と決まっていなければ原則として三人称単数扱いとする（否定文では Who didn’t come? のように用いる）。',
      null,
    ],
    hint: [
      '「Ken plays tennis.」のどの単語を Who に置き換えれば「誰が〜？」になるかな？',
      '語順を入れ替えなくていい場合、does は必要になるかな？',
    ],
    miniHint: '例：「Who 自体が主語の席にあるから…」で書いてみよう',
    steps: ['Who が主語（三人称単数扱い）のため、do/does を使わず平叙文と同じ語順で plays を置く'],
    finalAnswerTex: '\\text{Who 自体が主語（単数扱い）のため}',
  }),

  // 15. eng_j2_modals
  eng({
    id: 'sample_eng_j2_modals_kb',
    unitId: 'eng_j2_modals',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '助動詞が並ぶと主語が he でも原形になる',
    badge: '中2・ステップ図解',
    problemText: '次の（　）から正しい形を選びなさい。\nShe must ( studies / study ) harder.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '主語が She なので三単現の studies にしてしまった。',
    empathy: '三単現をしっかり意識できたのはナイス！でも助動詞が来たらそっちが最優先だよ。',
    gap: '**助動詞（can / must / will / should / may）の直後は、主語に関係なく必ず動詞の原形** なんだ。',
    focus: [
      [
        '助動詞が s をブロックする',
        'must / can / should が1つでもあれば、その後ろはいつも原形だよ。',
      ],
      ['疑問文は助動詞を前へ出すだけ', 'Must she study 〜? のように do / does は使わないよ。'],
    ],
    analogy: [
      'リセットボタン役の助動詞',
      'どんな主語が来ていても、助動詞が間に入ると「はい原形にリセット！」と自動で元の形に戻してくれるよ。',
    ],
    visual: {
      title: '助動詞の文のルール確認',
      body: '「主語 → 助動詞 → 原形」の順番を徹底しよう。',
      diagram: {
        kind: 'step_flow',
        caption: '助動詞の2つの鉄則',
        steps: [
          { title: '1. 後ろは常に原形', detail: 's も ed も ing も付かない' },
          { title: '2. 疑問・否定は助動詞自身で', detail: '前に出す／直後に not を付ける' },
        ],
      },
    },
    textbook: [
      '助動詞の後の動詞の形',
      '法助動詞（can, may, must, should, will 等）の直後には、人称・数・時制によらず動詞の原形を置く。',
      null,
    ],
    hint: [
      '空欄のすぐ前にある must は何という仲間の語かな？',
      'その仲間の語の後ろに来る動詞はどんな形がルールだったかな？',
    ],
    miniHint: '例：「助動詞の後ろは主語が何でも…」で書いてみよう',
    steps: ['must は助動詞なので直後は原形 study'],
    finalAnswerTex: '\\text{study}',
  }),
  eng({
    id: 'sample_eng_j2_modals_ta',
    unitId: 'eng_j2_modals',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'must に過去形がない！代役は had to',
    badge: '中2・比較表図解',
    problemText:
      '「私は昨日、家にいなければならなかった」を英語にするとき、正しい方はどちらですか？\n(A) I must stay home yesterday.　(B) I had to stay home yesterday.',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: 'must をそのまま過去の文でも使ってしまった。',
    empathy: 'must は「過去形がない」という弱点があるから、ピンチヒッターの出番なんだよ！',
    gap: '「〜しなければならなかった」の過去表現には **must ではなく have to の過去形 had to** を使うんだ。',
    focus: [
      [
        'must には過去形・未来形の語形変化がない',
        '過去形がないので過去は had to を使うよ。未来も will have to で表せる（I must go tomorrow. のように現在の形で未来の義務を表すことも可能）。',
      ],
      ['had to の後ろも原形', '動詞の stay は原形のまま続けられるよ。'],
    ],
    analogy: [
      '現在専任の選手と全ポジション対応の選手',
      'must は現在だけ担当。昨日（had to）や明日（will have to）の試合は、自在に形が変わる have to チームが交代して出るよ。',
    ],
    visual: {
      title: 'must と have to の時制対応',
      body: '過去・未来の義務はすべて have to 系で表現しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '義務表現の時制一覧',
        columns: ['現在', '過去・未来'],
        rows: [
          { label: 'must', values: ['must + 原形', 'なし（使えない）'] },
          { label: 'have to', values: ['have/has to + 原形', 'had to / will have to'] },
        ],
      },
    },
    textbook: [
      '義務の過去表現 had to',
      '助動詞 must には過去形が存在しないため、過去の義務を表すときは have to の過去形 had to を用いる。',
      null,
    ],
    hint: [
      '文末の yesterday から、過去形の文にしたいことが分かるね。',
      'past（過去）の形を持っているのは must と have to のどちらかな？',
    ],
    miniHint: '例：「must に過去形がないから、代わりに…」で書いてみよう',
    steps: ['過去の義務は had to を用いるので (B)'],
    finalAnswerTex: '\\text{(B)}',
  }),

  // 16. eng_j2_conjunctions
  eng({
    id: 'sample_eng_j2_conjunctions_kb',
    unitId: 'eng_j2_conjunctions',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: '接続詞 that を「名詞の塊」として使う基本',
    badge: '中2・ステップ図解',
    problemText:
      '次の文で「私は彼がやさしいと知っています」になるよう接続詞を選びなさい。\nI know ( that / because ) he is kind.',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: '「なぜなら」の意味と混ぜてしまった。',
    empathy: '接続詞は「後ろの文とどう関係するか」を1語でつなぐ糊だよ！',
    gap: 'think / know / hope などの後ろに文を丸ごと続けたいときは、**「〜ということを」を作る that**（省略も可）を使うんだ。',
    focus: [
      ['that＋文＝1つの大きな名詞', '「彼がやさしいということ」全体が know の目的語になるよ。'],
      ['because は理由（〜なので）', '理由を言いたいときだけ because を使うよ。'],
    ],
    analogy: [
      '文ごと透明な袋に入れて運ぶ that',
      'know の後ろに文をそのまま置くと迷子になるから、that の袋に包んで「〇〇ということ」とひと固まりにするよ。',
    ],
    visual: {
      title: 'that 節の組み立て2ステップ',
      body: '「動詞＋that＋主語＋動詞」の骨格で読もう。',
      diagram: {
        kind: 'step_flow',
        caption: '接続詞 that の使い方',
        steps: [
          { title: '1. 前半の動詞を置く', detail: 'I think / I know / I hope など' },
          { title: '2. that ＋ 完全な文', detail: '「〜ということ」をまるごと目的語に' },
        ],
      },
    },
    textbook: [
      '接続詞 that の名詞節',
      'think, know, believe, hope などの目的語として「that ＋ 主語 ＋ 動詞」の名詞節を導く。',
      null,
    ],
    hint: [
      '「彼がやさしい**ということ**を知っている」と「やさしい**から**知っている」で、意味が合うのはどっちかな？',
      'know の目的語を導ける接続詞は that と because のどちらかな？',
    ],
    miniHint: '例：「think や know の後ろで文をひと固まりにするのは…」で書いてみよう',
    steps: ['know の目的語節「〜ということ」を導くのは that'],
    finalAnswerTex: '\\text{that}',
  }),
  eng({
    id: 'sample_eng_j2_conjunctions_ta',
    unitId: 'eng_j2_conjunctions',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'because と so を「1つの文で両方書かない」理由',
    badge: '中2・比較表図解',
    problemText:
      '「疲れていたので早く寝ました」を英語にするとき、Because I was tired, so I went to bed early. が誤りな理由を説明しなさい。',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: '「〜なので、だから」と日本語の感覚で両方書いてしまった。',
    empathy: '日本語だと「〜なので、だから」って言っても通じるから、英語でつい両方置いちゃうよね！',
    gap: '英語では **2つの文をつなぐ接続詞は1個だけで十分** だから、**because と so は必ずどちらか片方だけ** を使うんだ。',
    focus: [
      [
        '2つの節に対して接続詞は 1 個',
        '文の数が 2 個なら、接着剤は間（または頭）に 1 個だけだよ。',
      ],
      [
        'because を使うか so を使うか選択',
        '理由から始めるなら because、結果へつなぐなら so にするよ。',
      ],
    ],
    analogy: [
      '電車2両をつなぐ連結器は1つ',
      '車両が2つしかないのに連結器を2つ付けたら余ってしまう。どちらか1つでしっかりつなげばOKだよ。',
    ],
    visual: {
      title: 'because と so の正しい使い分け',
      body: '「どちらか1つだけ！」を徹底しよう。',
      diagram: {
        kind: 'compare_table',
        caption: '理由と結果の接続詞（排他ルール）',
        columns: ['置く場所', '正しい例文'],
        rows: [
          {
            label: 'because',
            values: ['理由の文の頭', 'Because I was tired, I went to bed early.'],
          },
          {
            label: 'so',
            values: ['結果の文の頭（真ん中）', 'I was tired, so I went to bed early.'],
          },
        ],
      },
    },
    textbook: [
      '接続詞の二重使用禁止',
      '2つの節を結ぶために必要な接続詞は1つであり、従属接続詞 because と等位接続詞 so を同時に用いてはならない。',
      null,
    ],
    hint: [
      'この文の中には「I was tired」と「I went to bed early」のいくつの文があるかな？',
      'それを結びつける接続詞は2つ要るかな、それとも1つだけでいいかな？',
    ],
    miniHint: '例：「文が2つならつなぐ接続詞は1個だけでいいから…」で書いてみよう',
    steps: ['because と so の重複使用は不可。どちらか一方のみにする'],
    finalAnswerTex: '\\text{because と so の片方だけにする}',
  }),

  // 17. eng_j3_indirect_questions
  eng({
    id: 'sample_eng_j3_indirect_questions_kb',
    unitId: 'eng_j3_indirect_questions',
    mextAspect: 'knowledge',
    difficulty: 1,
    title: 'be動詞の間接疑問文（is の位置を後ろへ戻す）',
    badge: '中3・ステップ図解',
    problemText: '次の2文を1つの文にしなさい。\nI know + Who is that boy?',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: 'who is that boy のまま疑問の語順を残してしまった。',
    empathy: 'be動詞のときも「疑問詞 ＋ 主語 ＋ 動詞」の平らな語順に戻すルールは同じだよ！',
    gap: '主語は **that boy**、動詞は **is** だから、who の後ろで **主語 → 動詞（that boy is）** にひっくり返すんだ。',
    focus: [
      ['まず主語のかたまりを見つける', 'is の後ろにある that boy 全体が主語だよ。'],
      ['最後にピリオド（.）を付ける', '全体は「私は知っている」という普通の文だよ。'],
    ],
    analogy: [
      '反転していたカードを裏返して戻す',
      '質問のときは「動詞＋主語」になっていたけれど、文の中へ入れるときは元の「主語＋動詞」へ戻して収納するよ。',
    ],
    visual: {
      title: 'be動詞の間接疑問文2ステップ',
      body: '「主語を先 → be動詞を後ろ」に直すだけ！',
      diagram: {
        kind: 'step_flow',
        caption: '間接疑問文の語順戻し',
        steps: [
          { title: '1. 主語と動詞を特定', detail: '主語: that boy / 動詞: is' },
          { title: '2. 主語 → 動詞に並べる', detail: 'who の後ろを平叙文の順にして接続' },
        ],
      },
    },
    textbook: [
      'be動詞を含む間接疑問文',
      '疑問詞節内では be動詞を主語の後ろへ戻し、「疑問詞＋主語＋be動詞」の語順にする。',
      null,
    ],
    hint: [
      'Who is that boy? の「主語」と「be動詞」を入れ替えてみよう。',
      'I know の後ろにつなぐと、どんな1文になるかな？',
    ],
    miniHint: '例：「文の中に入れたら主語→be動詞の順に戻すから…」で書いてみよう',
    steps: ['who that boy is に整えて接続', 'I know who that boy is.'],
    finalAnswerTex: '\\text{I know who that boy is.}',
  }),
  eng({
    id: 'sample_eng_j3_indirect_questions_ta',
    unitId: 'eng_j3_indirect_questions',
    mextAspect: 'thinking',
    difficulty: 3,
    title: 'did を使った間接疑問文は動詞を過去形に戻す',
    badge: '中3・比較表図解',
    problemText: '次の2文を1つの文にしなさい。\nDo you know + When did she leave?',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: 'did を消したまま leave を原形にして過去の意味が消えてしまった。',
    empathy: 'ここ、does のときと同じくテストで超よく狙われるポイントだよ！',
    gap: '間接疑問文では **did を外す代わりに、過去形の印を後ろの動詞へ返して過去形にする** んだ。',
    focus: [
      ['全体が疑問文だから文末は ?', 'Do you know ...? 自体が質問なので最後は ? を付けるよ。'],
      ['中身の did を消して過去形を復活', 'when の直後は「主語＋過去形の動詞」にするよ。'],
    ],
    analogy: [
      '預けていた「過去タイムスタンプ」を受け取る',
      'did が預かっていた「過去」のスタンプを、did が帰るタイミングで元の動詞に返してあげると過去形に変身するんだ。',
    ],
    visual: {
      title: 'did あり直接疑問 vs 間接疑問',
      body: '「did を消す＋動詞を過去形へ」の2つをセットで！',
      diagram: {
        kind: 'compare_table',
        caption: '過去の間接疑問文での変化',
        columns: ['語順', '動詞の形'],
        rows: [
          { label: '直接疑問文', values: ['When did he come?', 'did ＋ 原形'] },
          {
            label: '間接疑問文',
            values: ['when ＋ 主語 ＋ 過去形', 'did なし・過去形（規則／不規則）'],
          },
        ],
      },
    },
    textbook: [
      '過去時制の間接疑問文',
      '直接疑問文の助動詞 did を削除する際は、必ず動詞を過去形に戻して平叙文の語順（S＋V）に整える。',
      null,
    ],
    hint: [
      'did を外したとき、動詞 leave を過去形に変えると何という単語になるかな？',
      'when の後ろを「主語＋過去形」にして Do you know の後ろにつないでみよう。',
    ],
    miniHint: '例：「did を外したら過去の印を動詞に返すから…」で書いてみよう',
    steps: ['did を外して leave → left', 'Do you know when she left?'],
    finalAnswerTex: '\\text{Do you know when she left?}',
  }),
];
