import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 48 Batch 3 English problems.
 */
export const LIBRARY_BATCH3_ENGLISH_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  // 1. eng_j1_can
  sample_eng_j1_can_kb: {
    problemText: '次の文を疑問文に直しなさい。\nShe can sing well.',
    hintText: '助動詞があるので does は足さず、先頭に移動する語と ? を確認しよう！',
    answerPath: {
      steps: ['can を主語 She の前へ出す', '末尾に ? を付ける'],
      finalAnswerTex: '\\text{Can she sing well?}',
    },
  },
  sample_eng_j1_can_core: {
    problemText:
      '次の英文の自然な日本語訳を選びなさい。\nCan I use your pen?\n(A) 私はあなたのペンを使えます。　(B) あなたのペンを使ってもいいですか。',
    hintText: '主語が「私」で相手に聞いているので、能力ではなく許可を求める表現を考えよう！',
    answerPath: {
      steps: ['Can I 〜? は許可を求める表現', '(B) を選ぶ'],
      finalAnswerTex: '\\text{(B)}',
    },
  },
  sample_eng_j1_can_ta: {
    problemText: '次の誤った英文を正しく直しなさい。\nDoes he can drive a car?',
    hintText: '助動詞と does を2つ重ねないで、先頭に出すべき1語を残して整えよう！',
    answerPath: {
      steps: ['不要な Does を外し、can を文頭へ移動'],
      finalAnswerTex: '\\text{Can he drive a car?}',
    },
  },

  // 2. eng_j1_there_is
  sample_eng_j1_there_is_kb: {
    problemText: '次の（　）に合う語を選びなさい。\nThere ( is / are ) a big tree in the garden.',
    hintText: '空欄のすぐ後ろの名詞が1本（単数）か複数かを確認して be動詞を考えよう！',
    answerPath: {
      steps: ['真主語 a big tree は単数', 'is を選ぶ'],
      finalAnswerTex: '\\text{is}',
    },
  },
  sample_eng_j1_there_is_core: {
    problemText:
      '次のうち自然な英文はどちらですか？\n(A) There is the dog in the yard.　(B) There is a dog in the yard.',
    hintText: '初めて存在を紹介する文では、特定の冠詞ではなく初登場の冠詞を使うよ！',
    answerPath: {
      steps: ['新情報の紹介なので不特定の a dog', '(B) を選ぶ'],
      finalAnswerTex: '\\text{(B)}',
    },
  },
  sample_eng_j1_there_is_ta: {
    problemText:
      "次の対話の（　）に合う形を選びなさい。\nAre there any parks near your school? — No, ( there aren't / they aren't ).",
    hintText:
      '「ある・ない」の存在を聞く疑問文は、代名詞ではなく質問の2語をひっくり返して答えるよ！',
    answerPath: {
      steps: ['Are there 〜? には there で応答'],
      finalAnswerTex: "\\text{there aren't}",
    },
  },

  // 3. eng_j1_imperative_lets
  sample_eng_j1_imperative_lets_kb: {
    problemText:
      '次の文を「妹に優しくしなさい。」という命令文に直しなさい。\nYou are kind to your sister.',
    hintText: '主語を消して、are の元の姿（原形）を大文字で文頭に置こう！',
    answerPath: {
      steps: ['主語 You を削除', 'are を原形 Be に戻す'],
      finalAnswerTex: '\\text{Be kind to your sister.}',
    },
  },
  sample_eng_j1_imperative_lets_core: {
    problemText: '次の（　）に What か How を入れなさい。\n(   ) tall this tower is!',
    hintText: '空欄のすぐ後ろが名詞を含まず形容詞だけかどうか見て決めよう！',
    answerPath: {
      steps: ['tall は形容詞単独なので How'],
      finalAnswerTex: '\\text{How}',
    },
  },
  sample_eng_j1_imperative_lets_ta: {
    problemText:
      "「ここには座らないようにしよう」を表す自然な英文を選びなさい。\n(A) Let's don't sit here.　(B) Let's not sit here.",
    hintText: "提案の否定では don't を重ねず、1語を挟むだけのすっきりした形を思い出そう！",
    answerPath: {
      steps: ["Let's の否定は Let's not ＋ 原形", '(B) を選ぶ'],
      finalAnswerTex: '\\text{(B)}',
    },
  },

  // 4. eng_j1_prepositions_time_place
  sample_eng_j1_prepositions_time_place_kb: {
    problemText: '次の（　）に合う前置詞を選びなさい。\nMy birthday is ( in / on / at ) July 5.',
    hintText: '7月5日は「時刻の一点」「特定の日付」「月・年の広い枠」のどれか考えよう！',
    answerPath: {
      steps: ['特定の日付なので on'],
      finalAnswerTex: '\\text{on}',
    },
  },
  sample_eng_j1_prepositions_time_place_core: {
    problemText:
      '次の（　）に合う前置詞を選びなさい。\nPlease finish this report ( by / for ) Friday.',
    hintText: '金曜は「長さ（期間）」ではなく「提出の締切（期限）」だよ！',
    answerPath: {
      steps: ['締切の期限を表すので by'],
      finalAnswerTex: '\\text{by}',
    },
  },
  sample_eng_j1_prepositions_time_place_ta: {
    problemText:
      '次の（　）に合う前置詞を選びなさい。\nShe came home early ( in / on / at ) Monday evening.',
    hintText: 'ただの夜ではなく曜日が付いて特定の1日になっているので、日のルールが優先されるよ！',
    answerPath: {
      steps: ['Monday が付いた特定の日なので on'],
      finalAnswerTex: '\\text{on}',
    },
  },

  // 5. eng_j1_past_progressive
  sample_eng_j1_past_progressive_kb: {
    problemText:
      '次の（　）に合う語を選びなさい。\nShe ( was / were ) playing tennis at three yesterday.',
    hintText: '主語 She は単数だから、単数に合う過去の be動詞を確認しよう！',
    answerPath: {
      steps: ['主語 She は単数なので was'],
      finalAnswerTex: '\\text{was}',
    },
  },
  sample_eng_j1_past_progressive_core: {
    problemText:
      '次の（　）に合う形を選びなさい。\nWhile I was walking home, it ( started / was starting ) to rain.',
    hintText: '歩いていた背景の途中で「降り出した」のは一瞬の割り込み出来事だよ！',
    answerPath: {
      steps: ['途中に起きた出来事は過去形 started'],
      finalAnswerTex: '\\text{started}',
    },
  },
  sample_eng_j1_past_progressive_ta: {
    problemText:
      "次の誤った英文を正しく直しなさい。\nThey didn't playing soccer at four yesterday.",
    hintText: '後ろが playing（ing 形）なので、助動詞ではなく複数の過去の be動詞否定に直そう！',
    answerPath: {
      steps: ["They は複数なので didn't を weren't に直す"],
      finalAnswerTex: "\\text{They weren't playing soccer at four yesterday.}",
    },
  },

  // 6. eng_j2_svoo_give
  sample_eng_j2_svoo_give_kb: {
    problemText:
      '次の語句を正しく並べ替えて英文を完成させなさい。\nMs. Sato ( the map / us / showed ).',
    hintText: '前置詞がないので、「動詞 → 受け取る人 → 渡すモノ」の順番に並べよう！',
    answerPath: {
      steps: ['動詞 showed ＋ 人 us ＋ モノ the map'],
      finalAnswerTex: '\\text{showed us the map}',
    },
  },
  sample_eng_j2_svoo_give_core: {
    problemText: '次の（　）に to か for を入れなさい。\nHe made a cake (   ) his mother.',
    hintText: '「作る」は相手がその場にいなくても1人で準備できる動詞だよ！',
    answerPath: {
      steps: ['make は準備のグループなので for'],
      finalAnswerTex: '\\text{for}',
    },
  },
  sample_eng_j2_svoo_give_ta: {
    problemText:
      '次のうち自然な英文はどちらですか？\n(A) She gave him them.　(B) She gave them to him.',
    hintText: '渡すモノが短い代名詞のときは、動詞の直後に置いてから前置詞で人へつなぐよ！',
    answerPath: {
      steps: ['目的語が代名詞 them なので (B)'],
      finalAnswerTex: '\\text{(B)}',
    },
  },

  // 7. eng_j2_svoc_call
  sample_eng_j2_svoc_call_kb: {
    problemText: '次の語句を正しく並べ替えて英文を完成させなさい。\nThey named ( the cat / Tama ).',
    hintText: '「先に呼ばれる対象、後ろに付けた呼び名」の順番に並べよう！',
    answerPath: {
      steps: ['対象 the cat ＋ 名前 Tama'],
      finalAnswerTex: '\\text{the cat Tama}',
    },
  },
  sample_eng_j2_svoc_call_core: {
    problemText: '次の英文はどちらの文型ですか？\nHe kept the room clean.\n(A) SVOO　(B) SVOC',
    hintText: '後ろの2語の間に「is」を入れて「部屋はきれい」と意味が通るか試してみよう！',
    answerPath: {
      steps: ['the room ＝ clean が成立するので SVOC'],
      finalAnswerTex: '\\text{(B)}',
    },
  },
  sample_eng_j2_svoc_call_ta: {
    problemText: '次の（　）に合う語を選びなさい。\nPlease keep the window ( open / openly ).',
    hintText: '窓の状態（＝）を表す席なので、副詞ではなく形容詞の方を使ってみよう！',
    answerPath: {
      steps: ['補語 C は形容詞 open'],
      finalAnswerTex: '\\text{open}',
    },
  },

  // 8. eng_j2_look_like
  sample_eng_j2_look_like_kb: {
    problemText: '次の（　）に合う語を選びなさい。\nKen looks ( tired / tiredly ) today.',
    hintText: 'looks を is に置き換えて読んで、主語の状態に合う形容詞を当てはめよう！',
    answerPath: {
      steps: ['連結動詞 look の後ろは形容詞 tired'],
      finalAnswerTex: '\\text{tired}',
    },
  },
  sample_eng_j2_look_like_core: {
    problemText: '次の（　）に like か ×（不要）を入れなさい。\nThis cloud looks (   ) a rabbit.',
    hintText: '空欄のすぐ後ろが形容詞か、冠詞の付いた名詞のかたまりか見てみよう！',
    answerPath: {
      steps: ['a rabbit は名詞句なので前置詞が必要'],
      finalAnswerTex: '\\text{like}',
    },
  },
  sample_eng_j2_look_like_ta: {
    problemText:
      '次の（　）に like が入るか 不要 かを答えなさい。\nThat story sounds (   ) interesting.',
    hintText: '後ろが名詞ではなく形容詞1語だけなので、前置詞を挟めるか確認しよう！',
    answerPath: {
      steps: ['interesting は形容詞単独なので前置詞は入れない'],
      finalAnswerTex: '\\text{不要}',
    },
  },

  // 9. eng_j2_comparative_patterns
  sample_eng_j2_comparative_patterns_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nWho is ( taller / tallest ), Ken or Mike?',
    hintText: '比べている相手は2人だけだから、最上級ではなく比較級に当てはまるよ！',
    answerPath: {
      steps: ['2者比較は比較級 taller'],
      finalAnswerTex: '\\text{taller}',
    },
  },
  sample_eng_j2_comparative_patterns_core: {
    problemText:
      '次の（　）に合う形を選びなさい。\nKyoto is one of the most famous ( city / cities ) in Japan.',
    hintText: '「有名な都市“たち”の中の1つ」を表すので、名詞は複数形にするよ！',
    answerPath: {
      steps: ['one of the 最上級＋複数名詞 cities'],
      finalAnswerTex: '\\text{cities}',
    },
  },
  sample_eng_j2_comparative_patterns_ta: {
    problemText: '次の誤った英文を正しく直しなさい。\nWhich is longest, this river or that river?',
    hintText: '文末の川が2本だけなので、最上級の形を比較級に直そう！',
    answerPath: {
      steps: ['2つの比較のため longest を longer に直す'],
      finalAnswerTex: '\\text{Which is longer, this river or that river?}',
    },
  },

  // 10. eng_j2_reading_email_notice
  sample_eng_j2_reading_email_notice_kb: {
    problemText:
      '次の案内文を読んで、火曜〜日曜（開館日）の開館時刻を英語で答えなさい。\n[City Library]\nPlace: Green Street\nOpening Hours: 9:30 a.m. - 6:00 p.m.\nClosed: Mondays',
    hintText: '「Opening Hours」の行を見て、始まり（開館）の時刻だけ抜き出そう！',
    answerPath: {
      steps: ['Opening Hours の最初の時刻を確認'],
      finalAnswerTex: '\\text{9:30 a.m.}',
    },
  },
  sample_eng_j2_reading_email_notice_core: {
    problemText:
      '次のメールを読んで、新しい集合場所を英語2語で答えなさい。\n"Let\'s meet at the south gate instead of the east gate."',
    hintText: '「〜の代わりに（instead of）」の後ろが元の場所、前にあるのが新しい場所だよ！',
    answerPath: {
      steps: ['instead of の直前にある場所を確認'],
      finalAnswerTex: '\\text{south gate}',
    },
  },
  sample_eng_j2_reading_email_notice_ta: {
    problemText:
      '次の案内文を読んで、申込締切日を選びなさい。\n"The event is on June 22. Please sign up by June 14. If you need to cancel, tell us by June 18."\n(A) June 22　(B) June 14　(C) June 18',
    hintText: '当日やキャンセル連絡と分けて、「sign up by 〜」の文の日付を探そう！',
    answerPath: {
      steps: ['sign up の締切を示す日付を確認'],
      finalAnswerTex: '\\text{(B)}',
    },
  },

  // 11. eng_j3_present_perfect_prog
  sample_eng_j3_present_perfect_prog_kb: {
    problemText:
      '「私たちは今朝から英語を勉強し続けています」となるように、空欄に3語を入れなさい。\nWe (   ) (   ) (   ) English since this morning.',
    hintText: '主語 We に合う語＋be動詞の過去分詞＋動詞の ing 形の3語セットを置こう！',
    answerPath: {
      steps: ['We に合わせて have ＋ been ＋ studying'],
      finalAnswerTex: '\\text{have been studying}',
    },
  },
  sample_eng_j3_present_perfect_prog_core: {
    problemText:
      '次の（　）に合う形を選びなさい。\nShe has ( liked / been liking ) soccer since she was ten.',
    hintText: '「好き」は途中で止められる動作かな、状態かな？状態動詞は進行形にしないよ！',
    answerPath: {
      steps: ['like は状態動詞なので普通の現在完了'],
      finalAnswerTex: '\\text{liked}',
    },
  },
  sample_eng_j3_present_perfect_prog_ta: {
    problemText: '次の誤った英文を正しく直しなさい。\nI have been knowing Yuki since last year.',
    hintText: '「知っている」は状態動詞なので、進行形から普通の現在完了へ直そう！',
    answerPath: {
      steps: ['know は状態動詞のため have known に直す'],
      finalAnswerTex: '\\text{I have known Yuki since last year.}',
    },
  },

  // 12. eng_j3_infinitive_svoc
  sample_eng_j3_infinitive_svoc_kb: {
    problemText:
      '次の語句を正しく並べ替えて英文を完成させなさい。\nShe asked ( open / him / to ) the door.',
    hintText: 'asked の後ろに「人（目的格）→ 矢印の1語 → 動詞の原形」の順で置こう！',
    answerPath: {
      steps: ['人 him ＋ to ＋ 原形 open'],
      finalAnswerTex: '\\text{him to open}',
    },
  },
  sample_eng_j3_infinitive_svoc_core: {
    problemText:
      '次の英文で「テニスをする人」は誰ですか？\nKen asked Mika to play tennis.\n(A) Ken　(B) Mika',
    hintText: '頼んだ人（主語）と、to のすぐ前にいる「実際に頼まれた人」を分けよう！',
    answerPath: {
      steps: ['to play の直前にいる Mika が動作主'],
      finalAnswerTex: '\\text{(B)}',
    },
  },
  sample_eng_j3_infinitive_svoc_ta: {
    problemText: '次の（　）に合う語順を選びなさい。\nHe told us ( to not be / not to be ) late.',
    hintText: '不定詞のかたまりを割らないように、否定の1語を to のすぐ前に置こう！',
    answerPath: {
      steps: ['否定の不定詞は not ＋ to ＋ 原形'],
      finalAnswerTex: '\\text{not to be}',
    },
  },

  // 13. eng_j3_how_to_it_for
  sample_eng_j3_how_to_it_for_kb: {
    problemText:
      '次の（　）に合う形を選びなさい。\nCan you tell me ( what to buy / what buying ) for her?',
    hintText: '疑問詞のすぐ後ろに組み合わせるのは ing 形ではなく「to ＋ 原形」だよ！',
    answerPath: {
      steps: ['疑問詞 ＋ to 不定詞'],
      finalAnswerTex: '\\text{what to buy}',
    },
  },
  sample_eng_j3_how_to_it_for_core: {
    problemText:
      '「ケンにとってこの問題を解くことは簡単です」の（　）に合う前置詞を入れなさい。\nIt is easy ( for / to ) Ken to solve this problem.',
    hintText: '形容詞 easy は難易度の評価。「誰にとって」を示す前置詞を思い出そう！',
    answerPath: {
      steps: ['難易度の形容詞なので意味上の主語は for'],
      finalAnswerTex: '\\text{for}',
    },
  },
  sample_eng_j3_how_to_it_for_ta: {
    problemText:
      '次の（　）に of か for を入れなさい。\nIt was very nice ( of / for ) her to invite us.',
    hintText: 'nice は「彼女の性格がすてき」と人柄をほめる形容詞だよ！',
    answerPath: {
      steps: ['人柄を表す形容詞なので of'],
      finalAnswerTex: '\\text{of}',
    },
  },

  // 14. eng_j3_subjunctive
  sample_eng_j3_subjunctive_kb: {
    problemText:
      '次の（　）に合う語を選びなさい。\nIf I ( am / were ) you, I would join that club.',
    hintText: '「私があなたなら」は現実にはあり得ない仮定なので、特別な過去形を使うよ！',
    answerPath: {
      steps: ['仮定法過去の be動詞は were'],
      finalAnswerTex: '\\text{were}',
    },
  },
  sample_eng_j3_subjunctive_core: {
    problemText:
      '次の英文の意味として正しいものはどちらですか？\nIf Ken knew her address, he would visit her.\n(A) 今の話（知っていれば行くのに）　(B) 昔の話（知っていたら行ったのに）',
    hintText: '仮定法過去は形が過去形でも、意味する時間は「現実と反対の現在」だよ！',
    answerPath: {
      steps: ['knew ... would visit は現在の反実仮想'],
      finalAnswerTex: '\\text{(A)}',
    },
  },
  sample_eng_j3_subjunctive_ta: {
    problemText:
      '「今、もっと時間があればなあ（実際はない）」の（　）に合う語を選びなさい。\nI wish I ( have / had ) more time now.',
    hintText: '今の現実とは反対の願望を表すとき、後ろの動詞を1段階だけ過去形にずらすよ！',
    answerPath: {
      steps: ['I wish の後ろは仮定法過去（過去形）'],
      finalAnswerTex: '\\text{had}',
    },
  },

  // 15. eng_j3_make_let_help
  sample_eng_j3_make_let_help_kb: {
    problemText: '次の（　）に合う形を選びなさい。\nHis joke made everyone ( laugh / to laugh ).',
    hintText: '使役動詞の後ろでは to を挟まずに動詞の原形をそのまま並べるよ！',
    answerPath: {
      steps: ['make ＋ 人 ＋ 原形不定詞'],
      finalAnswerTex: '\\text{laugh}',
    },
  },
  sample_eng_j3_make_let_help_core: {
    problemText:
      '「父は私に夜遅くまで起きているのを許してくれた」に合う動詞を選びなさい。\nMy father ( made / let ) me stay up late.',
    hintText: '強制的にやらせるのではなく「いいよと許可した」ニュアンスの動詞を考えよう！',
    answerPath: {
      steps: ['許可を表す使役動詞は let'],
      finalAnswerTex: '\\text{let}',
    },
  },
  sample_eng_j3_make_let_help_ta: {
    problemText: '次の誤った英文を正しく直しなさい。\nPlease let me to try again.',
    hintText: '使役動詞の後ろに入っている余計な1語を外してすっきりさせよう！',
    answerPath: {
      steps: ['不要な to を削除'],
      finalAnswerTex: '\\text{Please let me try again.}',
    },
  },

  // 16. eng_j3_reading_speech_logic
  sample_eng_j3_reading_speech_logic_kb: {
    problemText:
      '次の文の（　）に合う接続表現を選びなさい。\n"Plastic waste harms sea animals. (   ), we should use reusable bags."\nHowever / Therefore',
    hintText: '前の問題点から後ろの対策へ「だから・したがって」とまっすぐ進んでいるよ！',
    answerPath: {
      steps: ['理由から結論への順接なので Therefore'],
      finalAnswerTex: '\\text{Therefore}',
    },
  },
  sample_eng_j3_reading_speech_logic_core: {
    problemText:
      '次の文で That が指す内容として正しいものを選びなさい。\n"Sora practiced speaking every morning for ten minutes. That helped him win the speech contest."\n(A) 毎朝10分スピーキングを練習したこと　(B) スピーチコンテストで優勝したこと',
    hintText: '「何が優勝につながったか？」と後ろの文へ代入して確認してみよう！',
    answerPath: {
      steps: ['That は直前の練習内容全体を指す'],
      finalAnswerTex: '\\text{(A)}',
    },
  },
  sample_eng_j3_reading_speech_logic_ta: {
    problemText:
      '次の文の（　）に合う接続表現を選びなさい。\n"Walking is good for our health. (   ), taking the stairs instead of the elevator is an easy start."\n(A) For example　(B) However　(C) Otherwise',
    hintText: '「歩くのは健康にいい」という一般論に対して、身近な1つの具体例を出しているよ！',
    answerPath: {
      steps: ['一般論に続く具体例なので (A)'],
      finalAnswerTex: '\\text{(A)}',
    },
  },
};
