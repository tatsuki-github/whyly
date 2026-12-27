import type { TwinChallengeGenerated } from '@/features/twin-challenge/domain/schema';

/**
 * Curated twin challenges matched 1:1 to all 48 Batch 3 Japanese problems.
 */
export const LIBRARY_BATCH3_JAPANESE_TWINS_BY_SAMPLE_ID: Readonly<
  Record<string, TwinChallengeGenerated>
> = {
  // 1. jpn_j1_bunsetsu_relations
  sample_jpn_j1_bunsetsu_relations_kb: {
    problemText:
      '「手紙を 書いて みる。」の「書いて」と「みる」は、修飾・並列・補助・独立のうちどの関係ですか？',
    hintText: '後ろの「みる」が「目で眺める」という意味をそのまま持っているか確かめよう！',
    answerPath: {
      steps: ['「みる」が本来の意味を薄めて「試す」の意味を添えている'],
      finalAnswerTex: '\\text{補助の関係}',
    },
  },
  sample_jpn_j1_bunsetsu_relations_core: {
    problemText:
      '次の【　】内の文節の関係を答えなさい。\n①【赤くて 丸い】りんご。\n②【とても 寒い】朝。',
    hintText: '2文節の順番を入れ替えて声に出して自然かテストしてみよう！',
    answerPath: {
      steps: [
        '①「丸くて 赤い」と対等に入れ替えられる並列の関係',
        '②「とても」が「寒い」を詳しくする修飾の関係',
      ],
      finalAnswerTex: '\\text{並列の関係・修飾の関係}',
    },
  },
  sample_jpn_j1_bunsetsu_relations_ta: {
    problemText:
      'A「【机の上に ある】。」と B「窓が 【開けて ある】。」のうち、補助の関係にあたるのはどちらですか？',
    hintText: '「ある」を「存在する」に言い換えて自然に通じるかどうか比べてみよう！',
    answerPath: {
      steps: [
        'Aは「存在する」の本動詞（修飾・被修飾）',
        'Bは「開けた状態が残る」ことを添える補助の関係',
      ],
      finalAnswerTex: '\\text{B}',
    },
  },

  // 2. jpn_j1_nouns_conjunctions
  sample_jpn_j1_nouns_conjunctions_kb: {
    problemText:
      '「おはよう。風が冷たいね。だから上着を着よう。」の「おはよう」「風」「だから」は、名詞・接続詞・感動詞のどれですか？',
    hintText: '「〜が」が付いて主語になれる語、前後をつなぐ語、あいさつで独立する語に分けよう！',
    answerPath: {
      steps: ['おはよう＝あいさつで独立', '風＝主語になれる', 'だから＝前後をつなぐ'],
      finalAnswerTex: '\\text{おはよう＝感動詞／風＝名詞／だから＝接続詞}',
    },
  },
  sample_jpn_j1_nouns_conjunctions_core: {
    problemText:
      '「天気予報は晴れだった。（　）、急に雨が降り出した。」に入る接続詞を、ア「だから」イ「しかし」ウ「また」から選びなさい。',
    hintText: '「晴れという予報」と「急に雨が降った」の関係が予想通りか反対かを見よう！',
    answerPath: {
      steps: ['予想と反対の結果がつながる逆接の関係'],
      finalAnswerTex: '\\text{イ}',
    },
  },
  sample_jpn_j1_nouns_conjunctions_ta: {
    problemText:
      '「はい、分かりました。」の「はい」と「はっきり、話そう。」の「はっきり」は、それぞれ感動詞・接続詞・副詞のどれですか？',
    hintText: '後ろの動詞を詳しく説明しているか、それとも応答として独立しているかを試そう！',
    answerPath: {
      steps: ['「はい」は応答で独立する感動詞', '「はっきり」は「話そう」を修飾する副詞'],
      finalAnswerTex: '\\text{はい＝感動詞／はっきり＝副詞}',
    },
  },

  // 3. jpn_j1_synonyms_antonyms
  sample_jpn_j1_synonyms_antonyms_kb: {
    problemText:
      '「橋」と「箸」のように発音だけが同じで別の語であるものを何といいますか？（多義語・同音異義語・類義語から選びなさい。）',
    hintText: '「1つの語が複数の意味を持つ」のではなく、「音が同じで意味が違う別の語」だよ！',
    answerPath: {
      steps: ['同じ読み方で成り立ちや意味が異なる別の語'],
      finalAnswerTex: '\\text{同音異義語}',
    },
  },
  sample_jpn_j1_synonyms_antonyms_core: {
    problemText:
      '次の「かける」のうち、「渡す・設置する」の意味の文を選びなさい。\nア「音楽をかける。」\nイ「川に橋をかける。」\nウ「心配をかける。」',
    hintText: 'それぞれを「流す」「渡す」「与える」に言い換えて文脈と照らし合わせよう！',
    answerPath: {
      steps: ['ア＝流す、イ＝渡す・設置する、ウ＝与える'],
      finalAnswerTex: '\\text{イ}',
    },
  },
  sample_jpn_j1_synonyms_antonyms_ta: {
    problemText:
      '「計画の一部を（　）して、来週から実行する。」に入る最も適切な語を、ア「変更」イ「悪化」ウ「解決」から選びなさい。',
    hintText: 'より良くも悪くも限らない「別の形に変える」意味の向きを持つ中立的な語を考えよう！',
    answerPath: {
      steps: ['計画の内容を別にすること＝変更'],
      finalAnswerTex: '\\text{ア}',
    },
  },

  // 4. jpn_j1_paragraph_summary
  sample_jpn_j1_paragraph_summary_kb: {
    problemText:
      '具体例や説明が先に並び、最後の1文にまとめ（中心文）が置かれる段落構成を何といいますか？',
    hintText: '「頭・尾・双」のうち、お尻（末尾）を表す漢字を使って考えよう！',
    answerPath: {
      steps: ['中心文が段落の最後（尾）にある構成'],
      finalAnswerTex: '\\text{尾括型}',
    },
  },
  sample_jpn_j1_paragraph_summary_core: {
    problemText:
      '「読書は思考力を鍛える。たとえば、登場人物の立場を想像したり、筆者の主張を確かめたりしながら読むからだ。」は頭括型・尾括型・双括型のどれですか？',
    hintText: '「たとえば」の前と後ろのどちらに中心文（結論）が置かれているか確かめよう！',
    answerPath: {
      steps: ['1文目に結論があり、後ろに具体例が続く構成'],
      finalAnswerTex: '\\text{頭括型}',
    },
  },
  sample_jpn_j1_paragraph_summary_ta: {
    problemText:
      '「校庭には桜やいちょう、けやきが植えられている。春には花が咲き、秋には葉が色づく。校庭の木々は季節の変化を教えてくれる。」の要約として最も適切なものを1つ選びなさい。\nア「校庭には桜やいちょうが植えられている。」\nイ「校庭の木々は季節の変化を教えてくれる。」',
    hintText: '具体的な木の名前の列挙を削り、全体をまとめる結論の1文を残そう！',
    answerPath: {
      steps: ['具体例ではなく尾括型の中心文を残したイが適切'],
      finalAnswerTex: '\\text{イ}',
    },
  },

  // 5. jpn_j1_speech_memo
  sample_jpn_j1_speech_memo_kb: {
    problemText:
      '話し合いの聞き取りメモを整理するとき、話題・意見・理由のほかに最後にもう1つ必ず残しておくとよい項目は何ですか？',
    hintText: '話し合いのゴールとして全員で合意した「〇〇〇〇こと」だよ！',
    answerPath: {
      steps: ['話題・意見・理由に加えて、合意した結論（決定事項）を残す'],
      finalAnswerTex: '\\text{決まったこと}',
    },
  },
  sample_jpn_j1_speech_memo_core: {
    problemText:
      '「Ａ：掃除の時間を5分延ばそう。片付けが間に合わないから。／Ｂ：延ばすのは大変だから、役割分担を見直そう。／全員：そうだね、まず役割分担を見直そう！」で「決まったこと」は何ですか？',
    hintText: '個人の意見と理由を切り分け、全員が最後に合意した内容を1つ抜き出そう！',
    answerPath: {
      steps: ['ＡとＢの意見のうち、全員で合意したＢの案'],
      finalAnswerTex: '\\text{まず役割分担を見直すこと}',
    },
  },
  sample_jpn_j1_speech_memo_ta: {
    problemText:
      '話し合いで反対意見が出たとき、司会としてまず聞くべきことは、ア「反対した人の理由・根拠」イ「すぐ多数決をとるかどうか」のどちらですか？',
    hintText: '意見同士を公平に比較し、納得できる結論に近づけるための手順を思い出そう！',
    answerPath: {
      steps: ['反対意見の根拠を確認して双方の案を比較する'],
      finalAnswerTex: '\\text{ア}',
    },
  },

  // 6. jpn_j2_adjectives_adjverbs
  sample_jpn_j2_adjectives_adjverbs_kb: {
    problemText:
      '「豊かな自然だ。」の「豊かな」は形容詞と形容動詞のどちらですか？また活用形は何形ですか？',
    hintText: '言い切りの形（「〜い」か「〜だ」）と、直後の「自然」が名詞かどうかに注目しよう！',
    answerPath: {
      steps: ['言い切り「豊かだ」＝形容動詞', '体言「自然」に続く＝連体形'],
      finalAnswerTex: '\\text{形容動詞・連体形}',
    },
  },
  sample_jpn_j2_adjectives_adjverbs_core: {
    problemText: '次の【　】内の活用形を答えなさい。\n①【速く】走る。\n②【元気なら】参加しよう。',
    hintText: '①は用言「走る」に続く形、②は「もし〜なら」と仮定の条件を表す形だよ！',
    answerPath: {
      steps: ['①「速い」が用言に続く→連用形', '②「元気だ」が条件を表す→仮定形'],
      finalAnswerTex: '\\text{連用形・仮定形}',
    },
  },
  sample_jpn_j2_adjectives_adjverbs_ta: {
    problemText: '「小さな犬」と「元気な犬」は、それぞれ連体詞と形容動詞のどちらですか？',
    hintText: '「〜だ。」と言い切れるかどうかを声に出してテストしよう！',
    answerPath: {
      steps: ['「×小さだ」＝活用しない連体詞', '「元気だ」と言える＝形容動詞'],
      finalAnswerTex: '\\text{連体詞・形容動詞}',
    },
  },

  // 7. jpn_j2_compound_sentence
  sample_jpn_j2_compound_sentence_kb: {
    problemText:
      '「妹が図書館で本を借りた。」のように、主語と述語の組が1組だけの文を何といいますか？',
    hintText: '重文（並列）・複文（入れ子）よりもシンプルな1組だけの文だよ！',
    answerPath: {
      steps: ['主語「妹が」と述語「借りた」の1組のみ'],
      finalAnswerTex: '\\text{単文}',
    },
  },
  sample_jpn_j2_compound_sentence_core: {
    problemText: '「雨が降ったので、試合が中止になった。」は単文・重文・複文のどれですか？',
    hintText:
      '「雨が降ったので」が、後ろの述語を詳しく説明する部品（理由の修飾節）になっていないか見てみよう！',
    answerPath: {
      steps: ['理由を表す節が文の一部に組み込まれている入れ子構造'],
      finalAnswerTex: '\\text{複文}',
    },
  },
  sample_jpn_j2_compound_sentence_ta: {
    problemText:
      '次のねじれ文を、主語「私が勝てた理由は、」を変えずに正しい文末に直しなさい。\n「私が勝てた理由は、毎日練習した。」',
    hintText: '「理由は、」に自然に対応する終わりの形を補ってみよう！',
    answerPath: {
      steps: ['「理由は〜からだ（からです）。」に整える'],
      finalAnswerTex: '\\text{毎日練習したからだ。}',
    },
  },

  // 8. jpn_j2_passive_causative_kano
  sample_jpn_j2_passive_causative_kano_kb: {
    problemText:
      '「弟が姉に叱られた。」の「られた」は、受け身・可能・自発・尊敬のうちどの意味ですか？',
    hintText: '主語の「弟」が、叱る側か、それとも「〜に」される側かを見てみよう！',
    answerPath: {
      steps: ['弟が姉から動作を受ける立場なので受け身'],
      finalAnswerTex: '\\text{受け身}',
    },
  },
  sample_jpn_j2_passive_causative_kano_core: {
    problemText:
      '「祖父のことが案じられる。」の「られる」は受け身・可能・自発・尊敬のうちどれですか？',
    hintText: '「ふと」「自然と」を入れて、心の動きとして意味が通るか試してみよう！',
    answerPath: {
      steps: ['心配する気持ちが自然と湧いてくる自発'],
      finalAnswerTex: '\\text{自発}',
    },
  },
  sample_jpn_j2_passive_causative_kano_ta: {
    problemText:
      'ア「この漢字が書ける。」とイ「ここで見れる。」のうち、ら抜き言葉にあたる方を正しい形に直しなさい。',
    hintText: '「〜ない」を付けて五段動詞か上一段動詞かを判定しよう！',
    answerPath: {
      steps: ['ア「書く」は五段の可能動詞で正しい', 'イ「見る」は上一段なので「見られる」'],
      finalAnswerTex: '\\text{イ（見られる）}',
    },
  },

  // 9. jpn_j2_perspective_expression
  sample_jpn_j2_perspective_expression_kb: {
    problemText:
      '「彼はそっとドアを開けた。翔太の肩が少し震えていた。」は一人称視点と三人称視点のどちらですか？',
    hintText:
      '地の文で「私・僕」が使われているか、それとも外から「彼・名前」で描かれているか確認しよう！',
    answerPath: {
      steps: ['地の文が「彼」「翔太」で描かれる三人称視点'],
      finalAnswerTex: '\\text{三人称視点}',
    },
  },
  sample_jpn_j2_perspective_expression_core: {
    problemText:
      '「蒼太は悔しくて奥歯をかんだ。蓮は振り返らずに走り去った。」で、視点が置かれている人物は誰ですか？',
    hintText: '外から見ただけでは分からない「感情・内面」が直接書かれているのはどちらか見よう！',
    answerPath: {
      steps: ['蒼太には「悔しくて」と内面描写がある'],
      finalAnswerTex: '\\text{蒼太}',
    },
  },
  sample_jpn_j2_perspective_expression_ta: {
    problemText:
      '三人称から一人称（「私は〜」）へ変えたとき、強まりやすい効果は、ア「主人公への感情移入・臨場感」イ「離れた位置からの客観性」のどちらですか？',
    hintText: 'カメラが主人公本人の目線までグッと近づいたとき、読者の感じ方はどうなるかな？',
    answerPath: {
      steps: ['主人公の内面が直接伝わるため感情移入・臨場感が強まる'],
      finalAnswerTex: '\\text{ア}',
    },
  },

  // 10. jpn_j2_kobun_words_kakarimusubi
  sample_jpn_j2_kobun_words_kakarimusubi_kb: {
    problemText: '古文の「こそ」の係り結びで、結びの活用語は何形になりますか？',
    hintText: '「ぞ・なむ・や・か」が連体形なのに対して、「こそ」だけは別の活用形だったよ！',
    answerPath: {
      steps: ['「こそ」の結びは已然形になる'],
      finalAnswerTex: '\\text{已然形}',
    },
  },
  sample_jpn_j2_kobun_words_kakarimusubi_core: {
    problemText:
      '古語の「をかし」と「ののしる」の意味の組み合わせとして正しい方は、ア「趣がある・大声で騒ぐ」イ「変だ・悪口を言う」のどちらですか？',
    hintText: '現代語の意味にそのまま引っ張られないよう、平安時代の文章での使われ方を思い出そう！',
    answerPath: {
      steps: ['をかし＝趣がある・面白い、ののしる＝大声で騒ぐ'],
      finalAnswerTex: '\\text{ア}',
    },
  },
  sample_jpn_j2_kobun_words_kakarimusubi_ta: {
    problemText: '「月にやあらむ。」の「や」の働きと、結びの活用形を答えなさい。',
    hintText: '「ぞ・なむ・や・か」の4つのうち、「や・か」は疑問・反語の意味だったよ！',
    answerPath: {
      steps: ['「や」は疑問・反語を表し、結びを連体形にする'],
      finalAnswerTex: '\\text{疑問（反語）・連体形}',
    },
  },

  // 11. jpn_j3_proverbs_yojijukugo
  sample_jpn_j3_proverbs_yojijukugo_kb: {
    problemText:
      '詩の一節の漢字を「推」にするか「敲」にするか迷った故事から生まれた、「文章を何度も練り直すこと」を表す故事成語は何ですか？',
    hintText: 'エピソードの中で迷っていた2つの漢字をそのままつなげよう！',
    answerPath: {
      steps: ['「推」と「敲」の故事に由来する語'],
      finalAnswerTex: '\\text{推敲}',
    },
  },
  sample_jpn_j3_proverbs_yojijukugo_core: {
    problemText:
      '「どうにも逃げ場がなく、体も命も危ない状態」を表す四字熟語を、誤字に注意して漢字4字で答えなさい。',
    hintText: '「ぜったいぜつめい」の2文字目は「対」ではなく「からだ」を表す漢字だよ！',
    answerPath: {
      steps: ['×絶対絶命 ではなく「体」を使って書く'],
      finalAnswerTex: '\\text{絶体絶命}',
    },
  },
  sample_jpn_j3_proverbs_yojijukugo_ta: {
    problemText:
      '「あの人とは気が置けない仲だ。」の本来の意味は、ア「遠慮がいらず打ち解けられる」イ「油断ができず緊張する」のどちらですか？',
    hintText: '「気を使う（気兼ねする）」を「置かない」でいられる関係だよ！',
    answerPath: {
      steps: ['気兼ねをする必要がない＝遠慮がいらず打ち解けられる'],
      finalAnswerTex: '\\text{ア}',
    },
  },

  // 12. jpn_j3_kanbun_syntax
  sample_jpn_j3_kanbun_syntax_kb: {
    problemText:
      '漢文の再読文字「当」と「宜」の2回の読み方は、それぞれ「〜べし」の前に何という言葉が来ますか？',
    hintText: '「当」は「将」と同じ副詞、「宜」は「〜するのがよい」の副詞だよ！',
    answerPath: {
      steps: ['当＝まさに〜べし', '宜＝よろしく〜べし'],
      finalAnswerTex: '\\text{まさに・よろしく}',
    },
  },
  sample_jpn_j3_kanbun_syntax_core: {
    problemText:
      '漢文の否定の基本3文字「不」「無」「非」のうち、「存在がない（〜なし）」を意味する漢字はどれですか？',
    hintText: '「不」は動作否定、「非」は断定否定。残る「存在しない」を表す1文字だよ！',
    answerPath: {
      steps: ['「無」が「なし」（存在の否定）'],
      finalAnswerTex: '\\text{無}',
    },
  },
  sample_jpn_j3_kanbun_syntax_ta: {
    problemText:
      '反語「豈敢忘乎（あにあへて忘れんや）」の現代語訳として正しいのは、ア「どうして忘れようか、いや忘れない」イ「忘れずにいるだろうか、いや忘れる」のどちらですか？',
    hintText: '「不」が入っていない普通の反語だよ！「忘れてしまうのか？」を逆転させてみよう！',
    answerPath: {
      steps: ['否定がない反語なので強い否定「いや忘れない」になる'],
      finalAnswerTex: '\\text{ア}',
    },
  },

  // 13. jpn_j3_kanbun_poetry
  sample_jpn_j3_kanbun_poetry_kb: {
    problemText: '1句が7字で、全体が8句からなる漢詩の形式を何といいますか？',
    hintText: '「7字」と「8句」の呼び名を組み合わせよう！',
    answerPath: {
      steps: ['1句7字＝七言、8句＝律詩'],
      finalAnswerTex: '\\text{七言律詩}',
    },
  },
  sample_jpn_j3_kanbun_poetry_core: {
    problemText:
      '五言絶句『春暁』（春眠不覚暁／処処聞啼鳥／夜来風雨声／花落知多少）で、押韻している漢字3つを答えなさい。',
    hintText: '1・2・4句目の最後の漢字の音読みを声に出して、響きがそろう3字を確かめよう！',
    answerPath: {
      steps: ['暁（ギョウ）・鳥（チョウ）・少（ショウ）で押韻'],
      finalAnswerTex: '\\text{暁・鳥・少}',
    },
  },
  sample_jpn_j3_kanbun_poetry_ta: {
    problemText:
      '律詩（全8句）において、原則として対句になっているのは、ア「第1・2句と第7・8句」イ「第3・4句と第5・6句」のどちらですか？',
    hintText: '最初と最後のペアではなく、真ん中に挟まれた2組のペアだよ！',
    answerPath: {
      steps: ['律詩では第3・4句（頷聯）と第5・6句（頸聯）が対句'],
      finalAnswerTex: '\\text{イ}',
    },
  },

  // 14. jpn_j3_rhetorical_devices
  sample_jpn_j3_rhetorical_devices_kb: {
    problemText:
      '「まるで雪のように白い花。」で使われている修辞法は何ですか？（直喩・隠喩・擬人法から選びなさい。）',
    hintText: '「まるで〜のように」というたとえの標識がはっきり見えているよ！',
    answerPath: {
      steps: ['「ようだ」を用いた明示的なたとえなので直喩（明喩）'],
      finalAnswerTex: '\\text{直喩}',
    },
  },
  sample_jpn_j3_rhetorical_devices_core: {
    problemText:
      '「山は高く、海は深い。」のように、似た組み立ての語句を並べて対比やリズムを生む修辞法は何ですか？',
    hintText: '同じ言葉を繰り返すのではなく、異なる言葉を同じ形にペアで並べているよ！',
    answerPath: {
      steps: ['「山は高く」と「海は深い」が構造・意味ともに対応する対句法'],
      finalAnswerTex: '\\text{対句法}',
    },
  },
  sample_jpn_j3_rhetorical_devices_ta: {
    problemText:
      '「走れ、走れ、ゴールのテープを切るまで。」の表現効果として適切なのは、ア「同じ語を繰り返してリズムと切迫した強調を生む」イ「語順を逆にして静かな余韻を残す」のどちらですか？',
    hintText: '「走れ」が2回連続している形に注目して、ふさわしい技法と効果を選ぼう！',
    answerPath: {
      steps: ['反復法によりリズムと強い強調が生まれる'],
      finalAnswerTex: '\\text{ア}',
    },
  },

  // 15. jpn_j3_data_chart_reading
  sample_jpn_j3_data_chart_reading_kb: {
    problemText:
      '「50％から40％へ変わった」ことを述べるとき、パーセントの引き算の差を正確に表す単位は「ポイント」と「倍」のどちらですか？',
    hintText: '50 − 40 ＝ 10 を表す資料読解で定番の単位だよ！',
    answerPath: {
      steps: ['割合同士の差は「ポイント」で表す（10ポイント減）'],
      finalAnswerTex: '\\text{ポイント}',
    },
  },
  sample_jpn_j3_data_chart_reading_core: {
    problemText:
      '「自転車通学の生徒の割合が、A中は30％、B中は50％だった」という資料だけから言えるのは、ア「B中の方が自転車通学の割合が20ポイント高い」イ「B中の方が自転車で通う人数が多い」のどちらですか？',
    hintText: 'A中とB中の「全校生徒数（母数）」が資料に書かれているかチェックしよう！',
    answerPath: {
      steps: ['母数がないので人数は比較できず、割合の差だけが確実に言える'],
      finalAnswerTex: '\\text{ア}',
    },
  },
  sample_jpn_j3_data_chart_reading_ta: {
    problemText:
      'クラブ参加率が昨年50％（全校100人）、今年40％（全校200人）だったとき、参加者数（実数）は何人から何人に変化しましたか？',
    hintText: 'それぞれ「全校生徒数 × 割合」で実際の人数を計算してみよう！',
    answerPath: {
      steps: ['昨年：100 × 0.50 ＝ 50人', '今年：200 × 0.40 ＝ 80人'],
      finalAnswerTex: '\\text{50人から80人に増加}',
    },
  },

  // 16. jpn_j3_letter_report_format
  sample_jpn_j3_letter_report_format_kb: {
    problemText: '時候のあいさつを省く手紙で、頭語を「前略」にしたときの正しい結語は何ですか？',
    hintText: '「拝啓 − 敬具」ではない、もう1組の定番ペアの後ろの2文字だよ！',
    answerPath: {
      steps: ['「前略」に対応する結語は「草々」'],
      finalAnswerTex: '\\text{草々}',
    },
  },
  sample_jpn_j3_letter_report_format_core: {
    problemText:
      'レポートの構成「目的→方法→結果→考察」で、「グラフから、朝ごはんを食べる生徒ほど集中力が高い傾向が読み取れたため、朝食をとる習慣づくりが大切だと考えた」は結果と考察のどちらに書くべきですか？',
    hintText: '数値そのままの記録ではなく、データから導いた分析や自分の考えが含まれているよ！',
    answerPath: {
      steps: ['傾向の分析と自分の考え（意見・提案）は考察に書く'],
      finalAnswerTex: '\\text{考察}',
    },
  },
  sample_jpn_j3_letter_report_format_ta: {
    problemText:
      '先生あての手紙で、自分の兄の動作を伝える表現として正しいのは、ア「兄が先生のお宅へうかがいます」イ「兄が先生のお宅へいらっしゃいます」のどちらですか？',
    hintText: '外部の目上の人に対しては、自分の身内の動作をどう表すんだったかな？',
    answerPath: {
      steps: ['身内（兄）の動作には謙譲語「うかがう」を用いる'],
      finalAnswerTex: '\\text{ア}',
    },
  },
};
